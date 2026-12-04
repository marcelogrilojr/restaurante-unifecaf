# ADR 0001 — Stack

Status: aceita (versão 0.2) — revisa a decisão da versão 0.1

## Contexto
O briefing 02 pede reservas guardadas, um painel só do dono, com login, e cardápio que o dono altera. Isso exige um banco de dados e um servidor que confira quem está logado antes de mostrar o painel — o que HTML, CSS e JavaScript puros, abertos com dois cliques, não fazem. Na próxima versão o site será publicado na Vercel.

## Decisão
- Next.js na versão estável mais recente, com App Router e JavaScript (sem TypeScript). Roda local com npm run dev.
- Node.js na versão LTS.
- Supabase: banco PostgreSQL e API de dados. Não usamos o Supabase Auth nesta versão.
- Login do painel simplificado, só para a aula: tabela de usuários (todo usuário é dono), senha guardada como hash e tabela de sessões, conferidos no servidor com a chave secreta (rules/08).
- Pacotes permitidos: next, react, react-dom, @supabase/supabase-js e @supabase/ssr. Qualquer outro precisa de aprovação.
- Supabase CLI via npx (npx supabase) para as migrations.
- Sem CDN nem imagens externas (continua valendo).
- Organização do código:
  - app/page.js — o site público (landing, cardápio e reserva);
  - app/globals.css — o visual, migrado de css/estilos.css, seguindo o ADR 0002;
  - app/admin/ — login/, page.js (reservas) e cardapio/;
  - lib/supabase/ — a conexão com o Supabase (navegador e servidor);
  - proxy.js — protege as rotas /admin;
  - public/imagens/ — as fotos (a pasta imagens/ muda para cá);
  - supabase/migrations/ — o histórico do banco.

## Alternativas consideradas
- Manter HTML puro e falar com o Supabase direto do navegador: salvaria reservas, mas a proteção do painel ficaria frágil e a publicação exigiria outra troca.
- Firebase: parecido, mas o banco não é relacional (SQL) e a modelagem fica menos visível.
- Supabase Auth para o login: mais robusto (recuperação de senha, confirmação de e-mail, proteção contra tentativas). É a recomendação para produção; ficou de fora para não exigir configuração no painel durante a aula.
- Plataforma visual (Bubble): é o tema de outra semana.

## Consequências
- Positivas: dados guardados, painel protegido em camadas, banco SQL padrão e projeto pronto para publicar.
- Negativas: é preciso instalar o Node.js; o site não abre mais com dois cliques; passa a existir uma chave secreta a proteger (.env.local); o login é simplificado e não serve para produção.

## Decisão anterior (versão 0.1)
HTML, CSS e JavaScript puros, sem instalar nada. Substituída pelo motivo descrito no contexto.