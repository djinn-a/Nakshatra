-- Phase 0.2: Row-Level Security Policies (Owner-Scoped)

alter table public.pages enable row level security;
alter table public.page_sections enable row level security;
alter table public.mcp_api_tokens enable row level security;
alter table public.storage_cleanup_queue enable row level security;

create policy pages_owner_all on public.pages
  for all using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy page_sections_owner_all on public.page_sections
  for all using (
    exists (
      select 1 from public.pages p
      where p.id = page_sections.page_id and p.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.pages p
      where p.id = page_sections.page_id and p.owner_id = auth.uid()
    )
  );

create policy mcp_tokens_owner_all on public.mcp_api_tokens
  for all using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

-- storage_cleanup_queue has RLS enabled with no client policies (service_role only).
