# ADR 0002 — Design

Status: aceita (versão 0.1)

## Contexto
A Restaurante Grilos é um restaurante pequeno de bairro, com comida caseira e clientes fiéis da vizinhança ("Comida caseira, mesa de família"). Muitos clientes olham o site no computador do trabalho e, depois, no celular. A página precisa transmitir o clima acolhedor da casa e apresentar, com clareza, o cardápio, as reservas e o contato com horário.

## Decisão
- Cores:
  - Cor principal: `#2bb3b6` (verde-água), usada em botões, links e destaques;
  - Fundo creme claro nas páginas;
  - Textos em marrom escuro;
  - Rodapé escuro.
- Clima acolhedor: cantos arredondados, sombras suaves e bastante espaço entre as seções.
- Fontes do sistema (nenhuma fonte externa, seguindo o ADR 0001): títulos com serifa, textos sem serifa.
- Layout desktop first: pensado para o computador e adaptado para tablet e celular.
- Página única, nesta ordem: cabeçalho fixo com menu, início, sobre, cardápio, reservas, contato e horários, rodapé.
- Componentes:
  - Botão;
  - Filtro do cardápio em pílulas;
  - Cartão de prato com foto 4:3;
  - Formulário de reserva com rótulo acima do campo e mensagem de erro abaixo.

## Alternativas consideradas
- Cores vibrantes ou fundo branco puro: não combinam com o clima caseiro e acolhedor da casa.
- Fontes da internet (Google Fonts ou similares): ficariam mais bonitas, mas o ADR 0001 proíbe recursos externos; fontes do sistema abrem instantaneamente e funcionam offline.
- Layout mobile first: práticas em projetos novos, mas o público usa mais o computador no trabalho e a versão desktop é a principal para esta primeira versão.
- Várias páginas (uma por seção): exige navegação entre páginas e mais arquivos; uma página única com menu no cabeçalho fixo resolve para um site pequeno.
- Filtro do cardápio em lista ou menu suspenso: pílulas são mais visíveis e fáceis de tocar no celular.

## Consequências
- Positivas: o visual fica coerente com a frase da casa, os componentes são simples de implementar em CSS puro e a página única facilita achar cardápio, reserva e horário.
- Negativas: sem fontes externas, o visual de títulos depende das fontes instaladas no computador de cada visitante; a versão desktop first exige atenção extra para que a adaptação para tablet e celular realmente funcione. Quando o site for publicado ou ganhar novas seções, este ADR pode ser revisado por um novo ADR de design.