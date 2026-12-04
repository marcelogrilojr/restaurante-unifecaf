# plan.md — Spec 004 (Modelo de dados)

## Como fazer

Duas migrations, estrutura e dados separados (rules/07):

### Migration A — `modelo_inicial` (estrutura)
1. Criar `categorias`, `pratos`, `reservas` e `admins` com os campos e restrições da spec 004 (uuid com gen_random_uuid(), timestamptz com now(), numeric(10,2) para dinheiro).
2. Checks: preço > 0; destaque em ('mais pedido','vegetariano'); foto em imagens/cardapio/; categoria nos 4 nomes; pessoas 1–5; sem segunda-feira; janelas de almoço (11h30–14h30, ter–dom) ou jantar (18h30–22h, ter–sáb); passo de 30 min; observação ≤ 200; status nos 4 valores com default 'pendente'.
3. Chaves estrangeiras: pratos.categoria_id → categorias(id); admins.usuario_id → auth.users(id), unique.
4. Criar a função `e_dono()` (security definer): verdadeira se o usuário logado está em admins.
5. Ativar RLS nas 4 tabelas; como o Supabase concede tudo por padrão, revogar tudo e conceder só o necessário:
   - categorias: SELECT para anon e authenticated; policy SELECT para todos.
   - pratos: SELECT para anon e authenticated; policy SELECT para todos; policy UPDATE para authenticated se e_dono(); GRANT de UPDATE só na coluna acabou.
   - reservas: INSERT (colunas do formulário) para anon e authenticated; SELECT e UPDATE(só status) para authenticated; policies de INSERT para todos, SELECT/UPDATE só se e_dono().
   - admins: SELECT para authenticated; policy só da própria linha.

### Migration B — `seed_cardapio` (dados iniciais)
1. Inserir as categorias Entradas, Pratos, Sobremesas, Bebidas.
2. Inserir os 8 pratos do briefing, ligando cada um à sua categoria, com preco, destaque, acabou (só Peixe grelhado = true) e foto exatos da spec.

### Aplicação (rules/07)
Cada migration: `npx supabase migration new <nome>` → escrever o SQL → mostrar resumo → `npx supabase db push --dry-run --remote` → esperar "aprovo a migration" no chat → `npx supabase db push --remote --yes`. Uma migration aplicada nunca é editada.

### Depois das migrations
- Atualizar/criar docs/modelo-dados.md (rules/07).
- Testes de permissão (CA14–CA16) por roteiro SQL executado no painel (dados, não estrutura), com resultados registrados no tasks.md.

## Fora do plano
Site (páginas, login, proxy) — são specs futuras. Nenhum pacote novo.
