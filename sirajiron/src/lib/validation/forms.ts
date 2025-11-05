import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().min(6).max(32).optional(),
  company: z.string().max(160).optional(),
  message: z.string().min(10).max(2000),
  consent: z.boolean().optional(),
  locale: z.string().optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const quoteFormSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().min(6).max(32),
  company: z.string().max(160),
  productSpecs: z.string().min(10).max(2000),
  quantity: z.string().min(1).max(200),
  deliveryDate: z.string().optional(),
  additionalNotes: z.string().max(2000).optional(),
  consent: z.boolean().optional(),
  locale: z.string().optional(),
});

export type QuoteFormInput = z.infer<typeof quoteFormSchema>;
