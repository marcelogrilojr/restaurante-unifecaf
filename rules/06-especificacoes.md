# Regra 06 — Especificações

## Estrutura
Cada spec tem a sua pasta em docs/specs/, numerada em sequência (001, 002, 003...):

docs/specs/NNN-nome-curto/
- spec.md — o quê e por quê. Escrita a partir do briefing e aprovada por mim.
- plan.md — como fazer. Você propõe, eu aprovo.
- tasks.md — o passo a passo em checklist, com a seção "Testes".

## Ciclo de vida
- O status fica no topo da spec.md: rascunho → aprovada → concluída.
- Enquanto está em rascunho, a spec pode ser ajustada.
- Depois de aprovada, uma spec nunca é alterada (só o status, quando for concluída).
- Toda mudança — regra nova, regra corrigida ou funcionalidade nova — gera uma nova spec com o próximo número, que informa no topo qual spec ela altera (por exemplo: "Altera: 002").
- Um erro de implementação (o código não cumpre uma regra que já está na spec) não gera spec nova: corrija o código e registre no histórico.

## Conteúdo mínimo da spec.md
- Status e, se houver, "Altera: NNN".
- Problema e objetivo.
- Requisitos: o que o usuário pode fazer.
- Regras de negócio numeradas (RN01, RN02...).
- Fora do escopo.
- Critérios de aceite testáveis.

## Ordem de trabalho
spec aprovada → plan.md aprovado → tasks.md → implementação → testes → checks → histórico.