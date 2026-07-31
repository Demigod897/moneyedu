-- ClipCause — per-user learning progress.
--
-- Stores ONLY non-financial learning state per user (see CLAUDE.md → Legal Constraints):
-- which clip, how far through it, and whether it was completed. No money, no donation
-- amounts, and nothing individual about impact is ever stored per user.
--
-- Mirrors the shape read/written by src/lib/progress.ts (clip_id, progress_pct, completed).

create table if not exists public.user_progress (
  user_id      uuid        not null references auth.users (id) on delete cascade,
  clip_id      text        not null,
  progress_pct integer     not null default 0 check (progress_pct between 0 and 100),
  completed    boolean     not null default false,
  updated_at   timestamptz not null default now(),
  primary key (user_id, clip_id)
);

-- Recency index for ordering "Continue Learning" (most recently watched first).
create index if not exists user_progress_user_updated_idx
  on public.user_progress (user_id, updated_at desc);

-- Keep updated_at fresh whenever a row is updated (e.g. an upsert that hits a conflict).
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists user_progress_set_updated_at on public.user_progress;
create trigger user_progress_set_updated_at
  before update on public.user_progress
  for each row execute function public.set_updated_at();

-- Row-Level Security: every user can read/write ONLY their own rows. No public access,
-- no write path for other users' data (CLAUDE.md → Security).
alter table public.user_progress enable row level security;

drop policy if exists "Users read own progress" on public.user_progress;
create policy "Users read own progress"
  on public.user_progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own progress" on public.user_progress;
create policy "Users insert own progress"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own progress" on public.user_progress;
create policy "Users update own progress"
  on public.user_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own progress" on public.user_progress;
create policy "Users delete own progress"
  on public.user_progress for delete
  using (auth.uid() = user_id);
