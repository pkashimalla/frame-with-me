create table if not exists public.admin_actions (
  id uuid primary key default gen_random_uuid(),
  admin_user_id uuid not null,
  action text not null,
  target_type text not null,
  target_id uuid not null,
  reason text not null,
  meta jsonb,
  created_at timestamptz not null default now()
);

alter table public.admin_actions enable row level security;
-- Writes via service role only; no public policies.
