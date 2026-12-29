# OBRA CONECTA

Marketplace responsivo para conectar clientes a profissionais de construção civil, reformas e manutenção.

## Desenvolvimento

```bash
npm install
npm run dev
```

A interface fica disponível em `http://localhost:5173`.

## API local

```bash
npm run server
```

A API usa SQLite e fica disponível em `http://localhost:4173`.

## Funcionalidades implementadas

- Fluxo responsivo de solicitação de serviços
- Login e cadastro preparados para autenticação por e-mail
- Painéis de cliente, profissional e administrador
- API de cadastro, login, solicitações e propostas
- Banco SQLite local
- Estrutura para LGPD, validação por perfil e auditoria

## Publicação

O projeto possui workflow do GitHub Actions para publicar o front-end no GitHub Pages.
