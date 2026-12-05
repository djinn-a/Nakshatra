-- Phase 4A: Optional 1-click prototype user for no-login Supabase deployment
-- Run in Supabase SQL Editor, then set PROTOTYPE_OWNER_ID=00000000-0000-4000-8000-000000000001

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data
)
values (
  '00000000-0000-0000-0000-000000000000',
  '00000000-0000-4000-8000-000000000001',
  'authenticated',
  'authenticated',
  'prototype@nakshatra.studio',
  '',
  now(),
  now(),
  now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"name":"Nakshatra Prototype"}'::jsonb
)
on conflict (id) do nothing;
