# Spec 003 — Reserva de mesa

Status: aprovada

## Problema e objetivo

As reservas do Restaurante Grilos chegam por telefone e são anotadas num caderno, e algumas se perdem. O objetivo é permitir a reserva de mesa pelo site. Por enquanto é só uma simulação: o site não precisa guardar nada.

## Requisitos

- R01. Formulário de reserva com os campos: nome, telefone, dia, horário e quantas pessoas.
- R02. Campo opcional de observação curta.
- R03. Ao enviar, o site mostra uma confirmação na tela (simulação: nada é guardado nem enviado).

## Regras de negócio

- RN01. A reserva é para até 5 pessoas. O campo aceita de 1 a 5. Se a pessoa indicar mais de 5, o site não aceita e mostra a orientação para ligar: (11) 4000-0000.
- RN02. O dia escolhido deve ser a partir de amanhã e, no máximo, com 30 dias de antecedência. Hoje e datas passadas não são aceitos; datas a mais de 30 dias também não.
- RN03. Segunda-feira não pode ser escolhida (o restaurante não abre).
- RN04. Os horários disponíveis são de 30 em 30 minutos, dentro das janelas do briefing:
  - Terça a sábado: almoço das 11h30 às 14h30 e jantar das 18h30 às 22h.
  - Domingo: só almoço, das 11h30 às 14h30.
- RN05. Em domingo, nenhum horário de jantar é oferecido.
- RN06. São obrigatórios: nome, telefone, dia, horário e quantas pessoas. A observação é opcional. O envio sem campo obrigatório preenchido é bloqueado com mensagem.
- RN07. A reserva é simulação: nada é gravado em banco, arquivo ou serviço externo; nada é enviado por e-mail ou mensagem (rules/01: não guardar nem enviar dados além do que a spec pede).
- RN08. Os horários de funcionamento gerais (11h30–15h, até 23h etc.) NÃO valem para reserva; vale só a janela de reserva da RN04.

## Fora do escopo

- Guardar a reserva (banco de dados, arquivo, e-mail, WhatsApp).
- Envio de confirmação por e-mail ou mensagem.
- Login, painel administrativo.
- Pedidos, delivery ou pagamento.
- Escolha de mesa específica ou número de mesa.

## Critérios de aceite

- CA01. Com 5 pessoas, a reserva segue; com 6 pessoas, aparece a orientação para ligar (11) 4000-0000 e a reserva não segue (RN01).
- CA02. Escolhendo hoje, o dia é recusado; escolhendo amanhã, é aceito (RN02).
- CA03. Escolhendo o dia 30 à frente, é aceito; o dia 31 à frente, é recusado (RN02).
- CA04. Escolhendo uma segunda-feira, o dia é recusado com aviso (RN03).
- CA05. Em um dia de terça a sábado, os horários oferecidos vão de 30 em 30 minutos: almoço dentro de 11h30–14h30 e jantar dentro de 18h30–22h; nenhum horário fora dessas janelas ou fora do passo de 30 minutos aparece (RN04).
- CA06. Em um domingo, só aparecem horários de almoço (11h30–14h30); nenhum horário de jantar aparece (RN05).
- CA07. Enviar o formulário com qualquer campo obrigatório vazio é bloqueado, indicando o campo que falta; com tudo preenchido, a confirmação aparece na tela (RN06, RN07).
- CA08. Depois de enviar, recarregar a página mostra que nada foi guardado: a reserva não aparece em lugar nenhum (RN07).
- CA09. O formulário tem label em todos os campos, funciona em 1280px, 768px e 375px, é navegável só com teclado e o console não mostra erros (rules/03, rules/04).
