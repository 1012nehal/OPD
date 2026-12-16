# Aethel HMS – Clinic / Hospital Registration

Next.js 15 (App Router) + Tailwind CSS v4 + PostgreSQL.

## Run
1. `npm install`
2. `cp .env.example .env.local` and set `DATABASE_URL`
3. `createdb aethel_hms && npm run db:init`
4. `npm run dev` -> http://localhost:3000/register

## Structure
- `lib/fields.ts` – form definition + validation (shared by client and API)
- `app/api/register/route.ts` – validates, saves uploads to `./uploads`, inserts into Postgres, returns auto-generated clinic code (AHMS-1001, ...)
- `components/OrbitNav.tsx` – rotating orbit menu with progress ring and Flip card
- `components/RegisterClient.tsx` – 5-section form, live progress, submit
- `db/schema.sql` – `clinics` table and clinic code sequence
