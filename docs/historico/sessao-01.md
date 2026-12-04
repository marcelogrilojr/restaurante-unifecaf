# Sessão 01 — 01/12/2026, 11h22

## Objetivo da sessão
Escrever as specs 001, 002 e 003 a partir do briefing e, após a aprovação, implementar a versão 0.1 do site (HTML, CSS e JS puros).

## Specs trabalhadas
- 001-landing-page: rascunho → aprovada (implementada, testes de navegador pendentes)
- 002-cardapio-digital: rascunho → aprovada (implementada, testes de navegador pendentes)
- 003-reserva-de-mesa: rascunho → aprovada (implementada, testes de navegador pendentes)

## O que foi feito
- Leitura do AGENTS.md, das rules 01 a 06, do briefing e dos ADRs 0001 e 0002.
- Escrita das três specs (RNs numeradas, critérios de aceite testáveis, fora do escopo) e listagem das ambiguidades do briefing.
- Aprovação das specs e do plano; status mudado para "aprovada"; plan.md criado para cada uma.
- Implementação: index.html (página única), css/estilos.css, js/cardapio.js (só dados) e js/app.js (menu no celular, montagem e filtro do cardápio, geração de horários e validação da reserva).
- Checagem de sintaxe dos dois arquivos JS com `node --check` (passou; nada foi instalado).
- Roteiros de teste escritos no tasks.md de cada spec, porque o agente não consegue abrir o site em navegador.

## Arquivos criados ou alterados
- docs/specs/001-landing-page/spec.md (status), plan.md, tasks.md
- docs/specs/002-cardapio-digital/spec.md (status), plan.md, tasks.md
- docs/specs/003-reserva-de-mesa/spec.md (status), plan.md, tasks.md
- index.html, css/estilos.css, js/cardapio.js, js/app.js
- docs/historico/sessao-01.md

## Decisões tomadas
- 14h30 e 22h contam como horários válidos de INÍCIO de reserva (leitura literal do "das 11h30 às 14h30").
- Telefone validado com 10 ou 11 dígitos, exigindo DDD.
- Observação limitada a 140 caracteres, com contador visível.
- Preço exibido como "R$ 34,00" (valor do briefing com prefixo R$).
- Confirmação da reserva simulada: mensagem na tela, sem gravar nem enviar nada.
- "Acabou hoje" mantém preço e descrição visíveis, com foto apagada.

## Problemas encontrados
- Terminal do ambiente capturou saída de forma instável; contornado repetindo os comandos.
- Um erro de digitação no fechamento da função limparErros foi corrigido durante a escrita do js/app.js (a checagem de sintaxe passou depois da correção).

## Próximos passos
- Executar os roteiros de teste do tasks.md de cada spec e registrar os resultados.
- Com todos os critérios atendidos e o console limpo, mudar o status das três specs para "concluída".
