create table if not exists public.availability_days (
  id uuid primary key default gen_random_uuid(),
  talent_user_id uuid not null references public.profiles (id) on delete cascade,
  day date not null,
  status text not null check (status in ('open', 'busy', 'blocked')),
  source text not null default 'manual' check (source in ('manual', 'booking')),
  unique (talent_user_id, day)
);

create index if not exists availability_days_day_status_idx
  on public.availability_days (day, status);

alter table public.availability_days enable row level security;

create policy availability_owner on public.availability_days
  for all using (auth.uid() = talent_user_id) with check (auth.uid() = talent_user_id);
