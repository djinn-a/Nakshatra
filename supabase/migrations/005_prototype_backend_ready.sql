-- Phase 4A: Projects table, RLS, FK, and dynamic category/theme slug checks

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_projects_owner_updated on public.projects (owner_id, updated_at desc);

alter table public.projects enable row level security;

drop policy if exists projects_owner_all on public.projects;
create policy projects_owner_all on public.projects
  for all using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'fk_pages_project') then
    alter table public.pages
      add constraint fk_pages_project
      foreign key (project_id) references public.projects(id) on delete cascade;
  end if;
end $$;

alter table public.page_sections
  drop constraint if exists page_sections_section_type_id_check;
alter table public.page_sections
  add constraint page_sections_section_type_id_slug_check
  check (section_type_id ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' and char_length(section_type_id) between 1 and 64);

alter table public.pages
  drop constraint if exists pages_theme_preset_id_check;
alter table public.pages
  add constraint pages_theme_preset_id_slug_check
  check (theme_preset_id ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' and char_length(theme_preset_id) between 1 and 64);
