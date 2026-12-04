# Plan 006 — Cardápio do banco e reserva gravada

## O que fazer

1. **Criar `lib/supabase/cliente.js`** — conexão do navegador com o Supabase, usando apenas `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (rules/08).
2. **Criar `lib/supabase/servidor.js`** — conexão do servidor com o Supabase (para ações que precisam de sessão, se houver).
3. **Criar `.env.example`** — lista os nomes das variáveis de ambiente sem valores (rules/08).
4. **Modificar `app/componentes/cardapio.js`** — ler pratos do Supabase em vez de `dados-cardapio.js` hardcoded; manter filtro por pílulas e cartão "Acabou hoje" conforme o banco.
5. **Modificar `app/componentes/form-reserva.js`** — gravar reserva na tabela `reservas` quando válido; adicionar aviso "Seu telefone é guardado apenas para esta reserva."; observação passa a aceitar até 200 caracteres com contador.
6. **Manter validações da spec 003** — 1 a 5 pessoas, dia a partir de amanhã até 30 dias, não segunda, horários de 30 em 30 minutos, domingo só almoço.
7. **Testes** — verificar que o cardápio vem do banco (8 pratos, 4 categorias), reserva válida é gravada com status "pendente", regras de negócio continuam bloqueando, aviso de consentimento visível, console sem erros.

## Ordem de trabalho

spec 006 aprovada → este plan.md → tasks.md → implementação → testes → checks → histórico.
