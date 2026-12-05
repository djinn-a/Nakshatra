-- Phase 6 Security Hardening & Multi-Tenant Templates Table

-- 1. Templates table for Supabase / Serverless persistence
create table if not exists public.templates (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text not null default '',
  category text not null default 'Custom',
  theme_preset_id text not null default 'midnight-dark',
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_templates_owner_created
  on public.templates(owner_id, created_at desc);

alter table public.templates enable row level security;

drop policy if exists "templates_owner_all" on public.templates;
create policy "templates_owner_all" on public.templates
  for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

-- 2. Harden pages RLS so project_id cannot reference another tenant's project
drop policy if exists "pages_owner_all" on public.pages;
create policy "pages_owner_all" on public.pages
  for all
  using (auth.uid() = owner_id)
  with check (
    auth.uid() = owner_id
    and (
      project_id is null
      or exists (
        select 1 from public.projects pr
        where pr.id = project_id and pr.owner_id = auth.uid()
      )
    )
  );

-- 3. Lock search_path on RPC functions
alter function public.save_page_with_sections(uuid, int, text, text, text, text, jsonb)
  set search_path = public, pg_temp;

alter function public.duplicate_page(uuid, text)
  set search_path = public, pg_temp;
