# Tasks — Spec 001 (Landing page)

## Tarefas
- [ ] Estrutura da página única no index.html, na ordem do ADR 0002 (cabeçalho fixo, início, sobre, cardápio, reservas, contato e horários, rodapé)
- [ ] Nome e frase da casa exatamente como no briefing (RN01)
- [ ] Quadro de horários dia a dia, exatamente como no briefing (RN02)
- [ ] Endereço e telefone exatamente como no briefing (RN03)
- [ ] Botão "Reservar mesa" como âncora para #reservas (RN04)
- [ ] Somente imagens de imagens/ (logo.png, hero.jpg, ambiente.jpg), todas com alt (RN05)
- [ ] Nenhum mapa ou iframe (RN06)
- [ ] Estilos conforme ADR 0002 (verde-água, creme, marrom escuro, rodapé escuro, cantos arredondados, sombras, fontes do sistema)
- [ ] Responsivo para 768px e 375px, com menu no celular no js/app.js

## Testes
Roteiro para executar no navegador (o agente não abre navegador — registre os resultados):

1. Abra o index.html (dois cliques).
2. CA01: confira o nome "Restaurante Grilos" e a frase "Comida caseira, mesa de família".
3. CA02: confira os horários: Segunda: fechado; Terça a sexta: 11h30–15h e 18h30–23h; Sábado: 11h30–23h; Domingo: 11h30–16h.
4. CA03: confira "Rua das Laranjeiras, 120 — Vila Clementino" e "(11) 4000-0000".
5. CA04: clique em "Reservar mesa" e verifique que a página rola até a seção de reservas.
6. CA05: confira que só aparecem logo.png, hero.jpg e ambiente.jpg e que todas têm alt.
7. CA06: verifique em 1280px, 768px e 375px (F12 > modo responsivo).
8. CA07: navegue só com Tab e Enter (menu, botão) e confira no Console (F12) que não há erros.

Resultado: ( ) aguardando execução.

