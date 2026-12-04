// Dados do cardápio do Restaurante Grilos.
// Fonte: docs/specs/002-cardapio-digital/spec.md (dados do briefing).
// Este arquivo tem SOMENTE dados, sem comportamento (ADR 0001).

// Categorias na ordem do briefing.
const categorias = [
  { chave: "entradas", nome: "Entradas" },
  { chave: "pratos", nome: "Pratos" },
  { chave: "sobremesas", nome: "Sobremesas" },
  { chave: "bebidas", nome: "Bebidas" },
];

// Os 8 itens do briefing. preco = valor exato do briefing;
// destaque = null quando o briefing marca "—"; temHoje = coluna "Tem hoje?".
const cardapio = [
  {
    categoria: "entradas",
    nome: "Bolinho de bacalhau",
    descricao: "6 unidades, com limão",
    preco: "34,00",
    destaque: "Mais pedido",
    temHoje: true,
    foto: "imagens/cardapio/bolinho-bacalhau.jpg",
  },
  {
    categoria: "entradas",
    nome: "Bruschetta de tomate",
    descricao: "Pão italiano, tomate e manjericão",
    preco: "26,00",
    destaque: "Vegetariano",
    temHoje: true,
    foto: "imagens/cardapio/bruschetta.jpg",
  },
  {
    categoria: "pratos",
    nome: "Parmegiana de frango",
    descricao: "Com arroz, fritas e molho da casa",
    preco: "46,00",
    destaque: "Mais pedido",
    temHoje: true,
    foto: "imagens/cardapio/parmegiana.jpg",
  },
  {
    categoria: "pratos",
    nome: "Risoto de cogumelos",
    descricao: "Cogumelos frescos e parmesão",
    preco: "52,00",
    destaque: "Vegetariano",
    temHoje: true,
    foto: "imagens/cardapio/risoto-cogumelos.jpg",
  },
  {
    categoria: "pratos",
    nome: "Peixe grelhado",
    descricao: "Legumes salteados e arroz de ervas",
    preco: "58,00",
    destaque: null,
    temHoje: false,
    foto: "imagens/cardapio/peixe-grelhado.jpg",
  },
  {
    categoria: "sobremesas",
    nome: "Pudim de leite",
    descricao: "Receita da família",
    preco: "16,00",
    destaque: "Mais pedido",
    temHoje: true,
    foto: "imagens/cardapio/pudim.jpg",
  },
  {
    categoria: "sobremesas",
    nome: "Petit gâteau",
    descricao: "Com sorvete de creme",
    preco: "22,00",
    destaque: null,
    temHoje: true,
    foto: "imagens/cardapio/petit-gateau.jpg",
  },
  {
    categoria: "bebidas",
    nome: "Limonada suíça",
    descricao: "500 ml",
    preco: "14,00",
    destaque: null,
    temHoje: true,
    foto: "imagens/cardapio/limonada-suica.jpg",
  },
];
