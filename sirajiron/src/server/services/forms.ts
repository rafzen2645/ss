import { FormStatus, FormType } from "@prisma/client";
import { prisma } from "@/server/db";
import type { ContactFormInput, QuoteFormInput } from "@/lib/validation/forms";
import { sendTransactionalEmail } from "@/lib/email";

type SubmissionResult = {
  success: boolean;
  message: string;
};

export async function createContactSubmission(
  payload: ContactFormInput,
  requestMeta: { ip?: string; userAgent?: string },
): Promise<SubmissionResult> {
  await prisma.formSubmission.create({
    data: {
      type: FormType.CONTACT,
      status: FormStatus.NEW,
      data: payload,
      attachments: null,
    },
  });

  await sendTransactionalEmail({
    to: payload.email,
    subject: "We received your message",
    html: `<p>Dear ${payload.fullName},</p><p>Thank you for reaching out to Siraj Iron Pvt. Ltd. Our team will review your message and contact you shortly.</p>`,
  });

  await sendTransactionalEmail({
    to: process.env.NOTIFICATION_ADMIN_EMAIL ?? "sirajiron@gmail.com",
    subject: `New contact inquiry from ${payload.fullName}`,
    html: `<p>You have a new contact inquiry.</p><pre>${JSON.stringify(payload, null, 2)}</pre>`,
  });

  return {
    success: true,
    message: "Contact submission received",
  };
}

export async function createQuoteSubmission(
  payload: QuoteFormInput,
  requestMeta: { ip?: string; userAgent?: string },
): Promise<SubmissionResult> {
  await prisma.formSubmission.create({
    data: {
      type: FormType.QUOTE,
      status: FormStatus.NEW,
      data: payload,
      attachments: null,
    },
  });

  await sendTransactionalEmail({
    to: payload.email,
    subject: "Quote request received",
    html: `<p>Dear ${payload.fullName},</p><p>Thank you for requesting a quote from Siraj Iron Pvt. Ltd. Our commercial team will reach out with the next steps.</p>`,
  });

  await sendTransactionalEmail({
    to: process.env.NOTIFICATION_ADMIN_EMAIL ?? "sirajiron@gmail.com",
    subject: `New quote request from ${payload.fullName}`,
    html: `<p>You have a new quote request.</p><pre>${JSON.stringify(payload, null, 2)}</pre>`,
  });

  return {
    success: true,
    message: "Quote submission received",
  };
}
