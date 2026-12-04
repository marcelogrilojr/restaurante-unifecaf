# plan.md — Spec 005 (Migração para Next.js)

## Como fazer

1. **Projeto mínimo**: escrever o `package.json` à mão (sem `create-next-app`, que instala ESLint/TypeScript e violaria o CA04) com os scripts `dev`, `build` e `start` e só os pacotes `next`, `react` e `react-dom` (ADR 0001). Instalar com `npm install`.
2. **Estrutura (ADR 0001)**:
   - `app/layout.js` — raiz, `lang="pt-BR"`, título e favicon (`/imagens/logo.png`).
   - `app/page.js` — página única com as seções das specs 001–003: cabeçalho, início, sobre, cardápio, reservas, contato e rodapé.
   - `app/globals.css` — migração literal de `css/estilos.css` (ADR 0002), sem mudanças de visual.
   - `app/componentes/cabecalho.js` — componente de cliente: menu do celular (abre/fecha, `aria-expanded`).
   - `app/componentes/cardapio.js` — componente de cliente: pílulas de filtro e cartões dos pratos.
   - `app/componentes/form-reserva.js` — componente de cliente: toda a validação da spec 003.
   - `app/componentes/dados-cardapio.js` — módulo só de dados (mesmos 8 itens da spec 002).
3. **Imagens**: copiar a pasta `imagens/` para `public/imagens/` (mesmos arquivos; caminhos no código com `/imagens/...`). A foto do prato continua guardada sem barra inicial (`imagens/cardapio/...`), como decidido na spec 004 — o componente junta com `/`.
4. **Comportamento**: portar as funções da v0.1 (gerar horários, limites do dia, validações) para React, com as mesmas mensagens e decisões da sessão 01 (14h30 e 22h válidos; telefone 10 ou 11 dígitos; observação 140 com contador; confirmação simulada). `min`/`max` do campo de dia e a montagem dependem da data de hoje, então rodam só no navegador (`useEffect`), para não quebrar a hidratação.

## Decisões

- Componentes de cliente dentro de `app/componentes/`: o ADR não lista essa pasta, mas ela fica dentro da organização prevista (`app/`) e evita espalhar arquivos; registrada aqui e no histórico.
- O CSS migra literal, inclusive o seletor `.form-reserva`, para manter o visual idêntico ao aprovado (a v0.1 usa `id` no formulário, e o CSS de grade não chega a se aplicar — nada é "corrigido" nesta migração).
- A pasta `imagens/` original e os arquivos da v0.1 (`index.html`, `css/`, `js/`) não são apagados nesta sessão: ficam parados até o dono confirmar a remoção (rules/01).
- Sem commit ou push sem aprovação (rules/08).

## Fora do escopo (da spec)

Banco, cardápio dinâmico, gravação de reserva (006); login e painel (007); publicação.
