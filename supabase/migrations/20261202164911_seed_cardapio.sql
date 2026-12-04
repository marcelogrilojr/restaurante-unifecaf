-- Spec 004 — dados iniciais: categorias e pratos do briefing (migration separada da estrutura)

insert into public.categorias (nome) values
  ('Entradas'), ('Pratos'), ('Sobremesas'), ('Bebidas');

insert into public.pratos (categoria_id, nome, descricao, preco, destaque, acabou, foto)
select c.id, v.nome, v.descricao, v.preco, v.destaque, v.acabou, v.foto
from (values
  ('Entradas', 'Bolinho de bacalhau', '6 unidades, com limão', 34.00, 'mais pedido', false, 'imagens/cardapio/bolinho-bacalhau.jpg'),
  ('Entradas', 'Bruschetta de tomate', 'Pão italiano, tomate e manjericão', 26.00, 'vegetariano', false, 'imagens/cardapio/bruschetta.jpg'),
  ('Pratos', 'Parmegiana de frango', 'Com arroz, fritas e molho da casa', 46.00, 'mais pedido', false, 'imagens/cardapio/parmegiana.jpg'),
  ('Pratos', 'Risoto de cogumelos', 'Cogumelos frescos e parmesão', 52.00, 'vegetariano', false, 'imagens/cardapio/risoto-cogumelos.jpg'),
  ('Pratos', 'Peixe grelhado', 'Legumes salteados e arroz de ervas', 58.00, null, true, 'imagens/cardapio/peixe-grelhado.jpg'),
  ('Sobremesas', 'Pudim de leite', 'Receita da família', 16.00, 'mais pedido', false, 'imagens/cardapio/pudim.jpg'),
  ('Sobremesas', 'Petit gâteau', 'Com sorvete de creme', 22.00, null, false, 'imagens/cardapio/petit-gateau.jpg'),
  ('Bebidas', 'Limonada suíça', '500 ml', 14.00, null, false, 'imagens/cardapio/limonada-suica.jpg')
) as v(categoria, nome, descricao, preco, destaque, acabou, foto)
join public.categorias c on c.nome = v.categoria;
