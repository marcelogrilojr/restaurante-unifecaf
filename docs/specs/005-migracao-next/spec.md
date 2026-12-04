# Spec 005 — Migração para Next.js

Status: aprovada

Altera: 001, 002, 003 (mantém o comportamento aprovado; muda a tecnologia, conforme o ADR 0001 revisado)

## Problema e objetivo

A versão 0.1 é HTML, CSS e JavaScript puros, que abrem com dois cliques. O briefing-02 pede reservas guardadas, painel só do dono e cardápio que o dono altera — o que exige a stack do ADR 0001 revisada: Next.js com App Router e JavaScript, rodando local com `npm run dev`. O objetivo é migrar o site para essa stack mantendo exatamente o mesmo visual (ADR 0002) e o mesmo comportamento aprovado nas specs 001 a 003. O banco entra na spec 006; aqui o site ainda não grava nada.

## Requisitos

- R01. Projeto Next.js (App Router, JavaScript, sem TypeScript), instalado só com os pacotes next, react e react-dom (ADR 0001). Roda com `npm run dev`.
- R02. O site público fica em app/page.js (página única) e apresenta tudo o que as specs 001–003 aprovaram: apresentação da casa, horário, contato, cardápio e formulário de reserva.
- R03. O visual migra para app/globals.css, seguindo o ADR 0002: verde-água #2bb3b6, fundo creme, texto marrom escuro, rodapé escuro, fontes do sistema, cantos arredondados, página única com cabeçalho fixo.
- R04. As fotos mudam para public/imagens/ (mesmos arquivos; caminhos atualizados no código). Nenhuma imagem nova ou externa.
- R05. O cardápio continua vindo de dados fixos no projeto (módulo JavaScript com os mesmos 8 itens da spec 002), ainda sem banco.
- R06. O formulário de reserva continua simulação: valida e mostra confirmação, nada é gravado nem enviado.

## Regras de negócio

- RN01. O comportamento público é idêntico ao aprovado: valem as RNs das specs 001 (apresentação, horários exatos, contato, botão Reservar, sem mapa), 002 (categorias, 8 itens, formato "R$ XX,XX", "Acabou hoje" apagado, etiquetas, fotos de imagens/cardapio/, sem pedido) e 003 (1 a 5 pessoas com orientação para ligar, amanhã até 30 dias, segunda fechado, janelas de almoço/jantar de 30 em 30 minutos, domingo só almoço, campos obrigatórios, nada gravado).
- RN02. Valem as decisões registradas da sessão 01: 14h30 e 22h são horários de início válidos; telefone com 10 ou 11 dígitos, com DDD; observação com contador (limite 140 na v0.1 — o briefing-02 muda para 200 na spec 006).
- RN03. Horário de funcionamento e contato continuam no código (briefing-02: editar pelo painel está fora do escopo).
- RN04. Nada de recursos externos: sem CDN, sem fontes da internet, sem imagens da internet, sem mapa (ADR 0001, rules/01).
- RN05. O site público continua sendo uma página única com navegação por âncoras; o App Router pode ser usado sem rotas extras agora.
- RN06. Todo texto visível em português do Brasil; código simples com comentários curtos (rules/04).

## Fora do escopo

- Banco de dados, cardápio dinâmico, gravação de reserva (spec 006).
- Login, painel do dono, /admin (spec 007).
- Publicação na internet; pedidos, delivery, pagamento; e-mail ou WhatsApp; mapa.

## Critérios de aceite

- CA01. `npm run dev` sobe o site em http://localhost:3000 sem erros, e o build (`npm run build`) completa sem erro.
- CA02. Reexecutando os critérios de aceite das specs 001 (CA01–CA07), 002 (CA01–CA08) e 003 (CA01–CA09), todos passam com o mesmo resultado da versão 0.1.
- CA03. As imagens carregam de public/imagens/ com os mesmos arquivos de antes e todas têm texto alternativo.
- CA04. Não existe nenhum arquivo/pacote fora do permitido pelo ADR 0001 (checar package.json: só next, react, react-dom e o que o Next exige para rodar).
- CA05. O site funciona em 1280px, 768px e 375px, é navegável só com teclado e o console não mostra erros (rules/03).
- CA06. Testes de permissão: não se aplicam nesta spec — não há banco nem login ainda; eles entram na spec 006 (visitante) e 007 (dono e outro usuário logado).
