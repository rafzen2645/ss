import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { searchParams } = new URL(request.url)
    const locale = searchParams.get('locale') || 'en'

    const service = await prisma.service.findUnique({
      where: { slug: params.slug },
      include: {
        translations: {
          where: { locale },
        },
      },
    })

    if (!service) {
      return NextResponse.json(
        {
          success: false,
          message: 'Service not found',
        },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: service,
    })
  } catch (error) {
    console.error('Service fetch error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch service',
      },
      { status: 500 }
    )
  }
}
