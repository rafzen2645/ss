import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const locale = searchParams.get('locale') || 'en'
    const published = searchParams.get('published')

    const services = await prisma.service.findMany({
      where: {
        ...(published === 'true' && { isPublished: true }),
      },
      orderBy: { order: 'asc' },
      include: {
        translations: {
          where: { locale },
        },
      },
    })

    return NextResponse.json({
      success: true,
      data: services,
    })
  } catch (error) {
    console.error('Services fetch error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch services',
      },
      { status: 500 }
    )
  }
}
