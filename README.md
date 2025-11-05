# Siraj Iron Pvt. Ltd. - Website & Admin Dashboard

A modern, production-ready website with a comprehensive admin dashboard for managing all content, built with Next.js 14, TypeScript, and Tailwind CSS.

## 🌟 Features

### Public Website
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **Hero Section**: Eye-catching hero with statistics and CTAs
- **About Section**: Company information with key highlights
- **Services**: Detailed service listings with images and descriptions
- **Sister Concerns**: Showcase related businesses
- **Gallery**: Photo and video gallery with lightbox
- **Contact Form**: Validated contact form with email notifications
- **Quote Requests**: Comprehensive quote request system
- **SEO Optimized**: Meta tags, Open Graph, JSON-LD schema
- **Performance**: Optimized images, lazy loading, SSR

### Admin Dashboard
- **User Management**: Role-based access control (Admin, Editor, Contributor)
- **Content Management**: Full CRUD for pages, services, sister concerns
- **Media Library**: Upload, crop, optimize images with auto-webp conversion
- **Gallery Management**: Create and manage photo/video galleries
- **Form Management**: View and manage contact/quote submissions
- **Settings**: Configure site settings, contact info, social links
- **Multilingual Support**: Translation management system
- **Audit Logs**: Track all changes and user activities
- **Dashboard Analytics**: Overview of site activity and statistics

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Forms**: React Hook Form + Zod validation
- **Email**: Nodemailer (SMTP)
- **Storage**: AWS S3 (or compatible)
- **Image Processing**: Sharp
- **Animations**: Framer Motion
- **Testing**: Jest + React Testing Library

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database
- SMTP server (for emails)
- AWS S3 or compatible storage (optional)

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd workspace
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Required environment variables:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/sirajiron?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-a-random-secret-key"

# AWS S3 (Optional)
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
AWS_S3_BUCKET="siraj-iron-media"

# SMTP Email
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"
SMTP_FROM="noreply@sirajiron.com.bd"
ADMIN_EMAIL="admin@sirajiron.com.bd"
```

### 4. Setup database

```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database with sample data
npm run prisma:seed
```

### 5. Run development server

```bash
npm run dev
```

Visit http://localhost:3000 to see the site.

## 👤 Default Admin Credentials

After running the seed script:

**Admin User:**
- Email: `admin@sirajiron.com.bd`
- Password: `admin123456`

**Editor User:**
- Email: `editor@sirajiron.com.bd`
- Password: `editor123456`

**⚠️ Change these credentials immediately in production!**

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

```bash
# Build and start services
docker-compose up -d

# Run migrations
docker-compose exec app npx prisma migrate deploy

# Seed database
docker-compose exec app npm run prisma:seed

# View logs
docker-compose logs -f app
```

### Manual Docker Build

```bash
# Build image
docker build -t sirajiron-website .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL="your-database-url" \
  -e NEXTAUTH_SECRET="your-secret" \
  sirajiron-website
```

## 📦 Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in CI mode
npm run test:ci

# Run tests with coverage
npm test -- --coverage
```

## 📝 Project Structure

```
workspace/
├── prisma/               # Database schema and migrations
│   ├── schema.prisma    # Prisma schema
│   └── seed.ts          # Database seed script
├── public/              # Static files
├── src/
│   ├── app/            # Next.js app directory
│   │   ├── (public)/   # Public pages
│   │   ├── admin/      # Admin pages
│   │   └── api/        # API routes
│   ├── components/     # React components
│   │   ├── ui/         # UI components
│   │   ├── admin/      # Admin components
│   │   ├── layout/     # Layout components
│   │   └── sections/   # Page sections
│   ├── lib/            # Utility functions
│   │   ├── prisma.ts   # Prisma client
│   │   ├── auth.ts     # Authentication
│   │   ├── email.ts    # Email utilities
│   │   ├── storage.ts  # File storage
│   │   └── utils.ts    # Helper functions
│   └── types/          # TypeScript types
├── messages/           # i18n translations
├── Dockerfile          # Docker configuration
├── docker-compose.yml  # Docker Compose config
└── package.json        # Dependencies
```

## 🔧 Configuration

### Email Setup

For Gmail SMTP:
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the app password in `SMTP_PASSWORD`

### AWS S3 Setup

1. Create an S3 bucket
2. Create IAM user with S3 access
3. Add credentials to environment variables
4. Configure bucket CORS:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
    "AllowedOrigins": ["*"],
    "ExposeHeaders": ["ETag"]
  }
]
```

## 🌐 Deployment Guides

### Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Netlify

```bash
npm run build
netlify deploy --prod --dir=.next
```

### Google Cloud Run

```bash
# Build and push image
gcloud builds submit --tag gcr.io/PROJECT_ID/sirajiron

# Deploy
gcloud run deploy sirajiron \
  --image gcr.io/PROJECT_ID/sirajiron \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### VPS/Traditional Hosting

1. Setup Node.js and PostgreSQL
2. Clone repository
3. Install dependencies
4. Build application
5. Use PM2 for process management:

```bash
npm install -g pm2
pm2 start npm --name "sirajiron" -- start
pm2 save
pm2 startup
```

## 📊 Database Backup & Restore

### Backup

```bash
# Using Docker
docker-compose exec postgres pg_dump -U sirajiron sirajiron > backup.sql

# Direct connection
pg_dump -h localhost -U sirajiron sirajiron > backup.sql
```

### Restore

```bash
# Using Docker
docker-compose exec -T postgres psql -U sirajiron sirajiron < backup.sql

# Direct connection
psql -h localhost -U sirajiron sirajiron < backup.sql
```

## 🔒 Security Best Practices

1. **Change default passwords** immediately
2. **Use strong NEXTAUTH_SECRET** (32+ characters)
3. **Enable HTTPS** in production
4. **Set secure CORS policies**
5. **Regular security updates**: `npm audit fix`
6. **Environment variables**: Never commit `.env` files
7. **Database backups**: Schedule regular backups
8. **Rate limiting**: Enable for forms (configured in code)

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check PostgreSQL is running
docker-compose ps postgres

# View database logs
docker-compose logs postgres

# Test connection
psql -h localhost -U sirajiron -d sirajiron
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Clear node modules
rm -rf node_modules package-lock.json
npm install

# Regenerate Prisma client
npx prisma generate
```

### Email Not Sending

1. Verify SMTP credentials
2. Check firewall/port 587 access
3. Review email logs in console
4. Test with a different SMTP provider

## 📚 Additional Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Support

For issues or questions:
- Email: support@sirajiron.com.bd
- Phone: +8801724696951

## 📄 License

Copyright © 2024 Siraj Iron Pvt. Ltd. All rights reserved.

## 🎯 Roadmap

- [ ] Client portal for quote approvals
- [ ] Invoice generation system
- [ ] Product catalog with downloadable PDFs
- [ ] Live chat integration (WhatsApp/Intercom)
- [ ] Multi-tenant support for sister concerns
- [ ] Advanced analytics dashboard
- [ ] Mobile app

---

Built with ❤️ for Siraj Iron Pvt. Ltd.
