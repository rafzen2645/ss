import nodemailer from "nodemailer";
import { serverEnv } from "@/lib/env";

type EmailPayload = {
  to: string;
  subject: string;
  html: string;
};

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;

  if (!serverEnv.SMTP_HOST) {
    return null;
  }

  transporter = nodemailer.createTransport({
    host: serverEnv.SMTP_HOST,
    port: serverEnv.SMTP_PORT,
    secure: serverEnv.SMTP_SECURE,
    auth:
      serverEnv.SMTP_USERNAME && serverEnv.SMTP_PASSWORD
        ? {
            user: serverEnv.SMTP_USERNAME,
            pass: serverEnv.SMTP_PASSWORD,
          }
        : undefined,
  });

  return transporter;
}

export async function sendTransactionalEmail(payload: EmailPayload) {
  const mailer = getTransporter();

  if (!mailer) {
    console.info("Email payload", payload);
    return;
  }

  await mailer.sendMail({
    from: serverEnv.NOTIFICATION_FROM_EMAIL,
    to: payload.to,
    subject: payload.subject,
    html: payload.html,
  });
}
