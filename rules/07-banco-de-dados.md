# Regra 07 — Banco de dados

## Por quê
O banco guarda dados reais de clientes. Toda mudança precisa ser registrada, revisada e reproduzível. Por isso nada é feito "na mão" no painel do Supabase.

## Migrations
- Toda mudança de estrutura (criar ou alterar tabela, coluna, tipo, função, policy ou grant) é feita por migration. Nunca peça para alterar a estrutura pelo painel.
- Para criar: npx supabase migration new nome_em_snake_case. Escreva o SQL no arquivo criado em supabase/migrations/.
- Uma migration já aplicada nunca é editada. Para corrigir, crie outra.
- Dados iniciais (seed) entram numa migration separada da estrutura.
- Antes de aplicar, explique em linguagem simples o que a migration faz e rode a prévia: npx supabase db push --dry-run --remote
- Mostre o resumo e a prévia e espere eu escrever "aprovo a migration" no chat. Só então aplique: npx supabase db push --remote --yes
- Sem essa frase, nunca aplique e nunca use --yes.
- Nunca peça a senha do banco no chat. O CLI usa o login da conta (npx supabase login).
- Senhas de usuários nunca ficam em texto: guarde só o hash, com extensions.crypt(senha, extensions.gen_salt('bf')).
- Este computador não tem Docker: nunca use supabase start, db reset, db pull nem db diff. Todo comando de banco leva --remote.
- Depois de aplicar, atualize docs/modelo-dados.md: tabelas, campos e quem pode o quê, em linguagem simples.

## Modelagem
- Tabelas no plural; tabelas e colunas em português, minúsculas, sem acento, com _ entre palavras.
- id do tipo uuid com gen_random_uuid(); data de criação em timestamptz com default now(); dinheiro em numeric(10,2).
- As regras de negócio das specs que o banco consegue garantir viram restrições: not null, check, unique, foreign key.
- Regras que dependem da data de hoje ficam no site, não em restrições do banco.
- Guarde só os dados pessoais que a spec pede (LGPD: minimização).

## Segurança (obrigatório em toda tabela do schema public)
- Ative a RLS: alter table ... enable row level security.
- Crie policies pelo menor privilégio: cada papel só faz o que a spec permite.
- Dê GRANT explícito aos papéis anon e authenticated, só no necessário. Sem GRANT o site não acessa a tabela; com GRANT demais, abre o que não devia.
- O visitante (anon) nunca lê dados pessoais.
- Nunca use a secret key para contornar uma policy.

## Testes do banco
- No tasks.md, liste o que visitante, dono e outro usuário logado conseguem fazer em cada tabela, e teste cada caso.