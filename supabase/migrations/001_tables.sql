-- Phase 0.2: Normalized Tables (pages, page_sections, mcp_api_tokens, storage_cleanup_queue)
create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid null,
  name text not null check (char_length(trim(name)) between 1 and 120),
  description text not null default '',
  theme_preset_id text not null check (theme_preset_id in ('minimal-light', 'midnight-dark', 'editorial-warm')),
  viewport_width integer not null default 1440 check (viewport_width > 0),
  composition_hash text not null,
  version integer not null default 1 check (version >= 1),
  full_page_reference_url text null,
  full_page_reference_hash text null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_pages_owner_updated on public.pages (owner_id, updated_at desc);

create table if not exists public.page_sections (
  instance_id uuid primary key default gen_random_uuid(),
  page_id uuid not null references public.pages(id) on delete cascade,
  section_type_id text not null check (section_type_id in ('hero','features','about','testimonials','pricing','faq','cta','footer')),
  variant_id text not null,
  position integer not null check (position >= 0),
  surface text not null default 'inherit' check (surface in ('inherit','light','dark','accent')),
  config jsonb not null default '{}'::jsonb check (jsonb_typeof(config) = 'object'),
  reference_url text null,
  reference_hash text null,
  constraint uq_page_sections_position unique (page_id, position) deferrable initially deferred
);
create index if not exists idx_page_sections_page on public.page_sections (page_id, position);

create table if not exists public.mcp_api_tokens (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  label text not null check (char_length(trim(label)) between 1 and 80),
  token_prefix text not null,
  token_hash text not null unique,
  last_used_at timestamptz null,
  revoked_at timestamptz null,
  created_at timestamptz not null default now()
);

create table if not exists public.storage_cleanup_queue (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  attempts integer not null default 0,
  last_error text null,
  created_at timestamptz not null default now()
);
