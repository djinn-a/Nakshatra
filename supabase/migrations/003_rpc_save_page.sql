-- Phase 0.2: Atomic Optimistic-Lock Save RPC (pages + page_sections)
create or replace function public.save_page_with_sections(
  p_page_id uuid, p_owner_id uuid, p_expected_version integer,
  p_name text, p_description text, p_theme_preset_id text,
  p_composition_hash text, p_sections jsonb
) returns integer language plpgsql as $$
declare
  v_current_version integer;
begin
  select version into v_current_version
  from public.pages where id = p_page_id and owner_id = p_owner_id for update;

  if not found then
    raise exception 'PAGE_NOT_FOUND' using errcode = 'P0002';
  end if;
  if v_current_version <> p_expected_version then
    raise exception 'VERSION_CONFLICT' using errcode = '40001';
  end if;

  update public.pages set
    name = p_name, description = p_description, theme_preset_id = p_theme_preset_id,
    composition_hash = p_composition_hash, version = v_current_version + 1, updated_at = now()
  where id = p_page_id;

  delete from public.page_sections where page_id = p_page_id;

  insert into public.page_sections (
    instance_id, page_id, section_type_id, variant_id, position,
    surface, config, reference_url, reference_hash
  )
  select
    (s->>'instanceId')::uuid, p_page_id, s->>'sectionTypeId', s->>'variantId',
    (s->>'order')::integer, s->>'surface', coalesce(s->'config', '{}'::jsonb),
    s->>'referenceUrl', s->>'referenceHash'
  from jsonb_array_elements(p_sections) as s;

  return v_current_version + 1;
end;
$$;
