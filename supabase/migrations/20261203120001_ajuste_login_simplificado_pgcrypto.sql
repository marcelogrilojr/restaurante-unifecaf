-- Spec 008 — correção da migration de ajuste do login simplificado
-- A migration anterior falhou porque a funcao crypt() nao existe no schema public.
-- Conforme a rules/08, a extensao pgcrypto fica no schema extensions
-- (extensions.crypt, extensions.gen_salt).
-- Esta migration e idempotente (IF NOT EXISTS / CREATE OR REPLACE).

-- garante a extensao pgcrypto no schema extensions (fornece crypt() e gen_salt())
create extension if not exists pgcrypto with schema extensions;

-- usuarios: quem pode entrar no painel (todo usuario e dono; nao ha cadastro pelo site)
create table if not exists public.usuarios (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  senha text not null,
  criado_em timestamptz not null default now()
);

-- sessoes: sessao ativa do painel (codigo aleatorio, valida 8 horas)
create table if not exists public.sessoes (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  usuario_id uuid not null references public.usuarios (id),
  expira_em timestamptz not null,
  criado_em timestamptz not null default now()
);

-- funcao que confere email e senha e devolve apenas o id do usuario (ou null)
-- usa extensions.crypt / extensions.gen_salt (schema da extensao pgcrypto)
create or replace function public.verificar_login(p_email text, p_senha text)
returns uuid
language sql
as $$
  select u.id from public.usuarios u
  where u.email = p_email
    and extensions.crypt(p_senha, u.senha) = u.senha;
$$;

-- ativa a protecao por linha nas novas tabelas
alter table public.usuarios enable row level security;
alter table public.sessoes enable row level security;

-- tira permissoes padrao: o visitante (anon) nunca le dados pessoais do dono
revoke all on public.usuarios from anon, authenticated;
revoke all on public.sessoes from anon, authenticated;

-- o servidor (chave secreta / service_role) executa a funcao de verificacao
grant execute on function public.verificar_login(text, text) to service_role;
