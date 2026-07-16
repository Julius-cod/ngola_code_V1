-- =============================================================
-- NGOLA CODE — Schema Supabase
-- Execute este ficheiro no SQL Editor do Supabase (Project > SQL Editor)
-- =============================================================

-- Extensão necessária para gen_random_uuid()
create extension if not exists "pgcrypto";

-- -------------------------------------------------------------
-- Tabela: projects
-- -------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null,
  technologies text[] not null default '{}',
  image_url text,
  project_url text,
  github_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.projects is 'Projetos apresentados no portefólio da NGOLA CODE';

-- Atualiza updated_at automaticamente em cada UPDATE
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row
  execute function public.set_updated_at();

-- -------------------------------------------------------------
-- Tabela: contact_messages
-- -------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

comment on table public.contact_messages is 'Mensagens enviadas através do formulário de contacto';

-- -------------------------------------------------------------
-- Row Level Security
-- -------------------------------------------------------------
alter table public.projects enable row level security;
alter table public.contact_messages enable row level security;

-- PROJECTS: leitura pública (site institucional busca os projetos)
drop policy if exists "Projetos são públicos para leitura" on public.projects;
create policy "Projetos são públicos para leitura"
  on public.projects for select
  to anon, authenticated
  using (true);

-- PROJECTS: apenas utilizadores autenticados (administrador) podem gerir
drop policy if exists "Admin pode inserir projetos" on public.projects;
create policy "Admin pode inserir projetos"
  on public.projects for insert
  to authenticated
  with check (true);

drop policy if exists "Admin pode atualizar projetos" on public.projects;
create policy "Admin pode atualizar projetos"
  on public.projects for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin pode eliminar projetos" on public.projects;
create policy "Admin pode eliminar projetos"
  on public.projects for delete
  to authenticated
  using (true);

-- CONTACT_MESSAGES: qualquer visitante pode enviar uma mensagem
drop policy if exists "Qualquer pessoa pode enviar mensagem" on public.contact_messages;
create policy "Qualquer pessoa pode enviar mensagem"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

-- CONTACT_MESSAGES: apenas o administrador autenticado pode ler/gerir
drop policy if exists "Admin pode ler mensagens" on public.contact_messages;
create policy "Admin pode ler mensagens"
  on public.contact_messages for select
  to authenticated
  using (true);

drop policy if exists "Admin pode atualizar mensagens" on public.contact_messages;
create policy "Admin pode atualizar mensagens"
  on public.contact_messages for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin pode eliminar mensagens" on public.contact_messages;
create policy "Admin pode eliminar mensagens"
  on public.contact_messages for delete
  to authenticated
  using (true);

-- -------------------------------------------------------------
-- Storage: bucket para imagens dos projetos
-- -------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

-- Leitura pública das imagens
drop policy if exists "Imagens de projetos são públicas" on storage.objects;
create policy "Imagens de projetos são públicas"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'project-images');

-- Apenas administrador autenticado pode fazer upload/editar/apagar
drop policy if exists "Admin pode enviar imagens" on storage.objects;
create policy "Admin pode enviar imagens"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'project-images');

drop policy if exists "Admin pode atualizar imagens" on storage.objects;
create policy "Admin pode atualizar imagens"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'project-images');

drop policy if exists "Admin pode eliminar imagens" on storage.objects;
create policy "Admin pode eliminar imagens"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-images');

-- -------------------------------------------------------------
-- Índices úteis
-- -------------------------------------------------------------
create index if not exists idx_projects_created_at on public.projects (created_at desc);
create index if not exists idx_contact_messages_created_at on public.contact_messages (created_at desc);

-- =============================================================
-- Criar o utilizador administrador:
-- Vá a Authentication > Users > "Add user" no painel do Supabase
-- e crie manualmente o email/password do administrador.
-- Não existe registo público — apenas login.
-- =============================================================
