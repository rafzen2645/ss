import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

export interface EmailOptions {
  to: string | string[]
  subject: string
  html: string
  text?: string
  from?: string
}

export async function sendEmail(options: EmailOptions) {
  const { to, subject, html, text, from } = options

  try {
    const info = await transporter.sendMail({
      from: from || process.env.SMTP_FROM || 'noreply@sirajiron.com.bd',
      to: Array.isArray(to) ? to.join(', ') : to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, ''),
    })

    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Email sending failed:', error)
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

export const emailTemplates = {
  contactSubmission: (data: {
    name: string
    email: string
    phone?: string
    subject?: string
    message: string
  }) => ({
    subject: `New Contact Submission: ${data.subject || 'No Subject'}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #ea580c;">New Contact Form Submission</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Name:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.name}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.email}</td>
          </tr>
          ${data.phone ? `
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Phone:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.phone}</td>
          </tr>
          ` : ''}
          ${data.subject ? `
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Subject:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.subject}</td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding: 10px; font-weight: bold; vertical-align: top;">Message:</td>
            <td style="padding: 10px;">${data.message}</td>
          </tr>
        </table>
        <p style="margin-top: 20px; color: #64748b; font-size: 12px;">
          This message was sent from the contact form on Siraj Iron website.
        </p>
      </div>
    `,
  }),

  quoteRequest: (data: {
    name: string
    email: string
    phone: string
    company?: string
    productSpecs: string
    quantity?: string
    deliveryDate?: Date
    additionalReqs?: string
  }) => ({
    subject: `New Quote Request from ${data.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #ea580c;">New Quote Request</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Name:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.name}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.email}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Phone:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.phone}</td>
          </tr>
          ${data.company ? `
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Company:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.company}</td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Product Specs:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.productSpecs}</td>
          </tr>
          ${data.quantity ? `
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Quantity:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.quantity}</td>
          </tr>
          ` : ''}
          ${data.deliveryDate ? `
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Delivery Date:</td>
            <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${new Date(data.deliveryDate).toLocaleDateString()}</td>
          </tr>
          ` : ''}
          ${data.additionalReqs ? `
          <tr>
            <td style="padding: 10px; font-weight: bold; vertical-align: top;">Additional Requirements:</td>
            <td style="padding: 10px;">${data.additionalReqs}</td>
          </tr>
          ` : ''}
        </table>
        <p style="margin-top: 20px; color: #64748b; font-size: 12px;">
          This quote request was submitted through the Siraj Iron website.
        </p>
      </div>
    `,
  }),

  quoteConfirmation: (data: { name: string }) => ({
    subject: 'Quote Request Received - Siraj Iron Pvt. Ltd.',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #ea580c;">Thank You for Your Quote Request</h2>
        <p>Dear ${data.name},</p>
        <p>We have received your quote request and our team will review it shortly. We typically respond within 24-48 business hours.</p>
        <p>If you have any urgent questions, please feel free to contact us directly:</p>
        <ul>
          <li>Phone: +8801724696951</li>
          <li>Email: sirajiron@gmail.com</li>
        </ul>
        <p>Thank you for considering Siraj Iron for your needs.</p>
        <p style="margin-top: 30px;">
          Best regards,<br>
          <strong>Siraj Iron Pvt. Ltd.</strong>
        </p>
      </div>
    `,
  }),
}
