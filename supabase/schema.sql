-- Run once in the Supabase SQL editor of the Desire Collective project. Safe to run again.
-- Only the website's server (secret key) can reach these tables: RLS is on and there are no policies.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null default '',
  preferred_service text not null,
  location text not null default '',
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  notes text not null default ''
);
create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- One row per website section. A section with no row uses the defaults in src/lib/content.js.
create table if not exists public.site_content (
  section text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.leads enable row level security;
alter table public.site_content enable row level security;
revoke all on public.leads, public.site_content from anon, authenticated;
grant select, insert, update, delete on public.leads, public.site_content to service_role;

-- Website photos: anyone can view them, only the server can upload.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site', 'site', true, 4194304, array['image/jpeg'])
on conflict (id) do nothing;
