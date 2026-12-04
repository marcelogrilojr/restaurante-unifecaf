# Plan — Spec 003 (Reserva de mesa)

Implementa docs/specs/003-reserva-de-mesa/spec.md, na seção #reservas da página única.

## Como fazer
- Formulário no HTML: nome, telefone, dia (type=date), horário (select), quantas pessoas (type=number) e observação (textarea, maxlength 140). Rótulo acima do campo e mensagem de erro abaixo (ADR 0002). `novalidate` para as mensagens serem as nossas.
- js/app.js:
  - min = amanhã e max = hoje + 30 dias, calculados pelo navegador (RN02).
  - select de horários gerado a partir do dia escolhido: sempre de 30 em 30 minutos; terça a sábado, almoço 11h30–14h30 e jantar 18h30–22h; domingo, só almoço 11h30–14h30 (RN04); segunda não gera horários (RN03).
  - Validação no envio: nome obrigatório; telefone com 10 ou 11 dígitos (DDD); dia entre amanhã e 30 dias e não segunda; horário obrigatório e pertencente à lista do dia; pessoas inteiro de 1 a 5 — 6 ou mais bloqueia com "Mesa para até 5 pessoas. Mais que isso, tem que ligar: (11) 4000-0000" (RN01, RN06).
  - Envio válido: mensagem de confirmação na tela e formulário limpo. Nada é guardado nem enviado: zero localStorage, zero rede (RN07).
- Aviso no topo da seção com as janelas de reserva, para separar do horário de funcionamento geral (RN08).

## Decisões aprovadas na sessão 01
- 14h30 e 22h contam como horários válidos de início de reserva (leitura literal do briefing).
- Telefone: 10 ou 11 dígitos, com DDD.
- Observação: até 140 caracteres, com contador visível.
- Texto da confirmação: "Reserva solicitada com sucesso! (Simulação: nada foi registrado.)"
- Prato esgotado do cardápio mantém preço e descrição visíveis.

## Arquivos
- index.html — seção #reservas com o formulário.
- js/app.js — geração de horários e validação.
- css/estilos.css — estilos do formulário.
