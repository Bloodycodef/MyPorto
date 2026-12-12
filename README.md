# Wahyu Saputra Portfolio + Supabase CMS

Next.js portfolio starter with a dark editorial portfolio frontend and a Supabase-backed CMS scaffold.

## Run locally

```bash
cp .env.local.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` for the public portfolio and `/admin` for the CMS dashboard.

## Supabase

1. Create a Supabase project.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`.
3. Run `supabase/migrations/0001_initial.sql` in Supabase SQL Editor.
4. Create an admin user under Authentication.

The migration includes tables for profiles, projects, skills, experiences, testimonials, and contact messages, plus public read and authenticated management policies. The UI is ready for wiring CRUD actions to the Supabase client.
