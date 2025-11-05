import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendEmail, emailTemplates } from '@/lib/email'
import { quoteSchema } from '@/lib/validations'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = quoteSchema.parse(body)

    // Save to database
    const quote = await prisma.quoteRequest.create({
      data: {
        ...validatedData,
        deliveryDate: validatedData.deliveryDate ? new Date(validatedData.deliveryDate) : null,
      },
    })

    // Send email to admin
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@sirajiron.com.bd'
    await sendEmail({
      to: adminEmail,
      ...emailTemplates.quoteRequest({
        ...validatedData,
        deliveryDate: validatedData.deliveryDate ? new Date(validatedData.deliveryDate) : undefined,
      }),
    })

    // Send confirmation email to user
    await sendEmail({
      to: validatedData.email,
      ...emailTemplates.quoteConfirmation({ name: validatedData.name }),
    })

    return NextResponse.json({
      success: true,
      message: 'Quote request received',
      data: quote,
    })
  } catch (error) {
    console.error('Quote request error:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to process quote request',
      },
      { status: 400 }
    )
  }
}
