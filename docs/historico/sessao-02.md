# Sessão 02 — 12/02/2026

## Objetivo da sessão

Implementar a spec 005 (Migração para Next.js): migrar o site da v0.1 (HTML, CSS e JS puros) para Next.js com App Router e JavaScript, mantendo o mesmo visual (ADR 0002) e o mesmo comportamento aprovado nas specs 001 a 003, sem banco de dados nem login (esses entram nas specs 006 e 007).

## Specs trabalhadas

- 005-migracao-next: aprovada (implementada parcialmente — build e dev server validados; testes de navegador CA02 e CA05 pendentes, a serem executados pelo dono do projeto)

## O que foi feito

- Criados `docs/specs/005-migracao-next/plan.md` e `docs/specs/005-migracao-next/tasks.md`.
- Status da spec 005 mudado de "rascunho" para "aprovada".
- Criado `package.json` com exatamente os pacotes do ADR 0001: `next`, `react` e `react-dom` (sem create-next-app, para respeitar o CA04).
- Criada a estrutura do app (ADR 0001): `app/layout.js`, `app/page.js`, `app/globals.css` (migração literal de `css/estilos.css`) e `app/componentes/` (cabecalho, cardapio, form-reserva, dados-cardapio).
- Copiada a pasta `imagens/` para `public/imagens/` (mesmos arquivos; caminhos atualizados no código).
- Portado o comportamento da v0.1 para React: geração de horários de 30 em 30 minutos, limites do dia (amanhã a 30 dias, sem segunda), validação do formulário (nome, telefone 10–11 dígitos, pessoas 1–5, observação 140 com contador), confirmação simulada (nada gravado nem enviado).
- `npm install` executado com sucesso (dependências: next 16.5.0, react 19.3.1, react-dom 19.3.1).
- `npm run build` completou com exit 0 (3 páginas estáticas geradas).
- `npm run dev` sobe em http://localhost:3000 e responde HTTP 200; imagens servidas com STATUS 200 (logo.png, hero.jpg, cardapio/*).
- Detalhe de ambiente corrigido: os scripts do `package.json` apontam para `node node_modules/next/dist/bin/next` porque o shim `next.cmd` do npm quebra no caminho da pasta ("Instituto J&F" contém `&`).

## Arquivos criados ou alterados

Criados:
- package.json
- package-lock.json
- node_modules/ (gerado, ignorado pelo .gitignore)
- app/layout.js
- app/page.js
- app/globals.css
- app/componentes/cabecalho.js
- app/componentes/cardapio.js
- app/componentes/dados-cardapio.js
- app/componentes/form-reserva.js
- public/imagens/ (cópia de imagens/)
- docs/specs/005-migracao-next/plan.md
- docs/specs/005-migracao-next/tasks.md
- docs/specs/005-migracao-next/spec.md (status alterado para "aprovada")

Arquivos da v0.1 mantidos (não apagados nesta sessão): index.html, css/estilos.css, js/cardapio.js, js/app.js.

## Decisões tomadas (e por quê)

- Componentes de cliente em `app/componentes/`: o ADR 0001 não lista essa pasta, mas ela fica dentro da organização prevista em `app/` e evita espalhar arquivos; registrada no plan.md e neste histórico.
- CSS migrado literal de `css/estilos.css`, inclusive o seletor `.form-reserva` (a v0.1 usa `id` no formulário e o CSS de grade não se aplica — nada foi "corrigido" nesta migração, para manter o visual idêntico ao aprovado).
- A pasta `imagens/` original e os arquivos da v0.1 não foram apagados: ficam parados até o dono confirmar a remoção (rules/01).
- Sem commit nem push (rules/08).
- Os scripts do package.json invocam o Next via `node .../bin/next` para contornar a quebra do shim `next.cmd` no caminho com `&`.

## Migrations aplicadas

Nenhuma migration foi aplicada nesta sessão. As migrations do banco (estrutura `20261202164703_modelo_inicial.sql` e seed `20261202164911_seed_cardapio.sql`) foram aplicadas anteriormente, na spec 004 (Modelo de dados), aprovadas no chat conforme a rules/07. A spec 005 ainda não grava nada no banco (R06); o banco entra na spec 006.

## Decisões sobre dados pessoais (LGPD)

Esta spec não guarda nem envia dados pessoais: a reserva continua simulação (spec 003, RN07). As decisões sobre dados pessoais foram definidas na spec 004 (modelo de dados):
- Guardam-se apenas nome e telefone em reservas (os únicos dados pessoais), porque o dono precisa saber quem fez a reserva e como contatar a pessoa (briefing e briefing-02).
- Não se guarda e-mail, CPF, nem se cria cadastro de cliente (briefing-02: "Não quero e-mail, CPF, nada disso").
- O site deve avisar o cliente que o telefone fica guardado só para a reserva (LGPD: minimização; rules/01).
- O visitante (anon) nunca lê dados pessoais: não lê reservas nem admins (rules/07, espec 004).

## Problemas encontrados

- O terminal deste ambiente captura a saída de forma instável (mesmo problema da sessão 01); contornado redirecionando saída para arquivos e lendo-os depois.
- O shim `next.cmd` do npm não funciona no caminho da pasta porque "Instituto J&F" contém `&`; resolvido invocando o Next diretamente via `node node_modules/next/dist/bin/next` nos scripts do package.json.
- Não é possível abrir o site num navegador neste ambiente; os testes de navegador (CA02 e CA05) ficam como roteiros passo a passo no tasks.md para o dono executar.

## Próximos passos

- Executar os roteiros de navegador CA02 (critérios das specs 001–003) e CA05 (1280/768/375px, teclado, console) e registrar os resultados no tasks.md.
- Marcar as tarefas CA02 e CA05 com [x] no tasks.md.
- Mudar o status da spec 005 para "concluída" quando a rules/02 estiver toda atendida.
- Registrar o resultado dos testes no histórico (nova sessão, se aplicável).
