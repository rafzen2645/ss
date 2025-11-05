import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { newsletterSchema } from '@/lib/validations'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = newsletterSchema.parse(body)

    // Check if email already exists
    const existing = await prisma.newsletter.findUnique({
      where: { email: validatedData.email },
    })

    if (existing) {
      if (existing.isActive) {
        return NextResponse.json(
          {
            success: false,
            message: 'This email is already subscribed',
          },
          { status: 400 }
        )
      } else {
        // Reactivate subscription
        await prisma.newsletter.update({
          where: { email: validatedData.email },
          data: { isActive: true },
        })
        return NextResponse.json({
          success: true,
          message: 'Subscription reactivated',
        })
      }
    }

    // Create new subscription
    await prisma.newsletter.create({
      data: validatedData,
    })

    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed to newsletter',
    })
  } catch (error) {
    console.error('Newsletter subscription error:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to subscribe',
      },
      { status: 400 }
    )
  }
}
