import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')

    const settings = await prisma.setting.findMany({
      ...(category && { where: { category } }),
    })

    // Convert to key-value object
    const settingsObj = settings.reduce((acc, setting) => {
      acc[setting.key] = setting.value
      return acc
    }, {} as Record<string, any>)

    return NextResponse.json({
      success: true,
      data: settingsObj,
    })
  } catch (error) {
    console.error('Settings fetch error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch settings',
      },
      { status: 500 }
    )
  }
}
