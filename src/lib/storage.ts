import { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import sharp from 'sharp'

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
  ...(process.env.AWS_S3_ENDPOINT && { endpoint: process.env.AWS_S3_ENDPOINT }),
})

const BUCKET_NAME = process.env.AWS_S3_BUCKET || 'siraj-iron-media'
const CDN_URL = process.env.NEXT_PUBLIC_CDN_URL

export interface UploadOptions {
  folder?: string
  makePublic?: boolean
  optimize?: boolean
  maxWidth?: number
  quality?: number
}

export async function uploadFile(
  file: Buffer,
  filename: string,
  mimeType: string,
  options: UploadOptions = {}
): Promise<{ url: string; key: string }> {
  const { folder = 'uploads', makePublic = true, optimize = true, maxWidth = 2048, quality = 85 } = options

  let processedFile = file

  // Optimize images
  if (optimize && mimeType.startsWith('image/')) {
    try {
      const image = sharp(file)
      const metadata = await image.metadata()

      if (metadata.width && metadata.width > maxWidth) {
        processedFile = await image
          .resize(maxWidth, null, { withoutEnlargement: true })
          .webp({ quality })
          .toBuffer()
        
        filename = filename.replace(/\.[^.]+$/, '.webp')
        mimeType = 'image/webp'
      } else {
        processedFile = await image.webp({ quality }).toBuffer()
        filename = filename.replace(/\.[^.]+$/, '.webp')
        mimeType = 'image/webp'
      }
    } catch (error) {
      console.error('Image optimization failed:', error)
    }
  }

  const key = `${folder}/${Date.now()}-${filename}`

  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    Body: processedFile,
    ContentType: mimeType,
    ...(makePublic && { ACL: 'public-read' }),
  })

  await s3Client.send(command)

  const url = CDN_URL
    ? `${CDN_URL}/${key}`
    : `https://${BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`

  return { url, key }
}

export async function deleteFile(key: string): Promise<void> {
  const command = new DeleteObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
  })

  await s3Client.send(command)
}

export async function getSignedDownloadUrl(key: string, expiresIn: number = 3600): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
  })

  return await getSignedUrl(s3Client, command, { expiresIn })
}

export async function generateThumbnail(
  file: Buffer,
  width: number = 300,
  height: number = 300
): Promise<Buffer> {
  return await sharp(file)
    .resize(width, height, {
      fit: 'cover',
      position: 'center',
    })
    .webp({ quality: 80 })
    .toBuffer()
}
