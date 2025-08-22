import { NextRequest, NextResponse } from 'next/server'
import { AdvancedMetadataAnalyzer, AdvancedMetadataResult } from '@/lib/advanced-metadata-analyzer'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // Validate file size (50MB limit)
    const maxSize = 50 * 1024 * 1024 // 50MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size exceeds 50MB limit' },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Analyze file with advanced metadata extraction
    const result = await AdvancedMetadataAnalyzer.analyzeFile(
      buffer,
      file.name,
      file.type
    )

    // Add file information to result
    const enhancedResult = {
      ...result,
      originalFile: {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
      }
    }

    return NextResponse.json(enhancedResult)

  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: 'Analysis failed' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Metadata Analysis API',
    supportedFormats: [
      'Images: JPEG, PNG, TIFF, WebP',
      'Documents: PDF, DOCX, XLSX',
      'Archives: ZIP, RAR',
      'Emails: EML, PST'
    ]
  })
} 