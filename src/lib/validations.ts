import { z } from 'zod'

// Contact Form
export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
})

export type ContactFormData = z.infer<typeof contactSchema>

// Quote Request Form
export const quoteSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters'),
  company: z.string().optional(),
  productSpecs: z.string().min(10, 'Please provide product specifications'),
  quantity: z.string().optional(),
  deliveryDate: z.string().optional(),
  additionalReqs: z.string().optional(),
})

export type QuoteFormData = z.infer<typeof quoteSchema>

// Newsletter
export const newsletterSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().optional(),
})

export type NewsletterFormData = z.infer<typeof newsletterSchema>

// Login
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type LoginFormData = z.infer<typeof loginSchema>

// User
export const userSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email(),
  password: z.string().min(8).optional(),
  role: z.enum(['ADMIN', 'EDITOR', 'CONTRIBUTOR']),
})

export type UserFormData = z.infer<typeof userSchema>

// Page
export const pageSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  slug: z.string().min(1).max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens only'),
  content: z.any(),
  excerpt: z.string().optional(),
  status: z.enum(['DRAFT', 'PUBLISHED', 'SCHEDULED', 'ARCHIVED']),
  publishedAt: z.string().optional(),
  scheduledAt: z.string().optional(),
  locale: z.string().default('en'),
  metaTitle: z.string().max(60).optional(),
  metaDescription: z.string().max(160).optional(),
  canonicalUrl: z.string().url().optional().or(z.literal('')),
  ogImage: z.string().optional(),
  keywords: z.array(z.string()).optional(),
})

export type PageFormData = z.infer<typeof pageSchema>

// Service
export const serviceSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  slug: z.string().min(1).max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens only'),
  summary: z.string().min(10, 'Summary must be at least 10 characters').max(500),
  description: z.string().min(10, 'Description is required'),
  image: z.string().optional(),
  icon: z.string().optional(),
  category: z.string().optional(),
  features: z.any().optional(),
  specs: z.any().optional(),
  isPublished: z.boolean().default(true),
  order: z.number().int().min(0).default(0),
})

export type ServiceFormData = z.infer<typeof serviceSchema>

// Sister Concern
export const sisterConcernSchema = z.object({
  name: z.string().min(1, 'Name is required').max(200),
  slug: z.string().min(1).max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens only'),
  description: z.string().min(10, 'Description is required'),
  image: z.string().optional(),
  logo: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  address: z.string().optional(),
  category: z.string().optional(),
  isPublished: z.boolean().default(true),
  order: z.number().int().min(0).default(0),
})

export type SisterConcernFormData = z.infer<typeof sisterConcernSchema>

// Gallery
export const gallerySchema = z.object({
  name: z.string().min(1, 'Name is required').max(200),
  slug: z.string().min(1).max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens only'),
  description: z.string().optional(),
  category: z.string().optional(),
  isPublished: z.boolean().default(true),
  order: z.number().int().min(0).default(0),
})

export type GalleryFormData = z.infer<typeof gallerySchema>

// Settings
export const settingsSchema = z.object({
  siteName: z.string().min(1),
  siteDescription: z.string().optional(),
  siteUrl: z.string().url(),
  contactEmail: z.string().email(),
  contactPhone: z.string(),
  address: z.string(),
  socialLinks: z.object({
    facebook: z.string().url().optional().or(z.literal('')),
    twitter: z.string().url().optional().or(z.literal('')),
    linkedin: z.string().url().optional().or(z.literal('')),
    instagram: z.string().url().optional().or(z.literal('')),
    youtube: z.string().url().optional().or(z.literal('')),
  }).optional(),
  workingHours: z.string().optional(),
  googleAnalyticsId: z.string().optional(),
  mapEmbedUrl: z.string().optional(),
})

export type SettingsFormData = z.infer<typeof settingsSchema>
