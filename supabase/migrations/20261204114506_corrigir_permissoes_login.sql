-- Spec 008: corrige o login sem liberar usuarios ou sessoes ao visitante.
-- O servidor verifica a senha somente pela funcao, sem ler hashes diretamente.

begin;

create or replace function public.verificar_login(p_email text, p_senha text)
returns uuid
language sql
security definer
set search_path = ''
as $$
  select u.id
  from public.usuarios as u
  where u.email = p_email
    and extensions.crypt(p_senha, u.senha) = u.senha;
$$;

-- Apenas o servidor pode conferir credenciais por esta funcao.
revoke execute on function public.verificar_login(text, text)
  from public, anon, authenticated;
grant usage on schema public to service_role;
grant execute on function public.verificar_login(text, text) to service_role;

-- Criar, conferir e encerrar a sessao do painel.
grant select, insert, delete on public.sessoes to service_role;

-- Consultas do painel e alteracoes limitadas aos campos previstos.
grant select on public.categorias, public.pratos, public.reservas to service_role;
grant update (acabou) on public.pratos to service_role;
grant update (status) on public.reservas to service_role;

commit;
