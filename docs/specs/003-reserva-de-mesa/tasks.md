# Tasks — Spec 003 (Reserva de mesa)

## Tarefas
- [ ] Formulário com nome, telefone, dia, horário, quantas pessoas (R01)
- [ ] Observação opcional com limite de 140 caracteres e contador (R02, decisão aprovada)
- [ ] Campo de dia limitado a amanhã até hoje + 30 dias (RN02)
- [ ] Select de horários gerado de 30 em 30 minutos: terça a sábado, almoço 11h30–14h30 e jantar 18h30–22h (RN04)
- [ ] Domingo: só almoço (RN05); segunda: nenhum horário (RN03)
- [ ] Validação no envio com mensagem de erro abaixo de cada campo (RN06)
- [ ] 6 pessoas ou mais: bloqueia e mostra "Mesa para até 5 pessoas. Mais que isso, tem que ligar: (11) 4000-0000" (RN01)
- [ ] Envio válido: confirmação na tela e formulário limpo, sem gravar nem enviar nada (RN07)
- [ ] Aviso na seção com as janelas de reserva (RN08)
- [ ] Rótulo acima de todo campo, responsivo 768px e 375px

## Testes
Roteiro para executar no navegador (o agente não abre navegador — registre os resultados):

1. Abra o index.html e vá até "Reserve sua mesa".
2. CA02 (fronteira do dia): escolha HOJE e envie — deve recusar ("a partir de amanhã"). Escolha AMANHÃ — deve aceitar.
3. CA03 (fronteira de 30 dias): escolha o 30º dia a contar de hoje — deve aceitar; o 31º — deve recusar ("no máximo 30 dias").
4. CA04: escolha uma SEGUNDA-FEIRA dentro do intervalo — deve recusar ("Segunda não abrimos") e o select de horários fica sem opções.
5. CA05 (passo de 30 min, terça a sábado): com uma terça a sábado escolhida, abra o horário: almoço de 11h30 a 14h30 e jantar de 18h30 a 22h00, de 30 em 30 minutos, nada fora disso.
6. CA06: escolha um DOMINGO — só almoço (11h30 a 14h30), nenhum horário de jantar.
7. CA01: preencha tudo com 5 pessoas — confirmação aparece; com 6 pessoas — bloqueia e mostra o telefone (11) 4000-0000.
8. CA07: envie o formulário vazio — cada campo obrigatório mostra o erro abaixo dele; telefone com 9 dígitos — erro; depois preencha tudo e envie — confirmação aparece e o formulário limpa.
9. CA08: depois de enviar, recarregue a página (F5) — nenhuma reserva aparece em lugar nenhum.
10. CA09: verifique em 1280px, 768px e 375px; navegue pelo formulário só com Tab e Enter; confira o Console sem erros.

Resultado: ( ) aguardando execução.

