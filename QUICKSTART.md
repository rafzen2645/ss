# Quick Start Guide

Get your Siraj Iron website up and running in minutes!

## Prerequisites

- Node.js 18 or later
- PostgreSQL database (or use Docker)
- Git

## 🚀 Option 1: Quick Start with Docker (Recommended)

This is the fastest way to get started with everything pre-configured.

### Step 1: Clone and Setup

```bash
git clone <repository-url>
cd workspace
cp .env.example .env
```

### Step 2: Generate Secret Key

```bash
# Generate a secure NextAuth secret
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Copy the output and update `NEXTAUTH_SECRET` in your `.env` file.

### Step 3: Start with Docker

```bash
docker-compose up -d
```

This will start:
- PostgreSQL database
- Next.js application on http://localhost:3000

### Step 4: Initialize Database

```bash
docker-compose exec app npx prisma migrate deploy
docker-compose exec app npm run prisma:seed
```

### Step 5: Access the Site

- **Public Site**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login
  - Email: `admin@sirajiron.com.bd`
  - Password: `admin123456`

**⚠️ Important**: Change the admin password immediately after first login!

---

## 🛠️ Option 2: Manual Setup (Development)

For development or when you want more control.

### Step 1: Install Dependencies

```bash
npm install --legacy-peer-deps
```

### Step 2: Setup PostgreSQL

If you don't have PostgreSQL installed:

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**macOS (with Homebrew):**
```bash
brew install postgresql@15
brew services start postgresql@15
```

**Windows:**
Download and install from https://www.postgresql.org/download/windows/

### Step 3: Create Database

```bash
sudo -u postgres psql
CREATE DATABASE sirajiron;
CREATE USER sirajiron WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE sirajiron TO sirajiron;
\q
```

### Step 4: Configure Environment

```bash
cp .env.example .env
nano .env
```

Update these required values:

```env
DATABASE_URL="postgresql://sirajiron:your_password@localhost:5432/sirajiron?schema=public"
NEXTAUTH_SECRET="your-generated-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

### Step 5: Run Migrations & Seed

```bash
npx prisma migrate deploy
npm run prisma:seed
```

### Step 6: Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000

---

## 📧 Email Configuration (Optional)

To enable contact forms and quote requests, configure SMTP:

### Gmail Setup

1. Enable 2-Factor Authentication
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Update `.env`:

```env
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"
SMTP_FROM="noreply@sirajiron.com.bd"
ADMIN_EMAIL="admin@sirajiron.com.bd"
```

### Other SMTP Providers

- **SendGrid**: Use `smtp.sendgrid.net` with API key
- **Mailgun**: Use `smtp.mailgun.org` with credentials
- **AWS SES**: Use `email-smtp.region.amazonaws.com`

---

## 💾 File Storage Configuration (Optional)

For production, configure AWS S3 or compatible storage:

### AWS S3 Setup

1. Create S3 bucket
2. Create IAM user with S3 permissions
3. Update `.env`:

```env
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
AWS_S3_BUCKET="siraj-iron-media"
```

### Alternative Storage

- **DigitalOcean Spaces**
- **Cloudflare R2**
- **MinIO (self-hosted)**

---

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run tests in CI mode
npm run test:ci

# Run tests with coverage
npm test -- --coverage
```

---

## 🏗️ Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

---

## 🔧 Common Issues & Solutions

### Issue: Database connection failed

**Solution**: Check your DATABASE_URL in `.env` and ensure PostgreSQL is running:

```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql

# Start PostgreSQL
sudo systemctl start postgresql
```

### Issue: Port 3000 already in use

**Solution**: Change the port in `package.json` or kill the process:

```bash
# Find process using port 3000
lsof -ti:3000

# Kill the process
kill -9 <PID>
```

### Issue: Prisma Client not generated

**Solution**: Generate Prisma Client:

```bash
npx prisma generate
```

### Issue: Module not found errors

**Solution**: Clear cache and reinstall:

```bash
rm -rf node_modules .next
npm install --legacy-peer-deps
```

---

## 📚 Next Steps

1. **Change Admin Password**: Log in and change the default password
2. **Configure Email**: Set up SMTP for forms to work
3. **Add Content**: Start adding services, gallery images, and pages
4. **Customize Settings**: Update contact information and social links
5. **Deploy**: Follow DEPLOYMENT.md to deploy to production

---

## 🎯 Key Features to Explore

### Public Site
- Homepage with hero and sections
- Services listing and details
- Gallery with lightbox
- Contact form
- Quote request form
- Newsletter subscription

### Admin Dashboard
- Dashboard overview at `/admin/dashboard`
- Manage services at `/admin/dashboard/services`
- View contact submissions at `/admin/dashboard/contacts`
- View quote requests at `/admin/dashboard/quotes`
- Configure settings at `/admin/dashboard/settings`

---

## 📖 Documentation

- **README.md**: Complete setup and deployment guide
- **DEPLOYMENT.md**: Production deployment instructions
- **FEATURES.md**: Detailed feature documentation
- **QUICKSTART.md**: This file

---

## 🆘 Getting Help

- Check documentation files
- Review error messages in console
- Check logs: `docker-compose logs app`
- Inspect database: `npm run prisma:studio`

---

## 🎉 Success!

You now have a fully functional website with admin capabilities!

**Default Admin Credentials:**
- Email: `admin@sirajiron.com.bd`
- Password: `admin123456`

**Remember to change this immediately in production!**

---

Happy building! 🚀
