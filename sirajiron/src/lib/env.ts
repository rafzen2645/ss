import { z } from "zod";

const serverSchema = z.object({
  DATABASE_URL: z.string().url(),
  DIRECT_DATABASE_URL: z.string().url().optional(),
  SHADOW_DATABASE_URL: z.string().url().optional(),
  NEXTAUTH_SECRET: z.string().min(32),
  NEXTAUTH_URL: z.string().url(),
  AUTH_GOOGLE_ID: z.string().optional(),
  AUTH_GOOGLE_SECRET: z.string().optional(),
  AUTH_SSO_DOMAIN: z.string().optional(),
  ENCRYPTION_SECRET: z.string().min(32),
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  AWS_S3_REGION: z.string().optional(),
  AWS_S3_BUCKET: z.string().optional(),
  AWS_S3_ENDPOINT: z.string().optional(),
  AWS_S3_PUBLIC_URL: z.string().optional(),
  SMTP_HOST: z.string(),
  SMTP_PORT: z.coerce.number().default(587),
  SMTP_USERNAME: z.string().optional(),
  SMTP_PASSWORD: z.string().optional(),
  SMTP_SECURE: z.coerce.boolean().default(false),
  NOTIFICATION_FROM_EMAIL: z.string().email(),
  NOTIFICATION_ADMIN_EMAIL: z.string().email(),
  GOOGLE_ANALYTICS_ID: z.string().optional(),
  GOOGLE_SEARCH_CONSOLE_VERIFICATION: z.string().optional(),
  RECAPTCHA_SECRET_KEY: z.string().optional(),
  RATE_LIMIT_WINDOW_MINUTES: z.coerce.number().default(10),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().default(20),
  SENDGRID_API_KEY: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  GOOGLE_MAPS_API_KEY: z.string().optional(),
  ENABLE_WHATSAPP_WIDGET: z.coerce.boolean().default(true),
  ENABLE_TRANSLATION_MEMORY: z.coerce.boolean().default(true),
  ENABLE_CLIENT_PORTAL: z.coerce.boolean().default(false),
});

const clientSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url(),
  NEXT_PUBLIC_WHATSAPP_NUMBER: z.string().optional(),
  NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL: z.string().optional(),
  NEXT_PUBLIC_DEFAULT_LANGUAGE: z.string().default("en"),
  NEXT_PUBLIC_SECONDARY_LANGUAGE: z.string().optional(),
  NEXT_PUBLIC_GA_ID: z.string().optional(),
  NEXT_PUBLIC_GTM_ID: z.string().optional(),
  NEXT_PUBLIC_RECAPTCHA_SITE_KEY: z.string().optional(),
});

const processEnv = {
  ...process.env,
};

const _serverEnv = serverSchema.safeParse(processEnv);

if (!_serverEnv.success) {
  console.error(
    "Invalid server environment variables",
    _serverEnv.error.flatten().fieldErrors,
  );
  throw new Error("Invalid server environment variables");
}

const _clientEnv = clientSchema.safeParse(processEnv);

if (!_clientEnv.success) {
  console.error(
    "Invalid client environment variables",
    _clientEnv.error.flatten().fieldErrors,
  );
  throw new Error("Invalid client environment variables");
}

export const serverEnv = _serverEnv.data;
export const clientEnv = _clientEnv.data;

export type ServerEnv = typeof serverEnv;
export type ClientEnv = typeof clientEnv;
