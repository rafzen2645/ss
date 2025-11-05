## Backup & Restore Playbook

### Database (PostgreSQL)

Backup using `pg_dump`:

```bash
pg_dump \
  --dbname=$DATABASE_URL \
  --format=custom \
  --file=backups/sirajiron-$(date +%Y%m%d-%H%M).dump
```

Restore into a new database:

```bash
createdb sirajiron_restore
pg_restore --dbname=sirajiron_restore backups/sirajiron-*.dump
```

Automate with cron or managed backups from your cloud provider.

### Media (S3 / MinIO)

```
mc alias set sirajiron $AWS_S3_ENDPOINT $AWS_ACCESS_KEY_ID $AWS_SECRET_ACCESS_KEY
mc mirror sirajiron/sirajiron-media ./backups/media
```

Restore by mirroring the folder back to the bucket. Enable versioning + lifecycle if supported.

### Configuration Snapshots

- Save `.env.production` in a secure vault (1Password, Vault, Doppler)
- Export Vercel project settings (vercel project inspect)
- Backup `prisma/schema.prisma`, `prisma/migrations`, and `prisma/seed.ts`

### Disaster Recovery Runbook

1. Provision new Postgres instance and restore latest dump.
2. Restore media bucket or point to replica bucket.
3. Deploy Docker image or Vercel build referencing restored services.
4. Rotate secrets (`NEXTAUTH_SECRET`, SMTP credentials) if compromise suspected.

Document the recovery time objective (RTO) and recovery point objective (RPO) with stakeholders.
