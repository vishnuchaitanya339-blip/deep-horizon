# DeepHorizen

E-commerce storefront for DeepHorizen — astronomy gear, art, and apparel.

## Stack

- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Supabase Auth, Postgres, RLS
- Deploy on Vercel (no env vars required)

## Deploy

1. Import this repo on Vercel: https://vercel.com/new
2. Deploy — **no environment variables needed**
3. Open the live URL

Public Supabase URL + anon key are set in `src/lib/supabase/config.ts` (anon key is designed to be public; RLS protects data).

## Admin access

1. Sign up on the live site
2. Supabase → Table Editor → `profiles` → set your `role` to `admin`
3. Open `/admin`
