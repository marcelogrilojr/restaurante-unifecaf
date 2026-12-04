# Plan — Spec 002 (Cardápio digital)

Implementa docs/specs/002-cardapio-digital/spec.md, na seção #cardapio da página única.

## Como fazer
- js/cardapio.js: array `cardapio` com exatamente os 8 itens do briefing (categoria, nome, descrição, preco, destaque, temHoje, foto) e a lista `categorias` na ordem do briefing. O arquivo tem só dados, sem comportamento (ADR 0001).
- js/app.js: monta os blocos por categoria (Entradas, Pratos, Sobremesas, Bebidas — RN01) e o cartão de cada prato: foto 4:3 com alt (RN06), nome, descrição, "R$ preço" com o valor exato do briefing (RN03), etiqueta de destaque com o texto exato quando houver (RN05) e, quando temHoje é falso, classe .esgotado (cartão apagado) + etiqueta "Acabou hoje", mantendo o prato listado (RN04).
- Cartões sem botão ou ação de pedido (RN07).
- Filtro em pílulas ("Todas" + as 4 categorias) que esconde/mostra os blocos sem recarregar a página.
- Estilo conforme ADR 0002: pílulas, cartões com canto arredondado e sombra suave, foto 4:3.

## Arquivos
- js/cardapio.js — dados do cardápio.
- js/app.js — montagem e filtro.
- index.html — seção #cardapio com as pílulas.
- css/estilos.css — estilos das pílulas e cartões.
