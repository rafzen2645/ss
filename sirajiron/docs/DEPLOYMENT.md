## Deployment Checklist

### Vercel

1. **Project Settings**
   - Framework preset: Next.js
   - Build command: `pnpm build`
   - Install command: `pnpm install`
   - Output directory: `.next`
2. **Environment Variables**
   - Copy `.env.example` values into Vercel dashboard
   - Use Vercel Postgres / Neon / Supabase for `DATABASE_URL`
   - Configure `NEXTAUTH_URL` to the production domain
3. **Prisma Migrations**
   - Configure a Vercel deploy hook that runs `pnpm prisma migrate deploy`
   - Optional: add `pnpm db:seed` for initial content (idempotent)
4. **File Storage**
   - Provision S3 / Cloudflare R2 bucket
   - Update `AWS_*` env values
5. **Analytics & SEO**
   - Set `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID`, Search Console verification
   - Add custom domain and re-run sitemap generation

### Docker / Cloud Run

```
docker build -t sirajiron-web .
docker run -d --env-file .env.production -p 3000:3000 sirajiron-web
```

Attach managed services:

- Postgres (Cloud SQL, RDS, Aurora)
- S3-compatible storage (AWS S3, R2, DigitalOcean Spaces)
- Transactional email (SendGrid, Mailgun, SES)

### CI/CD Suggestions

- Lint + Type check + Jest + Playwright in CI
- Run `pnpm prisma migrate deploy` as part of release pipeline
- Nightly backup job using scripts in `docs/BACKUP_RESTORE.md`

### Observability

- Enable Vercel Analytics or integrate Logflare/Telemetry
- Send admin audit logs to a SIEM (Datadog, Splunk)
- Configure uptime checks for `/en` and `/admin`