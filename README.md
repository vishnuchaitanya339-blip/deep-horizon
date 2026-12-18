# DeepHorizen

E-commerce storefront for DeepHorizen — astronomy gear, art, and apparel.

## Stack

- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Supabase Auth, Postgres, RLS
- Deploy on Vercel

## Quick start

```bash
npm install
cp .env.example .env.local
# fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
npm run dev
```

Open http://localhost:3000

## Vercel

1. Import this repo
2. Add env vars:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy

## Admin access

In Supabase → Table Editor → `profiles`, set `role = 'admin'` for your user. Then open `/admin`.

## Database

Schema + seed products are already applied on the linked Supabase project.
