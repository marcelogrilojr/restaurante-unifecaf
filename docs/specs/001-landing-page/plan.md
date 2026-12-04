# Plan — Spec 001 (Landing page)

Implementa docs/specs/001-landing-page/spec.md. Aprovada em plan (sessão 01).

## Como fazer
- Página única no index.html, conforme ADR 0001 e ADR 0002: cabeçalho fixo com menu, início, sobre, cardápio (spec 002), reservas (spec 003), contato e horários, rodapé.
- Nome ("Restaurante Grilos"), frase da casa ("Comida caseira, mesa de família"), horários e contato escritos direto no HTML, sem dados dinâmicos (RN01–RN03).
- Botão "Reservar mesa" como âncora para a seção #reservas (RN04). Sem link externo e sem `tel:` automático.
- Imagens somente de imagens/ (logo.png, hero.jpg, ambiente.jpg), todas com alt (RN05). Nenhum mapa ou iframe (RN06).
- Visual conforme ADR 0002: verde-água #2bb3b6, fundo creme claro, texto marrom escuro, rodapé escuro, cantos arredondados, sombras suaves, fontes do sistema (serifa em títulos, sem serifa no corpo), desktop first.
- Responsivo com media queries para 768px e 375px; menu de celular controlado pelo js/app.js.

## Arquivos
- index.html — cabeçalho, início, sobre, contato e rodapé.
- css/estilos.css — estilos gerais e responsivos.
- js/app.js — menu no celular.
