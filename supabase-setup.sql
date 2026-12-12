-- MathYatra: run this once in your Supabase project (SQL Editor > New query > Run)
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
-- each signed-in student can read and write only their own row
create policy "students manage their own progress" on public.progress
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
