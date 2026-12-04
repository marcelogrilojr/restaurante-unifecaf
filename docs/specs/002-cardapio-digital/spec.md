# Spec 002 — Cardápio digital

Status: aprovada

## Problema e objetivo

O cardápio do Restaurante Grilos circula em PDF pelo WhatsApp e fica desatualizado. O objetivo é colocar o cardápio no site, separado por categoria, com preço e foto, mostrando o que acabou no dia — assim o cliente vê o cardápio atualizado sem depender de PDF.

## Requisitos

- R01. Exibir o cardápio separado por categoria: Entradas, Pratos, Sobremesas e Bebidas.
- R02. Cada prato mostra: nome, descrição, preço e foto.
- R03. Indicar visualmente o prato que acabou no dia.
- R04. Mostrar a etiqueta de destaque quando o prato tiver uma ("Mais pedido" ou "Vegetariano").

## Regras de negócio

- RN01. As categorias são exatamente as do briefing: Entradas, Pratos, Sobremesas e Bebidas.
- RN02. O cardápio contém exatamente os pratos da tabela abaixo, sem acrescentar nem remover itens (dados do briefing):

| Categoria | Prato | Descrição | Preço | Destaque | Tem hoje? | Foto |
|---|---|---|---|---|---|---|
| Entradas | Bolinho de bacalhau | 6 unidades, com limão | 34,00 | Mais pedido | sim | imagens/cardapio/bolinho-bacalhau.jpg |
| Entradas | Bruschetta de tomate | Pão italiano, tomate e manjericão | 26,00 | Vegetariano | sim | imagens/cardapio/bruschetta.jpg |
| Pratos | Parmegiana de frango | Com arroz, fritas e molho da casa | 46,00 | Mais pedido | sim | imagens/cardapio/parmegiana.jpg |
| Pratos | Risoto de cogumelos | Cogumelos frescos e parmesão | 52,00 | Vegetariano | sim | imagens/cardapio/risoto-cogumelos.jpg |
| Pratos | Peixe grelhado | Legumes salteados e arroz de ervas | 58,00 | — | não | imagens/cardapio/peixe-grelhado.jpg |
| Sobremesas | Pudim de leite | Receita da família | 16,00 | Mais pedido | sim | imagens/cardapio/pudim.jpg |
| Sobremesas | Petit gâteau | Com sorvete de creme | 22,00 | — | sim | imagens/cardapio/petit-gateau.jpg |
| Bebidas | Limonada suíça | 500 ml | 14,00 | — | sim | imagens/cardapio/limonada-suica.jpg |

- RN03. O preço é exibido com o valor exato da tabela acima, no formato brasileiro "R$ 34,00" (valor do briefing + prefixo R$).
- RN04. Um prato com "Tem hoje? = não" aparece com a indicação "Acabou hoje" e com aparência de esgotado (apagado); ele continua listado, porque a lista é a do cardápio completo.
- RN05. Um prato com destaque exibe a etiqueta com o texto exato do briefing ("Mais pedido" ou "Vegetariano"). Prato com "—" no briefing não tem etiqueta.
- RN06. Cada foto vem do caminho exato da coluna Foto da tabela (somente imagens/cardapio/), e todas têm texto alternativo (rules/04).
- RN07. Não há como pedir, comprar ou reservar prato pelo cardápio: é só exibição.

## Fora do escopo

- Pedidos pelo site, delivery ou pagamento.
- Login, painel administrativo ou banco de dados (a lista "tem hoje?" fica fixa no código, atualizada editando o código).
- Envio de e-mail ou mensagem de confirmação.
- Filtros de busca ou pesquisa por prato.

## Critérios de aceite

- CA01. O cardápio mostra as 4 categorias (Entradas, Pratos, Sobremesas, Bebidas) e, dentro de cada uma, exatamente os itens da RN02 na categoria certa (RN01, RN02).
- CA02. Cada um dos 8 itens mostra nome, descrição, preço e foto, com os valores exatos da RN02 (RN02).
- CA03. Todos os preços aparecem no formato "R$ XX,XX" e conferem um a um com a tabela (RN03).
- CA04. "Peixe grelhado" aparece com a indicação "Acabou hoje" e com aparência de esgotado; os outros 7 itens não aparecem como esgotados (RN04).
- CA05. As etiquetas "Mais pedido" aparecem em Bolinho de bacalhau, Parmegiana de frango e Pudim de leite; "Vegetariano" em Bruschetta de tomate e Risoto de cogumelos; os itens com "—" no briefing (Peixe grelhado, Petit gâteau, Limonada suíça) não têm nenhuma etiqueta (RN05).
- CA06. Todas as 8 fotos carregam a partir de imagens/cardapio/ e cada uma tem texto alternativo (RN06).
- CA07. Não existe botão ou ação de pedido em nenhum item do cardápio (RN07).
- CA08. O cardápio funciona em 1280px, 768px e 375px, é navegável só com teclado e o console não mostra erros (rules/03).
