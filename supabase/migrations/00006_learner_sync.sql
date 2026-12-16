-- Orizon redesign: cloud sync for the learner profile, and the error-report queue.
-- NOT YET APPLIED to the live project. Review, then apply with the Supabase CLI or dashboard.
begin;

-- One row per learner: answers, flashcards, reading, streak days and exam date (JSON).
-- Rounds patient cards are deliberately NOT stored here; they stay on the device.
create table if not exists public.learner_state (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  state       jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

alter table public.learner_state enable row level security;

create policy "Learners read own state"
  on public.learner_state for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Learners insert own state"
  on public.learner_state for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Learners update own state"
  on public.learner_state for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

revoke all on table public.learner_state from anon;
grant select, insert, update on table public.learner_state to authenticated;

-- "Report an error" queue for articles, questions and AI answers.
create table if not exists public.error_reports (
  id          uuid primary key default gen_random_uuid(),
  target      text not null check (char_length(target) <= 200),
  message     text not null check (char_length(message) between 5 and 2000),
  user_id     uuid references auth.users(id) on delete set null default auth.uid(),
  status      text not null default 'open' check (status in ('open', 'fixed', 'rejected')),
  created_at  timestamptz not null default now()
);

alter table public.error_reports enable row level security;

create policy "Signed-in users can file reports"
  on public.error_reports for insert
  to authenticated
  with check (user_id is null or (select auth.uid()) = user_id);

revoke all on table public.error_reports from anon;
grant insert on table public.error_reports to authenticated;

commit;
