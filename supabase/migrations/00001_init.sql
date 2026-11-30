-- Frame With Me — initial schema placeholder
-- Apply with Supabase CLI. Enable RLS on every user table.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  phone_e164 text unique,
  primary_mode text check (primary_mode in ('studio', 'talent', 'both')),
  locale text not null default 'en' check (locale in ('en', 'te', 'hi')),
  suspended_at timestamptz,
  suspended_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
