-- Run in a dedicated Supabase project for Oog way's business, not another app's database.
begin;
create table if not exists public.learning_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 progress jsonb not null default '{"records":{},"days":[],"caseCount":0}'::jsonb
   check (jsonb_typeof(progress)='object' and octet_length(progress::text)<=262144),
 revision bigint not null default 1 check (revision>0),
 updated_at timestamptz not null default now()
);
alter table public.learning_progress enable row level security;
revoke all on public.learning_progress from public, anon, authenticated;
grant select, insert, update on public.learning_progress to authenticated;
create policy "own progress select" on public.learning_progress for select to authenticated
 using ((select auth.uid())=user_id);
create policy "own progress insert" on public.learning_progress for insert to authenticated
 with check ((select auth.uid())=user_id);
create policy "own progress update" on public.learning_progress for update to authenticated
 using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
commit;
