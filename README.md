# Race to World First – Manaforge Omega

Production-ready Next.js 14 + TypeScript app tracking guild progress with WCL + Raider.IO, using Prisma Postgres, Redis + BullMQ, and NextAuth.

## Quick start (Windows PowerShell)

1. Copy envs

```powershell
Copy-Item .env.example .env
```

2. Install dependencies

```powershell
npm install
```

3. Generate Prisma client and migrate

```powershell
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
```

4. Run the app

```powershell
npm run dev
```

Open http://localhost:3000

## Deployment
- Vercel for frontend
- Postgres: Neon/Supabase/Railway
- Redis: Upstash/Redis Cloud

## Notes
- Fill OAuth keys in .env
- Set `RWF_ACTIVE_RAID_WCL_ZONE_ID` to the official WCL zone id
- Admin panel and live polling worker are scaffolded; finish integrations next
