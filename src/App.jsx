import { useEffect, useState } from 'react'
import {
  ArrowLeft, ArrowRight, Bell, BriefcaseBusiness, Building2, CalendarDays,
  Check, ChevronDown, CircleUserRound, ClipboardCheck, Clock3,   Heart,
  HardHat, Home, MapPin, Menu, MessageCircle,
  PaintRoller, Plus, Search, ShieldCheck, Star, Upload, UserRound,
  Users, Wrench, X
} from 'lucide-react'
import './App.css'
import heroImage from './assets/hero.svg'
import electricalImage from './assets/electrical.svg'
import paintingImage from './assets/painting.svg'
import carpentryImage from './assets/carpentry.svg'

const categories = [
  { name: 'Pintura', icon: PaintRoller, color: '#eaf2ff' },
  { name: 'Alvenaria', icon: Building2, color: '#fff1df' },
  { name: 'Elétrica', icon: Wrench, color: '#edf7ef' },
  { name: 'Hidráulica', icon: Wrench, color: '#e9f4fb' },
  { name: 'Pisos', icon: Home, color: '#f3efff' },
  { name: 'Reformas', icon: HardHat, color: '#fff0e7' },
  { name: 'Reboco', icon: Building2, color: '#eef3f7' },
  { name: 'Telhados', icon: Home, color: '#f8f1e5' },
]

const initialRequests = [
  { id: 101, title: 'Trocar torneira da cozinha', category: 'Hidráulica', city: 'São Paulo, SP', status: 'Orçamentos recebidos', proposals: 3, date: 'Hoje', urgent: false },
  { id: 102, title: 'Pintura de sala e quarto', category: 'Pintura', city: 'São Paulo, SP', status: 'Aguardando propostas', proposals: 1, date: 'Amanhã', urgent: true },
]

const demoProfessionals = [
  { name: 'Serviços elétricos', specialty: 'Elétrica', rating: '4.9', jobs: 46, price: 'A partir de R$ 180', distance: '2,1 km', image: electricalImage },
  { name: 'Pintura residencial', specialty: 'Pintura', rating: '4.8', jobs: 83, price: 'A partir de R$ 420', distance: '3,4 km', image: paintingImage },
  { name: 'Montagens e reparos', specialty: 'Marcenaria', rating: '5.0', jobs: 31, price: 'A partir de R$ 150', distance: '4,8 km', image: carpentryImage },
]

function Logo({ onClick }) {
  return (
    <button className="logo" onClick={onClick} aria-label="Ir para início">
      <span className="logo-mark"><HardHat size={22} strokeWidth={2.4} /></span>
      <span>OBRA <strong>CONECTA</strong></span>
    </button>
  )
}

function Header({ role, setRole, setLoginOpen, setRequestOpen }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="header">
      <div className="header-inner">
        <Logo onClick={() => setRole('home')} />
        <nav className="desktop-nav">
          <button onClick={() => setRequestOpen(true)}>Solicitar serviço</button>
          <button onClick={() => setRole('professional')}>Sou profissional</button>
          <button onClick={() => setRole('admin')}>Administrador</button>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Notificações"><Bell size={20} /></button>
          {role === 'home' ? (
            <button className="login-button" onClick={() => setLoginOpen(true)}>Entrar</button>
          ) : (
            <button className="profile-button" onClick={() => setRole('home')}>
              <CircleUserRound size={20} /> Minha conta
            </button>
          )}
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="mobile-menu-panel">
          <button onClick={() => { setRequestOpen(true); setMenuOpen(false) }}>Solicitar serviço</button>
          <button onClick={() => { setRole('professional'); setMenuOpen(false) }}>Sou profissional</button>
          <button onClick={() => { setRole('admin'); setMenuOpen(false) }}>Administrador</button>
        </div>
      )}
    </header>
  )
}

function SearchCard({ setRequestOpen }) {
  const [selected, setSelected] = useState('O que você precisa fazer?')
  const [open, setOpen] = useState(false)
  return (
    <div className="search-card">
      <div className="search-field service-select">
        <Wrench size={20} />
        <button onClick={() => setOpen(!open)}>{selected}<ChevronDown size={16} /></button>
        {open && (
          <div className="dropdown">
            {categories.map((item) => (
              <button key={item.name} onClick={() => { setSelected(item.name); setOpen(false) }}>{item.name}</button>
            ))}
          </div>
        )}
      </div>
      <div className="search-field">
        <MapPin size={20} />
        <input aria-label="CEP ou cidade" placeholder="Digite seu CEP ou cidade" />
      </div>
      <button className="search-button" onClick={() => setRequestOpen(true)}>
        <Search size={20} /> Buscar profissionais
      </button>
    </div>
  )
}

function HomePage({ setRequestOpen }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">Profissionais próximos de você</span>
          <h1>Seu próximo projeto começa <em>aqui.</em></h1>
          <p>Encontre profissionais avaliados, compare propostas e contrate com segurança.</p>
          <SearchCard setRequestOpen={setRequestOpen} />
        </div>
        <div className="hero-image" aria-label="Profissional realizando obra">
          <img src={heroImage} alt="" />
          <div className="hero-badge">
            <div className="badge-icon"><ShieldCheck size={23} /></div>
            <div><strong>Profissionais verificados</strong><span>Segurança em cada etapa</span></div>
          </div>
        </div>
      </section>

      <section className="section category-section">
        <div className="section-heading">
          <div><span className="eyebrow">O que você precisa?</span><h2>Serviços populares</h2></div>
          <button className="text-button">Ver todas as categorias <ArrowRight size={17} /></button>
        </div>
        <div className="category-grid">
          {categories.map(({ name, icon: Icon, color }) => (
            <button className="category-card" key={name} onClick={() => setRequestOpen(true)}>
              <span className="category-icon" style={{ background: color }}><Icon size={25} /></span>
              <span>{name}</span>
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
      </section>

      <section className="section professional-section">
        <div className="section-heading">
          <div><span className="eyebrow">Recomendados perto de você</span><h2>Profissionais disponíveis</h2></div>
          <button className="text-button">Ver mais <ArrowRight size={17} /></button>
        </div>
        <div className="professional-grid">
          {demoProfessionals.map((professional) => (
            <article className="professional-card" key={professional.name}>
              <div className="professional-image">
                <img src={professional.image} alt="" />
                <button className="heart-button" aria-label="Favoritar"><Heart size={18} /></button>
                <span className="verified"><ShieldCheck size={13} /> Verificado</span>
              </div>
              <div className="professional-body">
                <span className="profession-type">{professional.specialty}</span>
                <h3>{professional.name}</h3>
                <div className="rating"><Star size={15} fill="currentColor" /><strong>{professional.rating}</strong><span>({professional.jobs} serviços)</span></div>
                <div className="professional-meta">
                  <span><MapPin size={14} /> {professional.distance}</span>
                  <strong>{professional.price}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section how-section">
        <div className="section-heading centered">
          <span className="eyebrow">Simples e seguro</span>
          <h2>Como funciona</h2>
        </div>
        <div className="steps">
          <div className="step"><span>1</span><div className="step-icon"><ClipboardCheck size={28} /></div><h3>Conte o que precisa</h3><p>Descreva o serviço e adicione fotos.</p></div>
          <div className="step-line" />
          <div className="step"><span>2</span><div className="step-icon"><Users size={28} /></div><h3>Receba propostas</h3><p>Compare preços, prazos e avaliações.</p></div>
          <div className="step-line" />
          <div className="step"><span>3</span><div className="step-icon"><ShieldCheck size={28} /></div><h3>Contrate com segurança</h3><p>Combine tudo pela plataforma.</p></div>
        </div>
      </section>
    </main>
  )
}

function RequestWizard({ open, onClose }) {
  const [step, setStep] = useState(1)
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [urgency, setUrgency] = useState('Normal')
  const [published, setPublished] = useState(false)

  useEffect(() => {
    if (!open) {
      setTimeout(() => { setStep(1); setPublished(false) }, 300)
    }
  }, [open])

  if (!open) return null
  const next = () => step < 3 ? setStep(step + 1) : setPublished(true)
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="request-modal">
        {!published ? (
          <>
            <div className="modal-header">
              <div><span className="modal-kicker">Nova solicitação</span><h2>{step === 1 ? 'O que você precisa?' : step === 2 ? 'Conte mais detalhes' : 'Quando e onde?'}</h2></div>
              <button className="modal-close" onClick={onClose}><X size={20} /></button>
            </div>
            <div className="progress"><span style={{ width: `${step * 33.333}%` }} /></div>
            {step === 1 && (
              <div className="wizard-content">
                <div className="category-options">
                  {categories.map(({ name, icon: Icon }) => (
                    <button key={name} className={category === name ? 'selected' : ''} onClick={() => setCategory(name)}>
                      <Icon size={22} /><span>{name}</span>{category === name && <Check size={16} />}
                    </button>
                  ))}
                </div>
                <label className="field-label">Serviço específico</label>
                <select><option>Selecione o serviço</option><option>Manutenção</option><option>Instalação</option><option>Reforma completa</option></select>
              </div>
            )}
            {step === 2 && (
              <div className="wizard-content">
                <label className="field-label">Descreva o problema</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Ex.: Preciso pintar uma sala de 20 m²..." />
                <div className="form-row">
                  <div><label className="field-label">Metros² / quantidade</label><input placeholder="Ex.: 20 m²" /></div>
                  <div><label className="field-label">Materiais</label><select><option>Preciso de material</option><option>Somente mão de obra</option></select></div>
                </div>
                <button className="upload-box"><Upload size={20} /><span>Adicionar fotos ou vídeos</span><small>PNG, JPG ou MP4</small></button>
              </div>
            )}
            {step === 3 && (
              <div className="wizard-content">
                <label className="field-label">Endereço da obra</label>
                <div className="input-with-icon"><MapPin size={18} /><input placeholder="CEP, cidade ou endereço" /></div>
                <label className="field-label">Urgência</label>
                <div className="urgency-options">
                  {['Urgente', 'Normal', 'Posso esperar'].map((item) => (
                    <button key={item} className={urgency === item ? 'selected' : ''} onClick={() => setUrgency(item)}>{item}</button>
                  ))}
                </div>
                <label className="field-label">Quando deseja executar?</label>
                <div className="input-with-icon"><CalendarDays size={18} /><input type="date" /></div>
              </div>
            )}
            <div className="modal-footer">
              {step > 1 ? <button className="back-button" onClick={() => setStep(step - 1)}><ArrowLeft size={18} /> Voltar</button> : <span />}
              <button className="primary-button" onClick={next} disabled={step === 1 && !category}>
                {step === 3 ? 'Publicar solicitação' : 'Continuar'} <ArrowRight size={18} />
              </button>
            </div>
          </>
        ) : (
          <div className="success-state">
            <div className="success-icon"><Check size={34} /></div>
            <h2>Sua solicitação foi publicada!</h2>
            <p>Profissionais compatíveis poderão enviar propostas para você comparar.</p>
            <button className="primary-button" onClick={onClose}>Ver minha solicitação</button>
          </div>
        )}
      </div>
    </div>
  )
}

function LoginModal({ open, onClose, setRole }) {
  const [mode, setMode] = useState('password')
  if (!open) return null
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="login-modal">
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
        <span className="login-mark"><HardHat size={28} /></span>
        <h2>Bem-vindo de volta</h2>
        <p>Entre para acompanhar suas solicitações e propostas.</p>
        <div className="login-tabs">
          <button className={mode === 'password' ? 'active' : ''} onClick={() => setMode('password')}>E-mail e senha</button>
          <button className={mode === 'code' ? 'active' : ''} onClick={() => setMode('code')}>Código por e-mail</button>
        </div>
        <label>E-mail</label>
        <input type="email" placeholder="nome@email.com" />
        {mode === 'password' ? (
          <>
            <label>Senha</label>
            <input type="password" placeholder="Sua senha" />
            <button className="forgot">Esqueci minha senha</button>
          </>
        ) : (
          <button className="code-button">Enviar código</button>
        )}
        <button className="login-submit" onClick={() => { setRole('client'); onClose() }}>Entrar <ArrowRight size={18} /></button>
        <div className="login-divider"><span>ou</span></div>
        <button className="register-button">Criar nova conta</button>
      </div>
    </div>
  )
}

function DashboardShell({ role, setRole, setRequestOpen }) {
  const [active, setActive] = useState(role === 'admin' ? 'Visão geral' : role === 'professional' ? 'Oportunidades' : 'Solicitações')
  const [requests] = useState(initialRequests)
  const isProfessional = role === 'professional'
  const isAdmin = role === 'admin'
  const navItems = isAdmin
    ? ['Visão geral', 'Clientes', 'Profissionais', 'Solicitações', 'Categorias', 'Financeiro', 'Denúncias']
    : isProfessional
      ? ['Oportunidades', 'Minhas propostas', 'Mensagens', 'Agenda', 'Avaliações', 'Financeiro']
      : ['Solicitações', 'Orçamentos', 'Mensagens', 'Favoritos', 'Avaliações']

  const proposalCards = [
    { name: 'Proposta 1', price: 'R$ 1.850', deadline: '5 dias', warranty: '90 dias' },
    { name: 'Proposta 2', price: 'R$ 2.120', deadline: '7 dias', warranty: '180 dias' },
    { name: 'Proposta 3', price: 'R$ 1.690', deadline: '6 dias', warranty: '120 dias' },
  ]

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <Logo onClick={() => setRole('home')} />
        <nav>
          {navItems.map((item) => (
            <button key={item} className={active === item ? 'active' : ''} onClick={() => setActive(item)}>
              {item === 'Mensagens' ? <MessageCircle size={19} /> : item === 'Oportunidades' || item === 'Solicitações' ? <ClipboardCheck size={19} /> : item === 'Financeiro' ? <BriefcaseBusiness size={19} /> : item === 'Profissionais' || item === 'Clientes' ? <Users size={19} /> : <Home size={19} />}
              {item}
            </button>
          ))}
        </nav>
        <button className="sidebar-profile" onClick={() => setRole('home')}><CircleUserRound size={19} /><span>Minha conta</span></button>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-header">
          <button className="mobile-dashboard-back" onClick={() => setRole('home')}><ArrowLeft size={20} /></button>
          <div>
            <span>{isAdmin ? 'Painel administrativo' : isProfessional ? 'Área do profissional' : 'Área do cliente'}</span>
            <h1>{active}</h1>
          </div>
          <button className="notification-button"><Bell size={20} /><span /></button>
        </header>

        {isClientRole(role) && (
          <div className="dashboard-content">
            <div className="dashboard-actions">
              <div><h2>Minhas solicitações</h2><p>Acompanhe pedidos e propostas recebidas</p></div>
              <button className="primary-button" onClick={setRequestOpen}><Plus size={18} /> Nova solicitação</button>
            </div>
            <div className="request-list">
              {requests.map((request) => (
                <article className="request-card" key={request.id}>
                  <div className="request-card-icon"><Wrench size={22} /></div>
                  <div className="request-card-main">
                    <div className="request-card-top"><span className={request.urgent ? 'urgent-tag' : 'tag'}>{request.urgent ? 'Urgente' : 'Orçamento aberto'}</span><time>{request.date}</time></div>
                    <h3>{request.title}</h3>
                    <p><MapPin size={14} /> {request.city} · {request.category}</p>
                  </div>
                  <div className="proposal-count"><strong>{request.proposals}</strong><span>{request.proposals === 1 ? 'proposta' : 'propostas'}</span></div>
                  <button className="card-arrow"><ArrowRight size={18} /></button>
                </article>
              ))}
            </div>
            {requests.length > 0 && (
              <div className="proposals-section">
                <div className="subheading"><h2>Comparar propostas</h2><button>Ver todas <ArrowRight size={16} /></button></div>
                <div className="proposal-grid">
                  {proposalCards.map((proposal) => (
                    <article className="proposal-card" key={proposal.name}>
                      <div className="proposal-head"><span>{proposal.name}</span><span className="mini-verified"><ShieldCheck size={13} /> Verificado</span></div>
                      <strong className="proposal-price">{proposal.price}</strong>
                      <div className="proposal-detail"><Clock3 size={15} /><span>Prazo</span><strong>{proposal.deadline}</strong></div>
                      <div className="proposal-detail"><ShieldCheck size={15} /><span>Garantia</span><strong>{proposal.warranty}</strong></div>
                      <button>Ver detalhes</button>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {isProfessional && (
          <div className="dashboard-content">
            <div className="stats-grid">
              <div className="stat-card"><span>Novas oportunidades</span><strong>12</strong><small><ArrowRight size={13} /> Ver oportunidades</small></div>
              <div className="stat-card"><span>Propostas enviadas</span><strong>8</strong><small>3 aguardando resposta</small></div>
              <div className="stat-card"><span>Avaliação</span><strong>4.9 <Star size={17} fill="currentColor" /></strong><small>Baseado em 31 serviços</small></div>
            </div>
            <div className="subheading"><h2>Oportunidades compatíveis</h2><button>Filtros <ChevronDown size={15} /></button></div>
            <div className="opportunity-list">
              {[
                ['Instalação de luminárias', 'Elétrica', 'São Paulo, SP', 'R$ 500–800'],
                ['Reparo em parede de alvenaria', 'Alvenaria', 'Osasco, SP', 'R$ 700–1.200'],
                ['Pintura de fachada comercial', 'Pintura', 'São Paulo, SP', 'R$ 2.000–3.500'],
              ].map((item, index) => (
                <article className="opportunity-card" key={item[0]}>
                  <div className="opportunity-icon">{index === 0 ? <Wrench size={21} /> : index === 1 ? <Building2 size={21} /> : <PaintRoller size={21} />}</div>
                  <div><span className="tag">{item[1]}</span><h3>{item[0]}</h3><p><MapPin size={14} /> {item[2]}</p></div>
                  <div className="opportunity-price"><span>Orçamento estimado</span><strong>{item[3]}</strong></div>
                  <button>Enviar proposta</button>
                </article>
              ))}
            </div>
          </div>
        )}

        {isAdmin && (
          <div className="dashboard-content">
            <div className="stats-grid admin-stats">
              <div className="stat-card"><span>Clientes</span><strong>1.248</strong><small className="positive">+8% este mês</small></div>
              <div className="stat-card"><span>Profissionais</span><strong>384</strong><small className="positive">+12 pendentes</small></div>
              <div className="stat-card"><span>Solicitações</span><strong>326</strong><small>42 em andamento</small></div>
              <div className="stat-card"><span>Volume bruto</span><strong>R$ 84 mil</strong><small className="positive">+15% este mês</small></div>
            </div>
            <div className="admin-grid">
              <section className="admin-panel"><div className="subheading"><h2>Cadastros pendentes</h2><button>Ver todos</button></div>
                {['Prestador profissional', 'Profissional pessoa física', 'Empresa especializada'].map((item, index) => (
                  <div className="approval-row" key={item}><div className="approval-avatar">{index + 1}</div><div><strong>Cadastro {index + 1}</strong><span>{item}</span></div><button>Aprovar</button></div>
                ))}
              </section>
              <section className="admin-panel"><div className="subheading"><h2>Atividade recente</h2><button>Ver tudo</button></div>
                {['Nova solicitação publicada', 'Proposta selecionada', 'Pagamento confirmado'].map((item, index) => (
                  <div className="activity-row" key={item}><span className={`activity-dot dot-${index}`} /><div><strong>{item}</strong><span>Há {index + 1} hora{index ? 's' : ''}</span></div></div>
                ))}
              </section>
            </div>
          </div>
        )}
      </main>
      <nav className="mobile-bottom-nav">
        {navItems.slice(0, 4).map((item, index) => (
          <button key={item} className={active === item ? 'active' : ''} onClick={() => setActive(item)}>
            {index === 0 ? <ClipboardCheck size={21} /> : index === 1 ? <BriefcaseBusiness size={21} /> : index === 2 ? <MessageCircle size={21} /> : <UserRound size={21} />}<span>{item}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

function isClientRole(role) {
  return role === 'client'
}

function App() {
  const [role, setRole] = useState('home')
  const [loginOpen, setLoginOpen] = useState(false)
  const [requestOpen, setRequestOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = loginOpen || requestOpen ? 'hidden' : ''
  }, [loginOpen, requestOpen])

  return (
    <>
      {role === 'home' ? (
        <>
          <Header role={role} setRole={setRole} setLoginOpen={setLoginOpen} setRequestOpen={setRequestOpen} />
          <HomePage setRequestOpen={setRequestOpen} setRole={setRole} />
        </>
      ) : (
        <DashboardShell role={role} setRole={setRole} setRequestOpen={() => setRequestOpen(true)} />
      )}
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} setRole={setRole} />
      <RequestWizard open={requestOpen} onClose={() => setRequestOpen(false)} />
    </>
  )
}

export default App
