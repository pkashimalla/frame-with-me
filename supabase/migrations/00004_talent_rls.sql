create table if not exists public.talent_profiles (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  display_name text not null,
  city text not null,
  roles text[] not null default '{}',
  day_rate_inr int not null check (day_rate_inr >= 0),
  radius_km int not null check (radius_km > 0),
  bio text,
  experience_years int not null default 0,
  verified boolean not null default false
);

-- Intentionally no phone_e164 on talent public view — chat first.
alter table public.talent_profiles enable row level security;

create policy talent_profiles_owner on public.talent_profiles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy talent_profiles_read_authenticated on public.talent_profiles
  for select using (auth.role() = 'authenticated');
