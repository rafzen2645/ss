import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { uploadFile, generateThumbnail } from '@/lib/storage'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Upload main file
    const { url, key } = await uploadFile(
      buffer,
      file.name,
      file.type,
      { optimize: true }
    )

    // Generate thumbnail for images
    let thumbnailUrl = url
    if (file.type.startsWith('image/')) {
      try {
        const thumbnailBuffer = await generateThumbnail(buffer)
        const thumbnailResult = await uploadFile(
          thumbnailBuffer,
          `thumb_${file.name}`,
          'image/webp',
          { folder: 'thumbnails', optimize: false }
        )
        thumbnailUrl = thumbnailResult.url
      } catch (error) {
        console.error('Thumbnail generation failed:', error)
      }
    }

    // Save to database
    const media = await prisma.media.create({
      data: {
        filename: key,
        originalName: file.name,
        mimeType: file.type,
        size: file.size,
        url,
        thumbnailUrl,
        uploadedById: session.user.id,
      },
    })

    return NextResponse.json({
      success: true,
      data: media,
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to upload file',
      },
      { status: 500 }
    )
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
}
