import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123456', 10)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@sirajiron.com.bd' },
    update: {},
    create: {
      email: 'admin@sirajiron.com.bd',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log('✅ Created admin user')

  // Create editor user
  const editorPassword = await bcrypt.hash('editor123456', 10)
  
  const editorUser = await prisma.user.upsert({
    where: { email: 'editor@sirajiron.com.bd' },
    update: {},
    create: {
      email: 'editor@sirajiron.com.bd',
      name: 'Editor User',
      password: editorPassword,
      role: 'EDITOR',
    },
  })

  console.log('✅ Created editor user')

  // Create services
  const services = [
    {
      title: 'Precision Cutting',
      slug: 'precision-cutting',
      summary: 'High-precision steel cutting services for your exact specifications',
      description: 'Our precision cutting services utilize state-of-the-art CNC technology to deliver accurate cuts according to your specifications. We handle various steel types and thicknesses with exceptional precision and consistency.',
      image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0f?w=800&h=600&fit=crop',
      category: 'fabrication',
      isPublished: true,
      order: 1,
      createdById: adminUser.id,
    },
    {
      title: 'Sheet Forging',
      slug: 'sheet-forging',
      summary: 'Expert sheet metal forging with state-of-the-art equipment',
      description: 'We provide professional sheet metal forging services using advanced equipment and techniques. Our experienced team ensures superior quality and durability for all forged products.',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&h=600&fit=crop',
      category: 'fabrication',
      isPublished: true,
      order: 2,
      createdById: adminUser.id,
    },
    {
      title: 'Pipe Cores',
      slug: 'pipe-cores',
      summary: 'Quality pipe cores manufactured to industry standards',
      description: 'Our pipe cores are manufactured to meet stringent industry standards. We produce a wide range of pipe cores suitable for various industrial applications with consistent quality.',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop',
      category: 'products',
      isPublished: true,
      order: 3,
      createdById: adminUser.id,
    },
    {
      title: 'Coil Form',
      slug: 'coil-form',
      summary: 'Custom coil forming solutions for various applications',
      description: 'We offer custom coil forming solutions designed to meet your specific requirements. Our precision equipment ensures consistent quality and accuracy across all products.',
      image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&h=600&fit=crop',
      category: 'fabrication',
      isPublished: true,
      order: 4,
      createdById: adminUser.id,
    },
  ]

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: service,
    })
  }

  console.log('✅ Created services')

  // Create sister concerns
  const sisterConcerns = [
    {
      name: 'Monowara Textiles',
      slug: 'monowara-textiles',
      description: 'Premium textile manufacturing and export services with a focus on quality and sustainability. We specialize in producing high-quality textiles for both domestic and international markets.',
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea1f9eb0?w=800&h=600&fit=crop',
      website: 'https://monowaratextiles.com',
      email: 'info@monowaratextiles.com',
      phone: '+8801234567890',
      category: 'textile',
      isPublished: true,
      order: 1,
      createdById: adminUser.id,
    },
    {
      name: 'Everlucky Pvt Ltd',
      slug: 'everlucky',
      description: 'Diversified business solutions in import-export and trading of industrial goods. We provide comprehensive trading services for a wide range of industrial products.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      website: 'https://everlucky.com',
      email: 'info@everlucky.com',
      phone: '+8801234567891',
      category: 'trading',
      isPublished: true,
      order: 2,
      createdById: adminUser.id,
    },
    {
      name: 'Siraj Shipping',
      slug: 'siraj-shipping',
      description: 'Comprehensive shipping and logistics services for domestic and international freight. We ensure safe and timely delivery of your goods.',
      image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&h=600&fit=crop',
      website: 'https://sirajshipping.com',
      email: 'info@sirajshipping.com',
      phone: '+8801234567892',
      category: 'logistics',
      isPublished: true,
      order: 3,
      createdById: adminUser.id,
    },
    {
      name: 'Mahi Trading',
      slug: 'mahi-trading',
      description: 'Trading and distribution of quality construction materials and industrial supplies. Your trusted partner for construction and industrial needs.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      website: 'https://mahitrading.com',
      email: 'info@mahitrading.com',
      phone: '+8801234567893',
      category: 'construction',
      isPublished: true,
      order: 4,
      createdById: adminUser.id,
    },
  ]

  for (const concern of sisterConcerns) {
    await prisma.sisterConcern.upsert({
      where: { slug: concern.slug },
      update: {},
      create: concern,
    })
  }

  console.log('✅ Created sister concerns')

  // Create galleries
  const gallery = await prisma.gallery.upsert({
    where: { slug: 'factory-photos' },
    update: {},
    create: {
      name: 'Factory Photos',
      slug: 'factory-photos',
      description: 'Photos of our manufacturing facility and operations',
      category: 'factory',
      isPublished: true,
      order: 1,
    },
  })

  console.log('✅ Created galleries')

  // Create settings
  const settings = [
    {
      key: 'site_name',
      value: 'Siraj Iron Pvt. Ltd.',
      category: 'general',
    },
    {
      key: 'contact_email',
      value: 'sirajiron@gmail.com',
      category: 'contact',
    },
    {
      key: 'contact_phone',
      value: '+8801724696951',
      category: 'contact',
    },
    {
      key: 'address',
      value: '53/54, N.C.G Road, Postogola, Shosanghat, Dhaka-1204',
      category: 'contact',
    },
    {
      key: 'working_hours',
      value: 'Saturday - Thursday: 9:00 AM - 6:00 PM',
      category: 'contact',
    },
    {
      key: 'social_facebook',
      value: 'https://facebook.com/sirajiron',
      category: 'social',
    },
    {
      key: 'social_linkedin',
      value: 'https://linkedin.com/company/sirajiron',
      category: 'social',
    },
  ]

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    })
  }

  console.log('✅ Created settings')

  // Create a sample page
  const homePage = await prisma.page.upsert({
    where: { slug: 'home' },
    update: {},
    create: {
      title: 'Home',
      slug: 'home',
      content: {
        sections: [
          {
            type: 'hero',
            title: 'Siraj Iron Pvt. Ltd.',
            subtitle: 'Leading Provider of Premium Steel and Iron Products',
          },
        ],
      },
      status: 'PUBLISHED',
      publishedAt: new Date(),
      locale: 'en',
      metaTitle: 'Siraj Iron Pvt. Ltd. - Premium Steel & Iron Products',
      metaDescription: 'Leading provider of premium steel and iron products in Bangladesh.',
      createdById: adminUser.id,
    },
  })

  console.log('✅ Created sample page')

  console.log('🎉 Database seed completed successfully!')
  console.log('\n📝 Admin Credentials:')
  console.log('Email: admin@sirajiron.com.bd')
  console.log('Password: admin123456')
  console.log('\n📝 Editor Credentials:')
  console.log('Email: editor@sirajiron.com.bd')
  console.log('Password: editor123456')
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
