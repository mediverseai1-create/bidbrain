create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  email text not null, message text not null,
  created_at timestamptz default now()
);
alter table contact_messages enable row level security; -- no policies: only the service role can write

create table if not exists profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','growth','scale','pro')),
  updated_at timestamptz default now()
);
alter table profiles enable row level security;
drop policy if exists "read own profile" on profiles;
create policy "read own profile" on profiles for select using (auth.uid() = user_id);
-- no insert/update policy: plan is changed only by the server (Stripe webhook, service role)

create table if not exists campaigns (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null,
  spend numeric not null check (spend >= 0),
  impressions bigint not null default 0 check (impressions >= 0),
  clicks bigint not null default 0 check (clicks >= 0),
  conversions bigint not null default 0 check (conversions >= 0),
  revenue numeric not null default 0 check (revenue >= 0),
  created_at timestamptz default now()
);
create index if not exists campaigns_user_idx on campaigns (user_id);
alter table campaigns enable row level security;
drop policy if exists "own campaigns" on campaigns;
create policy "own campaigns" on campaigns for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists ai_generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('insights','creative')),
  input jsonb, output jsonb,
  created_at timestamptz default now()
);
create index if not exists ai_generations_user_idx on ai_generations (user_id, created_at);
alter table ai_generations enable row level security;
drop policy if exists "read own generations" on ai_generations;
create policy "read own generations" on ai_generations for select using (auth.uid() = user_id);
-- inserts happen server-side only (service role) so usage cannot be forged

-- Table grants (row level security above still limits which rows are visible)
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on campaigns to authenticated;
grant select on profiles, ai_generations to authenticated;
grant all on profiles, campaigns, ai_generations, contact_messages to service_role;
