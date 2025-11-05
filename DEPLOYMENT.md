# Deployment Guide

This guide covers deploying the Siraj Iron website to various platforms.

## Table of Contents

1. [Vercel Deployment](#vercel-deployment)
2. [Docker Deployment](#docker-deployment)
3. [VPS Deployment](#vps-deployment)
4. [Google Cloud Run](#google-cloud-run)
5. [AWS Deployment](#aws-deployment)

---

## Vercel Deployment

Vercel is the recommended platform for Next.js applications.

### Prerequisites

- GitHub/GitLab account
- Vercel account
- PostgreSQL database (e.g., Supabase, Neon, Railway)

### Steps

1. **Push code to Git repository**

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Create Vercel project**

- Go to https://vercel.com
- Click "Import Project"
- Select your repository
- Configure project settings

3. **Add environment variables**

Add all variables from `.env.example`:

```
DATABASE_URL=postgresql://...
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=<generate-secret>
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=...
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=...
SMTP_PASSWORD=...
ADMIN_EMAIL=...
```

4. **Deploy**

- Click "Deploy"
- Wait for build to complete

5. **Run database migrations**

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Run migrations
vercel env pull .env.local
npx prisma migrate deploy
npx prisma db seed
```

### Custom Domain

1. Go to Project Settings > Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXTAUTH_URL` environment variable

---

## Docker Deployment

### Prerequisites

- Docker and Docker Compose installed
- PostgreSQL database
- Server with Docker support

### Steps

1. **Clone repository on server**

```bash
git clone <repository-url>
cd workspace
```

2. **Create production .env file**

```bash
cp .env.example .env
nano .env
```

Update all values with production credentials.

3. **Build and start services**

```bash
docker-compose up -d
```

4. **Run migrations**

```bash
docker-compose exec app npx prisma migrate deploy
docker-compose exec app npm run prisma:seed
```

5. **Setup Nginx reverse proxy**

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

6. **Setup SSL with Let's Encrypt**

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

### Updating

```bash
git pull
docker-compose down
docker-compose up -d --build
docker-compose exec app npx prisma migrate deploy
```

---

## VPS Deployment

### Prerequisites

- Ubuntu 20.04+ VPS
- Node.js 18+
- PostgreSQL
- Nginx

### Steps

1. **Setup server**

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Nginx
sudo apt install -y nginx

# Install PM2
sudo npm install -g pm2
```

2. **Setup PostgreSQL**

```bash
sudo -u postgres psql
CREATE DATABASE sirajiron;
CREATE USER sirajiron WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE sirajiron TO sirajiron;
\q
```

3. **Clone and setup application**

```bash
cd /var/www
sudo git clone <repository-url> sirajiron
cd sirajiron
sudo chown -R $USER:$USER .

# Install dependencies
npm install

# Setup environment
cp .env.example .env
nano .env

# Run migrations
npx prisma migrate deploy
npm run prisma:seed

# Build application
npm run build
```

4. **Setup PM2**

```bash
pm2 start npm --name "sirajiron" -- start
pm2 save
pm2 startup
```

5. **Configure Nginx**

```bash
sudo nano /etc/nginx/sites-available/sirajiron
```

Add configuration:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    client_max_body_size 100M;
}
```

Enable site:

```bash
sudo ln -s /etc/nginx/sites-available/sirajiron /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

6. **Setup SSL**

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Monitoring

```bash
# View application logs
pm2 logs sirajiron

# Monitor resources
pm2 monit

# Restart application
pm2 restart sirajiron
```

---

## Google Cloud Run

### Prerequisites

- Google Cloud account
- gcloud CLI installed
- Cloud SQL PostgreSQL instance

### Steps

1. **Setup Cloud SQL**

```bash
gcloud sql instances create sirajiron-db \
  --database-version=POSTGRES_15 \
  --tier=db-f1-micro \
  --region=us-central1
```

2. **Create database**

```bash
gcloud sql databases create sirajiron --instance=sirajiron-db
gcloud sql users create sirajiron \
  --instance=sirajiron-db \
  --password=YOUR_PASSWORD
```

3. **Build and push image**

```bash
# Build image
gcloud builds submit --tag gcr.io/PROJECT_ID/sirajiron

# Or build locally
docker build -t gcr.io/PROJECT_ID/sirajiron .
docker push gcr.io/PROJECT_ID/sirajiron
```

4. **Deploy to Cloud Run**

```bash
gcloud run deploy sirajiron \
  --image gcr.io/PROJECT_ID/sirajiron \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --add-cloudsql-instances PROJECT_ID:us-central1:sirajiron-db \
  --set-env-vars "DATABASE_URL=postgresql://..." \
  --set-env-vars "NEXTAUTH_SECRET=..." \
  --set-env-vars "NEXTAUTH_URL=https://your-app.run.app" \
  --memory 512Mi \
  --max-instances 10
```

5. **Run migrations**

```bash
# From local machine with Cloud SQL Proxy
cloud_sql_proxy -instances=PROJECT_ID:us-central1:sirajiron-db=tcp:5432 &
npx prisma migrate deploy
npx prisma db seed
```

---

## AWS Deployment

### Using Elastic Beanstalk

1. **Install EB CLI**

```bash
pip install awsebcli
```

2. **Initialize EB application**

```bash
eb init -p node.js sirajiron --region us-east-1
```

3. **Create environment**

```bash
eb create sirajiron-prod
```

4. **Configure environment variables**

```bash
eb setenv DATABASE_URL="..." \
  NEXTAUTH_SECRET="..." \
  NEXTAUTH_URL="http://your-app.elasticbeanstalk.com"
```

5. **Deploy**

```bash
eb deploy
```

### Using ECS (Fargate)

See AWS ECS documentation for containerized deployment.

---

## Post-Deployment Checklist

- [ ] Change default admin password
- [ ] Configure custom domain
- [ ] Setup SSL certificate
- [ ] Configure email (SMTP)
- [ ] Setup S3 for media storage
- [ ] Configure monitoring/logging
- [ ] Setup automated backups
- [ ] Test contact form
- [ ] Test quote request form
- [ ] Verify admin dashboard access
- [ ] Configure Google Analytics
- [ ] Submit sitemap to Google Search Console
- [ ] Setup CDN (Cloudflare)
- [ ] Configure rate limiting
- [ ] Test mobile responsiveness
- [ ] Run security audit

---

## Troubleshooting

### Database Connection Issues

```bash
# Test database connection
npx prisma db push --skip-generate
```

### Build Failures

```bash
# Clear caches
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variable Issues

Make sure all required variables are set:
- DATABASE_URL
- NEXTAUTH_SECRET
- NEXTAUTH_URL

### SSL Certificate Issues

```bash
# Renew SSL certificate
sudo certbot renew
```

---

## Support

For deployment assistance:
- Email: support@sirajiron.com.bd
- Documentation: See README.md
