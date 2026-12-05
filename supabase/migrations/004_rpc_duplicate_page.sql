-- Phase 0.2: Atomic Deep-Clone Duplicate Page RPC

create or replace function public.duplicate_page(
  p_source_page_id uuid,
  p_owner_id uuid,
  p_new_name text
) returns uuid language plpgsql as $$
declare
  v_new_page_id uuid := gen_random_uuid();
begin
  insert into public.pages (
    id, owner_id, project_id, name, description,
    theme_preset_id, viewport_width, composition_hash, version
  )
  select
    v_new_page_id, owner_id, project_id, p_new_name, description,
    theme_preset_id, viewport_width, composition_hash, 1
  from public.pages
  where id = p_source_page_id and owner_id = p_owner_id;

  if not found then
    raise exception 'PAGE_NOT_FOUND' using errcode = 'P0002';
  end if;

  insert into public.page_sections (
    instance_id, page_id, section_type_id, variant_id, position, surface, config
  )
  select
    gen_random_uuid(), v_new_page_id, section_type_id, variant_id, position, surface, config
  from public.page_sections
  where page_id = p_source_page_id
  order by position asc;

  return v_new_page_id;
end;
$$;
