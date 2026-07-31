# Supabase setup

SQL for the ClipCause backend. Apply migrations in order.

## Migrations

- `migrations/0001_user_progress.sql` — `user_progress` table (per-user learning
  state: `clip_id`, `progress_pct`, `completed`), recency index, `updated_at`
  trigger, and Row-Level Security so each user reads/writes only their own rows.
  Non-financial only — no money is stored per user (see project CLAUDE.md).

## Applying it

**Option A — Dashboard (quickest for the pilot):** open your project → SQL Editor →
paste the contents of the migration → Run.

**Option B — Supabase CLI:**

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

## Auth provider

Google Sign-In must be enabled for the in-app auth flow to work:

1. Authentication → Providers → **Google** → enable, add the OAuth client ID/secret.
2. Authentication → URL Configuration → add redirect URLs:
   - `clipcause://` (native deep link — scheme is set in `app.json`)
   - your web origin (e.g. `http://localhost:8081` in dev, plus the deployed URL)

Then copy `.env.example` → `.env` and fill `EXPO_PUBLIC_SUPABASE_URL` and
`EXPO_PUBLIC_SUPABASE_ANON_KEY` (Project Settings → API). Restart the dev server.
