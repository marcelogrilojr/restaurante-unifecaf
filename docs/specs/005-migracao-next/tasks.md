# tasks.md — Spec 005 (Migração para Next.js)

## Checklist

- [x] plan.md aprovado
- [x] `package.json` criado com só next, react e react-dom e os scripts dev/build/start
- [x] `npm install` executado
- [x] Imagens copiadas para `public/imagens/` (mesmos arquivos)
- [x] `app/layout.js` criado (lang pt-BR, título, favicon)
- [x] `app/globals.css` criado (migração literal do css/estilos.css, ADR 0002)
- [x] `app/page.js` criado (página única com as seções das specs 001–003)
- [x] `app/componentes/` criados: cabeçalho (menu), cardápio (filtro), form-reserva (validação), dados-cardapio (8 itens)
- [x] CA01: `npm run dev` sobe em http://localhost:3000 (resposta HTTP 200, sem erros) e `npm run build` completa (exit 0, 3 páginas estáticas)
- [x] CA03: imagens carregam de public/imagens/, mesmos arquivos (logo.png, hero.jpg, cardapio/* confirmados com STATUS 200 via HTTP), todas com texto alternativo
- [x] CA04: package.json conferido (só next, react, react-dom)
- [ ] CA02: roteiro de conferência das specs 001–003 (registrado abaixo) — a executar no navegador pelo dono
- [ ] CA05: roteiro de navegador (1280/768/375, teclado, console) (registrado abaixo) — a executar no navegador pelo dono
- [ ] Status da spec mudado para "concluída" (só quando a rules/02 estiver toda atendida — depende de CA02 e CA05)
- [ ] Histórico da sessão registrado (rules/05) — a registrar ao encerrar

## Testes

Roteiros conforme a rules/03. O agente não abre navegador; os roteiros de navegador são executados pelo dono do projeto e os resultados registrados aqui.

### Roteiro 1 — Build e dev server (CA01)
Comandos `npm run build` (saída em log) e `npm run dev` com pedido HTTP a http://localhost:3000.
Resultado: build completa sem erro; o dev server responde com a página completa (título, seções, 8 pratos, formulário). Console do servidor sem erros.

### Roteiro 2 — Specs 001–003 reexecutadas no navegador (CA02)
Abrir http://localhost:3000 e conferir:
- 001: CA01 nome e frase; CA02 quadro de horários exato; CA03 endereço e telefone; CA04 botão "Reservar mesa" leva a #reservas; CA05 só imagens/hero.jpg, ambiente.jpg e logo.png, com alt.
- 002: CA01 4 categorias com os 8 itens; CA02 nome/descrição/preço/foto exatos; CA03 "R$ 34,00" etc.; CA04 Peixe grelhado "Acabou hoje" e apagado; CA05 etiquetas certas; CA06 8 fotos com alt; CA07 sem botão de pedido.
- 003: CA01 6 pessoas → mensagem para ligar (11) 4000-0000, 5 segue; CA02 hoje recusado, amanhã aceito; CA03 dia 30 aceito, 31 recusado; CA04 segunda recusada; CA05 terça: 11h30…14h30 e 18h30…22h00 de 30 em 30; CA06 domingo só almoço; CA07 campos obrigatórios bloqueiam com mensagem; CA08 recarregar a página não guarda nada; CA09 labels em todos os campos.
Resultado: pendente.

### Auditoria de 04/12/2026 (sessão 04)

- Node v24.15.0, Next 16.5.0 e React/React DOM 19.3.1 instalados; npm ls lista as dependências diretas sem dependências ausentes e três pacotes extraneous. Não foram instalados ou removidos pacotes.
- npm run build passou (exit 0). npm run dev iniciou corretamente e / e /admin/login responderam HTTP 200. Não há scripts lint ou test no package.json.
- Página pública testada no Edge headless em 1280/768/375 px: sem transbordamento horizontal e sem imagens quebradas. Menu mobile e âncora de reservas funcionam.
- Console limpo não atendido: erro React de chave ausente nos filtros. Filtro de categoria e login falharam; detalhes nos tasks das specs 006 e 008.
- O diretório atual não contém .git; git status retorna “not a git repository”. Não foi possível verificar branch, alterações ou histórico Git.
- A aprovação no build não valida o funcionamento das rotas autenticadas dinâmicas. A spec permanece pendente dos checks completos.

### Roteiro 3 — Telas, teclado e console (CA05)
Em 1280px, 768px e 375px: layout sem quebra; no celular, o botão Menu abre e fecha a navegação. Navegar só com Tab e Enter. Console sem erros.
Resultado: pendente.
