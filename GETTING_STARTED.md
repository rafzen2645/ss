# Getting Started with Your Siraj Iron Website

Welcome! This guide will help you understand and start using your new website.

## 🎉 What You Have

You now have a **complete, production-ready website** with:

✅ Modern, responsive public website
✅ Full-featured admin dashboard
✅ Contact and quote request forms
✅ Image gallery with lightbox
✅ Content management system
✅ User authentication
✅ Database with sample data
✅ Email integration
✅ File storage support
✅ Docker deployment
✅ Comprehensive documentation

## 🚀 Three Ways to Start

### Option 1: Quick Demo (Docker) - 5 minutes

Perfect for seeing everything work immediately.

```bash
# 1. Copy environment file
cp .env.example .env

# 2. Generate secret
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
# Copy output to NEXTAUTH_SECRET in .env

# 3. Start everything
docker-compose up -d

# 4. Setup database
docker-compose exec app npx prisma migrate deploy
docker-compose exec app npm run prisma:seed

# 5. Open http://localhost:3000
```

**Done!** Login at `/admin/login` with:
- Email: `admin@sirajiron.com.bd`
- Password: `admin123456`

### Option 2: Development Setup - 15 minutes

Best for development and customization.

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Setup PostgreSQL database
# (See QUICKSTART.md for detailed database setup)

# 3. Configure .env file
cp .env.example .env
# Edit .env with your database credentials

# 4. Setup database
npx prisma migrate deploy
npm run prisma:seed

# 5. Start dev server
npm run dev
```

### Option 3: Production Deployment - 30 minutes

Ready to deploy to production.

See **DEPLOYMENT.md** for detailed guides on:
- Vercel (recommended for Next.js)
- Docker deployment
- VPS deployment
- Cloud providers (AWS, Google Cloud, etc.)

## 📚 Documentation Guide

We've created comprehensive documentation for you:

| Document | Purpose | When to Read |
|----------|---------|--------------|
| **QUICKSTART.md** | Fast setup guide | Start here! |
| **README.md** | Complete reference | After quick start |
| **DEPLOYMENT.md** | Production deployment | When deploying |
| **FEATURES.md** | Feature details | To understand capabilities |
| **PROJECT_SUMMARY.md** | Technical overview | For developers |
| **GETTING_STARTED.md** | This file | Right now! |

## 🎯 Your First Tasks

### 1. Initial Setup (5 minutes)

- [ ] Start the application
- [ ] Access admin dashboard
- [ ] Change admin password
- [ ] Update contact information in Settings

### 2. Content Setup (30 minutes)

- [ ] Add real service images
- [ ] Update service descriptions
- [ ] Add gallery photos
- [ ] Update sister concern information
- [ ] Configure social media links

### 3. Email Configuration (10 minutes)

- [ ] Set up SMTP (see QUICKSTART.md)
- [ ] Test contact form
- [ ] Test quote request form
- [ ] Verify email delivery

### 4. Production Prep (15 minutes)

- [ ] Change all default passwords
- [ ] Configure file storage (S3)
- [ ] Set up domain name
- [ ] Configure SSL certificate
- [ ] Test on mobile devices

## 🗺️ Site Map

### Public Pages
```
/ (Homepage)
├── /about
├── /services
│   └── /services/[service-slug]
├── /sister-concerns
│   └── /sister-concerns/[concern-slug]
├── /gallery
├── /contact
└── /quote
```

### Admin Pages
```
/admin/login
└── /admin/dashboard
    ├── /admin/dashboard/pages
    ├── /admin/dashboard/services
    ├── /admin/dashboard/sister-concerns
    ├── /admin/dashboard/media
    ├── /admin/dashboard/galleries
    ├── /admin/dashboard/contacts
    ├── /admin/dashboard/quotes
    ├── /admin/dashboard/translations
    ├── /admin/dashboard/users
    └── /admin/dashboard/settings
```

## 🎨 Customization Guide

### Change Colors

Edit `/workspace/tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Change these values
    600: '#f97316',  // Main color
    700: '#ea580c',  // Hover color
  },
}
```

### Change Logo

Replace logo in:
1. `/workspace/src/components/layout/Header.tsx`
2. `/workspace/src/components/admin/AdminSidebar.tsx`

### Add New Page

```bash
# Create file
touch src/app/(public)/your-page/page.tsx

# Add to navigation
# Edit: src/components/layout/Header.tsx
```

### Modify Email Templates

Edit templates in:
`/workspace/src/lib/email.ts`

## 🔧 Common Tasks

### Add New User

```bash
# Via Prisma Studio (GUI)
npx prisma studio
# Navigate to Users table and add

# Or via admin dashboard
# Login → Users → Create New User
```

### Backup Database

```bash
# Docker
docker-compose exec postgres pg_dump -U sirajiron sirajiron > backup.sql

# Direct
pg_dump -h localhost -U sirajiron sirajiron > backup.sql
```

### View Logs

```bash
# Docker
docker-compose logs -f app

# PM2 (VPS)
pm2 logs sirajiron
```

### Update Content

1. Login to admin dashboard
2. Navigate to relevant section
3. Click Edit
4. Make changes
5. Click Save

## 🐛 Troubleshooting

### Can't login to admin?

1. Verify database is running
2. Check if seed script ran successfully
3. Try resetting password in database

### Emails not sending?

1. Check SMTP credentials in `.env`
2. Verify SMTP port is not blocked
3. Test with a different SMTP provider
4. Check application logs

### Images not uploading?

1. Verify S3 credentials (if using S3)
2. Check file permissions
3. Review upload size limits
4. Check browser console for errors

### Database connection failed?

1. Verify PostgreSQL is running
2. Check DATABASE_URL in `.env`
3. Test connection: `psql <DATABASE_URL>`
4. Check firewall settings

## 📱 Testing Checklist

### Desktop
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Forms submit successfully
- [ ] Images load and display
- [ ] Admin login works
- [ ] Admin dashboard accessible

### Mobile
- [ ] Responsive layout
- [ ] Touch-friendly buttons
- [ ] Forms easy to fill
- [ ] Navigation menu works
- [ ] Images optimized

### Browsers
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## 🎓 Learn More

### Next.js Basics
- **Pages**: Files in `app/` directory
- **Components**: Reusable UI in `components/`
- **API Routes**: Backend logic in `app/api/`
- **Styling**: Tailwind CSS classes

### Database Operations
- **View Data**: `npx prisma studio`
- **Migrations**: `npx prisma migrate dev`
- **Reset**: `npx prisma migrate reset`
- **Generate**: `npx prisma generate`

### Deployment
- **Build**: `npm run build`
- **Start**: `npm start`
- **Test**: `npm test`
- **Lint**: `npm run lint`

## 🆘 Getting Help

### Documentation
1. Check relevant .md files
2. Review code comments
3. Check error messages
4. Search for similar issues

### Support Channels
- Email: support@sirajiron.com.bd
- Phone: +8801724696951

### Useful Commands

```bash
# View all npm scripts
npm run

# Database GUI
npx prisma studio

# Check Next.js info
npx next info

# Verify build
npm run build

# Run tests
npm test
```

## 🎯 Success Metrics

Track these to measure success:

1. **Site Performance**
   - Page load time < 2 seconds
   - Lighthouse score > 90
   - Mobile-friendly

2. **User Engagement**
   - Contact form submissions
   - Quote requests
   - Newsletter signups
   - Page views

3. **Admin Efficiency**
   - Content update frequency
   - Response time to requests
   - User adoption

## 🚦 Launch Checklist

Before going live:

### Technical
- [ ] All tests passing
- [ ] Build succeeds
- [ ] Database migrated
- [ ] Environment variables set
- [ ] SSL configured
- [ ] Backups scheduled

### Content
- [ ] All services added
- [ ] Gallery populated
- [ ] Contact info correct
- [ ] Social links updated
- [ ] About page complete

### Security
- [ ] Default passwords changed
- [ ] Admin access restricted
- [ ] HTTPS enabled
- [ ] Firewall configured
- [ ] Monitoring set up

### SEO
- [ ] Meta tags configured
- [ ] Sitemap submitted
- [ ] Google Analytics active
- [ ] Search Console verified
- [ ] Social media cards tested

## 🎊 You're Ready!

You now have everything you need to:
1. ✅ Run the website locally
2. ✅ Manage content through admin
3. ✅ Deploy to production
4. ✅ Customize as needed
5. ✅ Get help when stuck

**Next Step**: Follow QUICKSTART.md to start your application!

---

## 📞 Quick Reference

**Admin Login**: http://localhost:3000/admin/login
**Default Email**: admin@sirajiron.com.bd
**Default Password**: admin123456 (CHANGE THIS!)

**Commands**:
```bash
npm run dev          # Start development
npm run build        # Build for production
npm start           # Run production build
npm test            # Run tests
npx prisma studio   # Database GUI
docker-compose up   # Start with Docker
```

**Documentation**:
- QUICKSTART.md - Fast setup
- README.md - Complete guide
- DEPLOYMENT.md - Production deployment
- FEATURES.md - Feature details

---

**Welcome to your new website! 🚀**

Built with ❤️ for Siraj Iron Pvt. Ltd.
