create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  first_name text,
  source text,
  locale text not null default 'en',
  created_at timestamptz not null default now()
);

alter table public.waitlist_signups enable row level security;

create policy "service-role-insert-waitlist-signups"
on public.waitlist_signups
for insert
to service_role
with check (true);
