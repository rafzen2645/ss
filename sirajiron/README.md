# Siraj Iron Pvt. Ltd. — Headless Next.js Platform

A modern, multi-lingual marketing site and internal admin console inspired by sirajiron.com.bd. Content, media, translations, and forms are fully managed via an in-repo CMS experience backed by PostgreSQL + Prisma. The public site uses SSR with Next.js App Router, TypeScript, Tailwind CSS, and a modular design system optimised for manufacturing brands.

## Highlights

- **Public site**: hero, services, sister concerns, gallery (lightbox), request-a-quote, contact, multilingual toggle (English/Bangla), SEO metadata, JSON-LD, sitemap.
- **Admin console**: authentication (credentials + Google SSO ready), dashboard widgets, scaffolding for WYSIWYG builder, media librarian, translation workspace, forms inbox, role-based governance.
- **Content model**: Prisma schema covering pages, sections, media, services, sister concerns, translations, form submissions, audit logs, scheduled publishing, backups.
- **Operations**: Dockerfile, docker-compose (Postgres + MinIO), Playwright smoke test, Jest unit test, linting, formatting, rate-limited form APIs with email notifications.

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router, SSR, React 19)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Prisma ORM](https://prisma.io/) + PostgreSQL
- [NextAuth.js](https://next-auth.js.org/) with Prisma adapter
- [React Query](https://tanstack.com/query/latest)
- [framer-motion](https://www.framer.com/motion/) & `yet-another-react-lightbox`
- Testing: Jest + Testing Library, Playwright

## Quick Start

```bash
pnpm install
pnpm prisma generate
pnpm prisma migrate dev --name init
pnpm db:seed
pnpm dev
```

- App: http://localhost:3000/en
- Admin: http://localhost:3000/admin

### Demo Admin Credentials (seeded)

| Role   | Email                    | Password   |
| ------ | ------------------------ | ---------- |
| Admin  | `admin@sirajiron.com.bd` | `Admin@123`|
| Editor | `editor@sirajiron.com.bd`| `Editor@123`|

> Update the passwords immediately in production and configure OAuth secrets for Google SSO.

## Environment Configuration

Copy `.env.example` to `.env.local` and fill values:

```bash
cp .env.example .env.local
```

Key variables:

- `DATABASE_URL`, `DIRECT_DATABASE_URL`, `SHADOW_DATABASE_URL`
- `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`
- `SMTP_*` for transactional emails (Mailtrap works out-of-the-box)
- `AWS_*` for S3-compatible storage (set to MinIO when using docker-compose)
- `NEXT_PUBLIC_*` for site URL, analytics, recaptcha, whatsapp, etc.

### Local Services (optional)

```bash
docker-compose up -d

# update .env.local
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/sirajiron
AWS_S3_ENDPOINT=http://localhost:9000
AWS_ACCESS_KEY_ID=minioadmin
AWS_SECRET_ACCESS_KEY=minioadmin
```

## Scripts

- `pnpm dev` — start Next.js (Turbopack optional via `pnpm dev:turbo`)
- `pnpm build` / `pnpm start`
- `pnpm lint` — Next lint + Testing Library rules
- `pnpm test` — Jest unit tests
- `pnpm test:e2e` — Playwright smoke suite (`pnpm exec playwright install` first)
- `pnpm db:seed` — seed language, users, content, galleries, forms
- `pnpm sitemap` — regenerate `sitemap.xml`, `robots.txt`

## Project Structure

```
src/
  app/
    [locale]/(site)/...      Public website (SSR components)
    (admin)/admin/...        Admin console (auth + dashboard)
    api/                     REST endpoints (forms, auth)
  components/                Reusable UI (site & admin)
  lib/                       Utilities (env, auth options, validation)
  server/                    Prisma, services, rate limiting
  i18n/                      Locale settings & message fallbacks
prisma/                      Data models + seed script
tests/e2e                    Playwright tests
```

## Deployment

### Vercel

1. Create project, link repository.
2. Add environment variables from `.env.example`.
3. Set `DATABASE_URL` to managed Postgres (Neon, Supabase, RDS, etc.).
4. Add `pnpm prisma migrate deploy && pnpm db:seed` as a post-deploy step (or trigger via CI).
5. Configure domains and analytics IDs.

### Docker / Cloud Run

```bash
docker build -t sirajiron-web .
docker run -p 3000:3000 --env-file .env.production sirajiron-web
```

Provide Postgres, object storage, and SMTP externally.

## Admin Roadmap (scaffolded)

- Page builder (drag & drop sections, versioning, scheduling)
- Media pipeline (bulk upload, WebP conversion, tagging)
- Forms manager (status workflow, CSV export, assignment)
- Translation workspace (side-by-side editor, machine suggestions)
- Settings module (branding, analytics, contact info, SMTP/CDN/Maps keys)

The UI placeholders are present under `/admin/*` — expand them by wiring Prisma services and client components.

## Backups & Maintenance

- Schedule Prisma backups via DB provider (e.g., `pg_dump`).
- Store media in S3 (MinIO locally). Configure lifecycle policies for cleanup.
- Use `pnpm db:studio` for auditing content.
- Rate limiting and simple logging included for form endpoints; integrate with a SIEM for production.

## Testing Strategy

- **Unit**: React component rendering (Jest + RTL)
- **Integration**: API handlers tested via supertest (add as needed)
- **E2E**: Playwright covering translation toggle, forms, admin login (extend as features mature)

Run all quality checks:

```bash
pnpm lint
pnpm test
pnpm test:e2e
```

## Seed Data

`prisma/seed.ts` creates:

- Languages: English (default), Bangla
- Roles/permissions: Admin, Editor, Contributor
- Users with hashed passwords
- Homepage JSON sections, services, sister concerns, galleries, settings
- Sample contact & quote submissions for dashboard widgets

Regenerate seeds safely via `pnpm db:seed` after migrations.

## Additional Docs

- `docs/DEPLOYMENT.md` — environment matrix, CI suggestions
- `docs/BACKUP_RESTORE.md` — pg_dump/minio commands
- `docs/CONTENT_MODEL.md` — Prisma ERD and JSON section schema (update as builder matures)

## License

Copyright © 2025 Siraj Iron Pvt. Ltd. Demo implementation
