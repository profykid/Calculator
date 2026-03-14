# Prüfer (Next.js 14 SaaS)

B2B SaaS platform for mandatory equipment inspections (TÜV, DGUV, UVV) with strict multi-tenancy.

## Tech Stack
- Next.js 14 (App Router), TypeScript
- Tailwind CSS + shadcn-style primitives
- Prisma + PostgreSQL
- NextAuth credentials + JWT
- TanStack Table + TanStack Query
- Resend email reminders
- AWS S3 photo storage
- BullMQ + Redis background jobs
- Stripe subscriptions
- Sentry monitoring

## Project Tree

```text
src/
  app/
    (protected)/dashboard
    (protected)/devices
    (protected)/inspections
    (protected)/settings
    api/
      auth/[...nextauth]
      dashboard
      devices
      inspections
      jobs/reminders
      upload
      webhooks/stripe
  components/
    forms/
    layout/
    tables/
    ui/
  jobs/inspection-reminder/
  lib/
    auth/
    db/
    utils/
    validators/
  modules/
    auth/
    companies/
    devices/
    inspections/
    subscriptions/
  services/
    email/
    qr/
    storage/
```

## Setup

1. Install dependencies
```bash
npm install
```

2. Configure env
```bash
cp .env.example .env
```

3. Prepare DB
```bash
npx prisma migrate dev --name init
npm run prisma:seed
```

4. Start app
```bash
npm run dev
```

Demo login: `admin@pruefer.app` / `demo1234`

## Background reminders
Run worker in separate terminal:
```bash
npm run worker
```

Trigger daily enqueue job (for cron):
```bash
curl -X POST http://localhost:3000/api/jobs/reminders -H "Authorization: Bearer $NEXTAUTH_SECRET"
```

## Deployment

### Vercel
1. Push repository to GitHub.
2. Import project in Vercel.
3. Add all variables from `.env.example`.
4. Set build command: `npm run build`.
5. Deploy.

### PostgreSQL
- Create managed PostgreSQL (Neon, Supabase, RDS).
- Set `DATABASE_URL`.
- Run migrations via CI or `vercel build` hook.

### Redis
- Provision Redis (Upstash/ElastiCache).
- Set `REDIS_URL`.
- Run `npm run worker` as separate worker process (Railway/Fly.io/Render worker).

### Amazon S3
- Create bucket for inspection photos.
- Create IAM user with `s3:PutObject`.
- Set `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_S3_BUCKET`.

### Stripe
- Create 3 prices (starter/pro/enterprise).
- Set `STRIPE_SECRET_KEY`, `STRIPE_*_PRICE_ID` vars.
- Add webhook endpoint `/api/webhooks/stripe` with `customer.subscription.created` and `.updated` events.
- Set `STRIPE_WEBHOOK_SECRET`.

### Resend
- Verify sender domain.
- Set `RESEND_API_KEY` and `EMAIL_FROM`.

### Sentry
- Create Next.js project in Sentry.
- Set `SENTRY_DSN`.

