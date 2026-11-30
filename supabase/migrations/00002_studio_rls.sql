create table if not exists public.studio_profiles (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  name text not null,
  city text not null,
  logo_path text,
  about text,
  typical_events text[] not null default '{}'
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  studio_user_id uuid not null references public.profiles (id),
  name text not null,
  event_types text[] not null default '{}',
  venue_area text not null,
  role_needed text not null,
  rate_offered_inr int not null check (rate_offered_inr >= 0),
  notes text,
  offer_mode text not null default 'ranked' check (offer_mode in ('ranked', 'instant')),
  accept_window_sec int not null default 3600,
  status text not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.studio_profiles enable row level security;
alter table public.jobs enable row level security;

create policy studio_profiles_owner on public.studio_profiles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy jobs_owner on public.jobs
  for all using (auth.uid() = studio_user_id) with check (auth.uid() = studio_user_id);
