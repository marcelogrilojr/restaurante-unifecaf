# Spec 001 — Landing page

Status: aprovada

## Problema e objetivo

Muitos clientes ligam só para saber o horário do Restaurante Grilos, e a casa não tem uma página que a apresente. O objetivo é uma página que apresente o restaurante, mostre horário de funcionamento e contato, e leve o visitante a reservar uma mesa sem precisar ligar para perguntar nada.

O restaurante é pequeno, de bairro (Vila Clementino), com comida caseira e clientes fiéis da vizinhança. A frase da casa é "Comida caseira, mesa de família". Muitos clientes olham o site no computador do trabalho e, depois, no celular.

## Requisitos

- R01. Apresentar a casa: nome "Restaurante Grilos" e a frase da casa "Comida caseira, mesa de família".
- R02. Mostrar o horário de funcionamento completo, dia por dia.
- R03. Mostrar o contato: endereço e telefone.
- R04. Ter um botão "Reservar" que leva o visitante para a reserva de mesa (spec 003).
- R05. Usar somente as fotos disponíveis na pasta imagens/: imagens/logo.png, imagens/hero.jpg (salão) e imagens/ambiente.jpg.

## Regras de negócio

- RN01. O nome exibido é "Restaurante Grilos" e a frase da casa é "Comida caseira, mesa de família", exatamente como no briefing.
- RN02. O horário de funcionamento exibido é exatamente este:
  - Segunda: fechado.
  - Terça a sexta: 11h30–15h e 18h30–23h.
  - Sábado: 11h30–23h.
  - Domingo: 11h30–16h.
- RN03. O contato exibido é exatamente este: Rua das Laranjeiras, 120 — Vila Clementino; telefone (11) 4000-0000.
- RN04. O botão de reserva leva à reserva de mesa da spec 003; não abre link externo nem dispara ligação por conta própria.
- RN05. Somente imagens da pasta imagens/ podem ser usadas, com os caminhos listados em R05. Nenhuma imagem da internet.
- RN06. A página não pode conter mapa (o briefing exclui mapa).

## Fora do escopo

- Pedidos pelo site, delivery ou pagamento.
- Login, painel administrativo ou banco de dados.
- Envio de e-mail ou mensagem de confirmação.
- Mapa.
- Cardápio embutido na landing (fica na spec 002).

## Critérios de aceite

- CA01. Ao abrir a página, aparece o nome "Restaurante Grilos" e a frase "Comida caseira, mesa de família" (RN01).
- CA02. O quadro de horários mostra as cinco situações de RN02: segunda fechado; terça a sexta com os dois turnos (11h30–15h e 18h30–23h); sábado 11h30–23h; domingo 11h30–16h. Nenhum horário diferente destes aparece.
- CA03. O endereço "Rua das Laranjeiras, 120 — Vila Clementino" e o telefone "(11) 4000-0000" aparecem na página (RN03).
- CA04. Clicar no botão de reserva leva à tela/seção de reserva de mesa da spec 003 (RN04).
- CA05. Todas as imagens exibidas vêm de imagens/logo.png, imagens/hero.jpg ou imagens/ambiente.jpg, e cada uma tem texto alternativo (RN05; rules/04).
- CA06. A página funciona em 1280px, 768px e 375px de largura, sem quebra de layout (rules/03).
- CA07. A página é navegável só com teclado (Tab e Enter) e o console do navegador não mostra erros (rules/03).
