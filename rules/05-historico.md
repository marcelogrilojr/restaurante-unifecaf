# Regra 05 — Histórico

## Por quê
A conversa com o agente se perde: o modelo muda, a sessão fecha, a cota acaba. O histórico guarda o que foi feito e por quê, para que qualquer pessoa — ou outro agente — continue o trabalho de onde parou.

## Como
- Ao final de cada sessão de trabalho, crie um arquivo novo em docs/historico/ com o nome sessao-NN.md (NN = próximo número livre: 01, 02, 03...).
- Nunca altere o histórico de uma sessão anterior: cada sessão gera o seu próprio arquivo.
- Escreva a data e a hora no início do arquivo.
- Use estas seções:
  - Objetivo da sessão
  - Specs trabalhadas (e o status de cada uma)
  - O que foi feito
  - Arquivos criados ou alterados
  - Decisões tomadas (e por quê)
  - Problemas encontrados
  - Próximos passos
- Ao começar uma sessão nova, leia o histórico mais recente antes de qualquer outra coisa.