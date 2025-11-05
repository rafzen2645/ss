import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendEmail, emailTemplates } from '@/lib/email'
import { contactSchema } from '@/lib/validations'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = contactSchema.parse(body)

    // Save to database
    const submission = await prisma.contactSubmission.create({
      data: validatedData,
    })

    // Send email to admin
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@sirajiron.com.bd'
    await sendEmail({
      to: adminEmail,
      ...emailTemplates.contactSubmission(validatedData),
    })

    return NextResponse.json({
      success: true,
      message: 'Contact submission received',
      data: submission,
    })
  } catch (error) {
    console.error('Contact submission error:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to process contact submission',
      },
      { status: 400 }
    )
  }
}
