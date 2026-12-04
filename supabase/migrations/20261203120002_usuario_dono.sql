-- Spec 008 — usuario dono (dados)
-- Insere o usuario dono do painel com a senha como hash (never plain text, rules/08).
-- A senha cantina2026 e convertida para hash com bcrypt (extensions.gen_salt 'bf').
-- Esta migration e idempotente: nao insere se o email ja existir.

insert into public.usuarios (email, senha)
select 'dono@cantina.exemplo', extensions.crypt('cantina2026', extensions.gen_salt('bf'))
where not exists (
  select 1 from public.usuarios where email = 'dono@cantina.exemplo'
);
