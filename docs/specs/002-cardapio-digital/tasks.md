# Tasks — Spec 002 (Cardápio digital)

## Tarefas
- [ ] js/cardapio.js com os 8 itens exatos do briefing e as 4 categorias (RN01, RN02)
- [ ] Montagem dos blocos por categoria no js/app.js, na ordem do briefing
- [ ] Cartão com foto 4:3, nome, descrição e preço "R$ XX,XX" (RN03)
- [ ] "Peixe grelhado" com aparência de esgotado e etiqueta "Acabou hoje" (RN04)
- [ ] Etiquetas "Mais pedido" e "Vegetariano" com o texto exato; "—" sem etiqueta (RN05)
- [ ] Fotos pelos caminhos exatos da tabela, com alt (RN06)
- [ ] Nenhum botão de pedido no cartão (RN07)
- [ ] Filtro em pílulas (Todas + 4 categorias)
- [ ] Responsivo para 768px e 375px (grade 2 colunas no tablet, 1 no celular)

## Testes
Roteiro para executar no navegador (o agente não abre navegador — registre os resultados):

1. Abra o index.html e vá até a seção Cardápio.
2. CA01: confira as 4 categorias (Entradas, Pratos, Sobremesas, Bebidas) e os itens de cada uma: Entradas = Bolinho de bacalhau e Bruschetta de tomate; Pratos = Parmegiana, Risoto e Peixe grelhado; Sobremesas = Pudim e Petit gâteau; Bebidas = Limonada suíça.
3. CA02: confira nome, descrição e foto de cada um dos 8 itens.
4. CA03: confira os preços: 34,00 / 26,00 / 46,00 / 52,00 / 58,00 / 16,00 / 22,00 / 14,00, todos como "R$ XX,XX".
5. CA04: confira que só o "Peixe grelhado" tem "Acabou hoje" e aparece apagado.
6. CA05: confira as etiquetas: "Mais pedido" no bolinho, na parmegiana e no pudim; "Vegetariano" na bruschetta e no risoto; nenhuma no peixe, no petit gâteau e na limonada.
7. CA06: confira que as 8 fotos carregam (nenhuma quebrada) e têm alt.
8. CA07: confira que não há botão de pedido em nenhum cartão.
9. Clique em cada pílula: só a categoria escolhida aparece; "Todas" mostra tudo.
10. CA08: verifique em 1280px, 768px e 375px; navegue pelo cardápio só com Tab e Enter; confira o Console sem erros.

Resultado: ( ) aguardando execução.

