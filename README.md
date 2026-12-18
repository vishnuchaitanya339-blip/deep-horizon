# DeepHorizen

E-commerce storefront for DeepHorizen — astronomy gear, art, and apparel.

## Stack

- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Supabase Auth, Postgres, RLS
- Deploy on Vercel

## Environment variables

Use these on Vercel (or locally in `.env.local`):

```
NEXT_PUBLIC_SB_URL=https://dpnsbidewiorkawjocox.supabase.co
NEXT_PUBLIC_SB_ANON_KEY=<your-anon-key>
```

(`NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` also work.)

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Vercel

1. Import this repo
2. Add the two env vars above
3. Deploy

## Admin access

In Supabase → Table Editor → `profiles`, set `role = 'admin'` for your user. Then open `/admin`.
