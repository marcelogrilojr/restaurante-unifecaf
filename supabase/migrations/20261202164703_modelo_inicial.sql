-- Spec 004 — modelo inicial: tabelas, restrições, RLS e grants

-- categorias: fixas nos 4 nomes do briefing (RND01)
create table public.categorias (
  id uuid primary key default gen_random_uuid(),
  nome text not null unique check (nome in ('Entradas', 'Pratos', 'Sobremesas', 'Bebidas')),
  criado_em timestamptz not null default now()
);

-- pratos: o cardápio cadastrado (RND02 a RND04)
create table public.pratos (
  id uuid primary key default gen_random_uuid(),
  categoria_id uuid not null references public.categorias (id),
  nome text not null,
  descricao text not null,
  preco numeric(10,2) not null check (preco > 0),
  foto text not null check (foto like 'imagens/cardapio/%'),
  destaque text check (destaque in ('mais pedido', 'vegetariano')),
  acabou boolean not null default false,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  unique (categoria_id, nome)
);

-- reservas: dados do cliente e o estado marcado pelo dono (RND05 a RND08)
create table public.reservas (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  telefone text not null,
  data_reserva date not null,
  horario time not null,
  pessoas smallint not null check (pessoas between 1 and 5),
  observacao text check (char_length(observacao) <= 200),
  status text not null default 'pendente'
    check (status in ('pendente', 'confirmada', 'cancelada', 'compareceu')),
  criado_em timestamptz not null default now(),
  constraint reserva_nao_segunda
    check (extract(isodow from data_reserva) <> 1),
  constraint reserva_janela
    check (
      (extract(isodow from data_reserva) between 2 and 7
        and horario >= time '11:30' and horario <= time '14:30')
      or
      (extract(isodow from data_reserva) between 2 and 6
        and horario >= time '18:30' and horario <= time '22:00')
    ),
  constraint reserva_passo_30min
    check (extract(minute from horario) in (0, 30))
);

-- admins: define quem é o dono (1:1 com auth.users)
create table public.admins (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null unique references auth.users (id),
  criado_em timestamptz not null default now()
);

-- função que diz se o usuário logado é o dono
create or replace function public.e_dono()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where usuario_id = auth.uid()
  );
$$;

-- ativa a proteção por linha em todas as tabelas (rules/07)
alter table public.categorias enable row level security;
alter table public.pratos enable row level security;
alter table public.reservas enable row level security;
alter table public.admins enable row level security;

-- o Supabase concede tudo por padrão; tira tudo para conceder só o necessário
revoke all on public.categorias from anon, authenticated;
revoke all on public.pratos from anon, authenticated;
revoke all on public.reservas from anon, authenticated;
revoke all on public.admins from anon, authenticated;

-- categorias: leitura para todos
create policy "todos leem categorias"
  on public.categorias for select using (true);
grant select on public.categorias to anon, authenticated;

-- pratos: leitura para todos; dono muda apenas a coluna acabou
create policy "todos leem pratos"
  on public.pratos for select using (true);
create policy "dono atualiza pratos"
  on public.pratos for update to authenticated
  using (public.e_dono()) with check (public.e_dono());
grant select on public.pratos to anon, authenticated;
grant update (acabou) on public.pratos to authenticated;

-- reservas: qualquer um insere; só o dono lê e muda o status
create policy "qualquer um insere reserva"
  on public.reservas for insert to anon, authenticated with check (true);
create policy "dono le reservas"
  on public.reservas for select to authenticated using (public.e_dono());
create policy "dono atualiza reservas"
  on public.reservas for update to authenticated
  using (public.e_dono()) with check (public.e_dono());
grant insert (nome, telefone, data_reserva, horario, pessoas, observacao)
  on public.reservas to anon, authenticated;
grant select, update (status) on public.reservas to authenticated;

-- admins: cada usuário logado vê só a própria linha
create policy "usuario le a propria linha de admins"
  on public.admins for select to authenticated
  using (usuario_id = auth.uid());
grant select on public.admins to authenticated;
