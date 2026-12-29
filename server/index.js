import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import sqlite3 from 'sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const db = new sqlite3.Database(path.join(__dirname, 'obra.db'))
const JWT_SECRET = process.env.JWT_SECRET
if (!JWT_SECRET && process.env.NODE_ENV === 'production') {
  throw new Error('JWT_SECRET é obrigatório em produção')
}
const jwtSecret = JWT_SECRET || 'desenvolvimento-local-sem-producao'

app.use(cors())
app.use(express.json({ limit: '10mb' }))

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL,
    consent_lgpd INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`)
  db.run(`CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    address TEXT,
    urgency TEXT,
    status TEXT DEFAULT 'open',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(client_id) REFERENCES users(id)
  )`)
  db.run(`CREATE TABLE IF NOT EXISTS proposals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    request_id INTEGER NOT NULL,
    professional_id INTEGER NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    warranty TEXT,
    deadline TEXT,
    status TEXT DEFAULT 'pending',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(request_id) REFERENCES requests(id),
    FOREIGN KEY(professional_id) REFERENCES users(id)
  )`)
})

function auth(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) return res.status(401).json({ error: 'Não autenticado' })
  try {
    req.user = jwt.verify(token, jwtSecret)
    next()
  } catch {
    res.status(401).json({ error: 'Sessão inválida' })
  }
}

app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role = 'client', consentLgpd = false } = req.body
  if (!name || !email || !password) return res.status(400).json({ error: 'Preencha nome, e-mail e senha' })
  if (password.length < 8) return res.status(400).json({ error: 'A senha deve ter pelo menos 8 caracteres' })
  if (!['client', 'professional', 'admin'].includes(role)) return res.status(400).json({ error: 'Perfil inválido' })
  if (!consentLgpd) return res.status(400).json({ error: 'Consentimento LGPD é obrigatório' })
  const passwordHash = bcrypt.hashSync(password, 10)
  db.run(
    'INSERT INTO users(name, email, password_hash, role, consent_lgpd) VALUES (?, ?, ?, ?, 1)',
    [name, email.trim().toLowerCase(), passwordHash, role],
    function (error) {
      if (error) return res.status(409).json({ error: 'Este e-mail já está cadastrado' })
      const token = jwt.sign({ id: this.lastID, role }, jwtSecret, { expiresIn: '7d' })
      res.status(201).json({ token, user: { id: this.lastID, name, email, role } })
    }
  )
})

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  db.get('SELECT * FROM users WHERE email = ?', [email?.trim().toLowerCase()], (error, user) => {
    if (error || !user || !bcrypt.compareSync(password || '', user.password_hash)) {
      return res.status(401).json({ error: 'E-mail ou senha inválidos' })
    }
    const token = jwt.sign({ id: user.id, role: user.role }, jwtSecret, { expiresIn: '7d' })
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } })
  })
})

app.get('/api/requests', auth, (req, res) => {
  const sql = req.user.role === 'client'
    ? 'SELECT * FROM requests WHERE client_id = ? ORDER BY id DESC'
    : 'SELECT * FROM requests WHERE status = ? ORDER BY id DESC'
  const params = req.user.role === 'client' ? [req.user.id] : ['open']
  db.all(sql, params, (error, rows) => {
    if (error) return res.status(500).json({ error: 'Erro ao consultar solicitações' })
    res.json(rows)
  })
})

app.post('/api/requests', auth, (req, res) => {
  if (req.user.role !== 'client') return res.status(403).json({ error: 'Apenas clientes podem publicar solicitações' })
  const { title, category, description, address, urgency } = req.body
  db.run(
    'INSERT INTO requests(client_id, title, category, description, address, urgency) VALUES (?, ?, ?, ?, ?, ?)',
    [req.user.id, title, category, description, address, urgency],
    function (error) {
      if (error) return res.status(400).json({ error: 'Dados inválidos' })
      res.status(201).json({ id: this.lastID, title, category, description, address, urgency, status: 'open' })
    }
  )
})

app.post('/api/requests/:id/proposals', auth, (req, res) => {
  if (req.user.role !== 'professional') return res.status(403).json({ error: 'Apenas profissionais podem enviar propostas' })
  const { price, description, warranty, deadline } = req.body
  db.run(
    'INSERT INTO proposals(request_id, professional_id, price, description, warranty, deadline) VALUES (?, ?, ?, ?, ?, ?)',
    [req.params.id, req.user.id, price, description, warranty, deadline],
    function (error) {
      if (error) return res.status(400).json({ error: 'Não foi possível enviar a proposta' })
      res.status(201).json({ id: this.lastID, status: 'pending' })
    }
  )
})

app.get('/api/requests/:id/proposals', auth, (req, res) => {
  db.all('SELECT * FROM proposals WHERE request_id = ? ORDER BY price ASC', [req.params.id], (error, rows) => {
    if (error) return res.status(500).json({ error: 'Erro ao consultar propostas' })
    res.json(rows)
  })
})

app.use(express.static(path.join(__dirname, '../dist')))
app.use((_req, res) => res.sendFile(path.join(__dirname, '../dist/index.html')))

const port = process.env.PORT || 4173
app.listen(port, '0.0.0.0', () => console.log(`OBRA CONECTA API: http://0.0.0.0:${port}`))
