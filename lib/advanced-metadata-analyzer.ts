import CryptoJS from 'crypto-js'
import { MetadataLibraries } from './metadata-libraries'

export interface AdvancedMetadataResult {
  fileName: string
  fileSize: number
  fileType: string
  mimeType: string
  hash: {
    md5: string
    sha256: string
    crc32: string
    sha1: string
  }
  risk: 'low' | 'medium' | 'high' | 'critical'
  metadata: {
    basic: {
      created?: Date
      modified?: Date
      accessed?: Date
      permissions?: string
      attributes?: string[]
    }
    exif?: {
      camera?: {
        make?: string
        model?: string
        software?: string
        firmware?: string
      }
      image?: {
        width?: number
        height?: number
        resolution?: {
          x?: number
          y?: number
        }
        colorSpace?: string
        bitsPerSample?: number
        compression?: string
        orientation?: number
      }
      gps?: {
        latitude?: number
        longitude?: number
        altitude?: number
        timestamp?: Date
        direction?: number
        speed?: number
      }
      technical?: {
        iso?: number
        exposureTime?: string
        fNumber?: number
        focalLength?: number
        flash?: boolean
        whiteBalance?: string
        meteringMode?: string
        exposureMode?: string
        sceneType?: string
      }
      copyright?: string
      artist?: string
      description?: string
      keywords?: string[]
      rating?: number
      userComment?: string
    }
    document?: {
      title?: string
      author?: string
      subject?: string
      keywords?: string[]
      pages?: number
      version?: string
      language?: string
      creator?: string
      producer?: string
      creationDate?: Date
      modificationDate?: Date
      lastModifiedBy?: string
      revisionNumber?: number
      category?: string
      comments?: string
      company?: string
      manager?: string
      template?: string
      totalEditingTime?: number
      wordCount?: number
      characterCount?: number
      paragraphCount?: number
      lineCount?: number
      hyperlinks?: string[]
      images?: number
      tables?: number
      sections?: number
    }
    email?: {
      from?: {
        name?: string
        email?: string
        address?: string
      }
      to?: Array<{
        name?: string
        email?: string
        address?: string
      }>
      cc?: Array<{
        name?: string
        email?: string
        address?: string
      }>
      bcc?: Array<{
        name?: string
        email?: string
        address?: string
      }>
      subject?: string
      date?: Date
      messageId?: string
      inReplyTo?: string
      references?: string[]
      priority?: string
      headers?: Record<string, string>
      attachments?: Array<{
        filename: string
        contentType: string
        size: number
        contentId?: string
        checksum?: string
      }>
      body?: {
        text?: string
        html?: string
        textAsHtml?: string
      }
      spamScore?: number
      deliveryStatus?: string
    }
    archive?: {
      files?: Array<{
        name: string
        size: number
        compressedSize: number
        type: string
        date: Date
        crc32: string
        isEncrypted: boolean
        comment?: string
        method?: string
        attributes?: string
      }>
      totalFiles: number
      totalSize: number
      compressedSize: number
      compressionRatio: number
      isEncrypted: boolean
      passwordProtected: boolean
      archiveType: string
      version: string
      comment?: string
    }
    audio?: {
      format?: string
      duration?: number
      bitrate?: number
      sampleRate?: number
      channels?: number
      codec?: string
      title?: string
      artist?: string
      album?: string
      year?: number
      genre?: string
      track?: number
      totalTracks?: number
      disc?: number
      totalDiscs?: number
      lyrics?: string
      composer?: string
      conductor?: string
      orchestra?: string
      publisher?: string
      copyright?: string
      isrc?: string
      bpm?: number
      key?: string
      albumArtist?: string
      compilation?: boolean
    }
    video?: {
      format?: string
      duration?: number
      width?: number
      height?: number
      frameRate?: number
      bitrate?: number
      codec?: string
      audioCodec?: string
      title?: string
      artist?: string
      album?: string
      year?: number
      genre?: string
      director?: string
      producer?: string
      cast?: string[]
      plot?: string
      rating?: string
      language?: string
      subtitles?: string[]
      aspectRatio?: string
      videoQuality?: string
    }
    database?: {
      type?: string
      version?: string
      tables?: string[]
      records?: number
      size?: number
      lastModified?: Date
      encoding?: string
      collation?: string
      schema?: string
    }
    executable?: {
      type?: string
      architecture?: string
      platform?: string
      version?: string
      description?: string
      company?: string
      product?: string
      originalFilename?: string
      fileVersion?: string
      productVersion?: string
      compilationDate?: Date
      entryPoint?: string
      subsystem?: string
      characteristics?: string[]
      dependencies?: string[]
      imports?: string[]
      exports?: string[]
      resources?: Array<{
        type: string
        name: string
        language: string
        size: number
      }>
      digitalSignature?: {
        signed: boolean
        signer?: string
        timestamp?: Date
        certificate?: string
        algorithm?: string
        valid?: boolean
      }
      peInfo?: {
        imageBase?: string
        sectionAlignment?: number
        fileAlignment?: number
        majorVersion?: number
        minorVersion?: number
        checksum?: string
      }
    }
    security?: {
      isEncrypted?: boolean
      hasPassword?: boolean
      suspiciousPatterns?: string[]
      malwareSignatures?: string[]
      entropy?: number
      compression?: {
        algorithm?: string
        ratio?: number
        level?: number
      }
      steganography?: {
        detected: boolean
        method?: string
        dataSize?: number
        confidence?: number
      }
      obfuscation?: {
        detected: boolean
        techniques?: string[]
        complexity?: number
      }
      network?: {
        urls?: string[]
        ips?: string[]
        domains?: string[]
        ports?: number[]
        emailAddresses?: string[]
      }
      registry?: {
        keys?: string[]
        values?: string[]
      }
      fileSystem?: {
        paths?: string[]
        drives?: string[]
        shares?: string[]
      }
      cryptographic?: {
        algorithms?: string[]
        keys?: string[]
        certificates?: string[]
      }
    }
    forensic?: {
      timestamps?: {
        created?: Date
        modified?: Date
        accessed?: Date
        changed?: Date
        birth?: Date
      }
      fileSystem?: {
        inode?: number
        links?: number
        blocks?: number
        blockSize?: number
        device?: string
        mountPoint?: string
      }
      memory?: {
        allocated?: number
        peak?: number
        virtual?: number
      }
      integrity?: {
        verified: boolean
        checksums?: Record<string, string>
        signatures?: string[]
      }
    }
  }
  analysis: {
    duration: number
    errors: string[]
    warnings: string[]
    insights: string[]
    recommendations: string[]
    confidence: number
  }
}

export class AdvancedMetadataAnalyzer {
  private static readonly SUPPORTED_IMAGE_TYPES = [
    'image/jpeg', 'image/png', 'image/tiff', 'image/webp', 'image/bmp', 
    'image/gif', 'image/svg+xml', 'image/heic', 'image/heif', 'image/avif'
  ]
  
  private static readonly SUPPORTED_DOCUMENT_TYPES = [
    'application/pdf', 
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/msword', 'application/vnd.ms-excel', 'application/vnd.ms-powerpoint',
    'text/plain', 'text/html', 'text/css', 'text/javascript', 'application/json',
    'application/xml', 'text/xml', 'application/rtf'
  ]
  
  private static readonly SUPPORTED_ARCHIVE_TYPES = [
    'application/zip', 'application/x-rar-compressed', 'application/x-7z-compressed',
    'application/x-tar', 'application/gzip', 'application/x-bzip2'
  ]
  
  private static readonly SUPPORTED_EMAIL_TYPES = [
    'message/rfc822', 'application/vnd.ms-outlook', 'message/news',
    'application/vnd.ms-outlook-pst', 'application/vnd.ms-outlook-ost'
  ]

  static async analyzeFile(fileBuffer: Buffer, fileName: string, mimeType: string): Promise<AdvancedMetadataResult> {
    const startTime = Date.now()
    const errors: string[] = []
    const warnings: string[] = []
    const insights: string[] = []
    const recommendations: string[] = []

    // Cargar librerías de manera segura
    await MetadataLibraries.loadLibraries()

    try {
      // Basic file information
      const fileSize = fileBuffer.length
      const fileType = fileName.split('.').pop()?.toLowerCase() || 'unknown'
      
      // Calculate multiple hashes
      const md5 = CryptoJS.MD5(fileBuffer.toString('binary')).toString()
      const sha256 = CryptoJS.SHA256(fileBuffer.toString('binary')).toString()
      const sha1 = CryptoJS.SHA1(fileBuffer.toString('binary')).toString()
      const crc32 = this.calculateCRC32(fileBuffer)

      // Initialize result with enhanced structure
      const result: AdvancedMetadataResult = {
        fileName,
        fileSize,
        fileType,
        mimeType,
        hash: { md5, sha256, sha1, crc32 },
        risk: 'low',
        metadata: {
          basic: {
            created: new Date(),
            modified: new Date(),
            attributes: []
          },
          security: {
            isEncrypted: false,
            hasPassword: false,
            suspiciousPatterns: [],
            malwareSignatures: [],
            entropy: this.calculateEntropy(fileBuffer),
            steganography: { detected: false },
            obfuscation: { detected: false, techniques: [] },
            network: { urls: [], ips: [], domains: [], ports: [], emailAddresses: [] },
            registry: { keys: [], values: [] },
            fileSystem: { paths: [], drives: [], shares: [] },
            cryptographic: { algorithms: [], keys: [], certificates: [] }
          },
          forensic: {
            integrity: {
              verified: false,
              checksums: {},
              signatures: []
            }
          }
        },
        analysis: {
          duration: 0,
          errors,
          warnings,
          insights,
          recommendations,
          confidence: 0.5
        }
      }

      // Basic metadata extraction based on file type
      if (this.SUPPORTED_IMAGE_TYPES.includes(mimeType)) {
        await this.analyzeImageAdvanced(fileBuffer, result)
      } else if (this.SUPPORTED_DOCUMENT_TYPES.includes(mimeType)) {
        await this.analyzeDocumentAdvanced(fileBuffer, mimeType, result)
      } else if (this.SUPPORTED_ARCHIVE_TYPES.includes(mimeType)) {
        await this.analyzeArchiveBasic(fileBuffer, result)
      } else if (this.SUPPORTED_EMAIL_TYPES.includes(mimeType)) {
        await this.analyzeEmailBasic(fileBuffer, result)
      } else {
        // Try to detect file type by content
        await this.detectAndAnalyzeByContent(fileBuffer, result)
      }

      // Basic security analysis
      await this.performBasicSecurityAnalysis(fileBuffer, fileName, result)

      // Calculate final confidence score
      result.analysis.confidence = this.calculateConfidenceScore(result)

      // Generate insights and recommendations
      this.generateBasicInsightsAndRecommendations(result)

      result.analysis.duration = Date.now() - startTime
      return result

    } catch (error) {
      errors.push(`Analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
      
      return {
        fileName,
        fileSize: fileBuffer.length,
        fileType: fileName.split('.').pop()?.toLowerCase() || 'unknown',
        mimeType,
        hash: {
          md5: CryptoJS.MD5(fileBuffer.toString('binary')).toString(),
          sha256: CryptoJS.SHA256(fileBuffer.toString('binary')).toString(),
          sha1: CryptoJS.SHA1(fileBuffer.toString('binary')).toString(),
          crc32: this.calculateCRC32(fileBuffer)
        },
        risk: 'critical',
        metadata: { 
          basic: {}, 
          security: { 
            isEncrypted: false, 
            hasPassword: false, 
            suspiciousPatterns: [],
            malwareSignatures: [],
            entropy: 0,
            steganography: { detected: false },
            obfuscation: { detected: false, techniques: [] },
            network: { urls: [], ips: [], domains: [], ports: [], emailAddresses: [] },
            registry: { keys: [], values: [] },
            fileSystem: { paths: [], drives: [], shares: [] },
            cryptographic: { algorithms: [], keys: [], certificates: [] }
          },
          forensic: {
            integrity: {
              verified: false,
              checksums: {},
              signatures: []
            }
          }
        },
        analysis: {
          duration: Date.now() - startTime,
          errors,
          warnings,
          insights,
          recommendations,
          confidence: 0.1
        }
      }
    }
  }

  private static calculateCRC32(buffer: Buffer): string {
    const crcTable = new Array(256)
    for (let i = 0; i < 256; i++) {
      let c = i
      for (let j = 0; j < 8; j++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1)
      }
      crcTable[i] = c
    }
    
    let crc = 0xFFFFFFFF
    for (let i = 0; i < buffer.length; i++) {
      crc = crcTable[(crc ^ buffer[i]) & 0xFF] ^ (crc >>> 8)
    }
    
    return (crc ^ 0xFFFFFFFF).toString(16).padStart(8, '0')
  }

  private static calculateEntropy(buffer: Buffer): number {
    const byteCounts = new Array(256).fill(0)
    for (let i = 0; i < buffer.length; i++) {
      byteCounts[buffer[i]]++
    }
    
    let entropy = 0
    const totalBytes = buffer.length
    
    for (let i = 0; i < 256; i++) {
      if (byteCounts[i] > 0) {
        const probability = byteCounts[i] / totalBytes
        entropy -= probability * Math.log2(probability)
      }
    }
    
    return Math.round(entropy * 1000) / 1000
  }

  private static async analyzeImageAdvanced(fileBuffer: Buffer, result: AdvancedMetadataResult): Promise<void> {
    try {
      const magic = fileBuffer.toString('hex', 0, 16)
      
      // Análisis avanzado con exifr si está disponible
      if (MetadataLibraries.isExifrAvailable()) {
        try {
          const exifr = MetadataLibraries.getExifr()
          const exifData = await exifr.parse(fileBuffer, {
            pick: ['Make', 'Model', 'Software', 'DateTime', 'DateTimeOriginal', 'DateTimeDigitized',
                   'ExifImageWidth', 'ExifImageHeight', 'Orientation', 'XResolution', 'YResolution',
                   'ColorSpace', 'WhiteBalance', 'Flash', 'FocalLength', 'ISO', 'ExposureTime',
                   'FNumber', 'ExposureMode', 'MeteringMode', 'SceneCaptureType', 'Artist',
                   'Copyright', 'UserComment', 'ImageDescription', 'GPSLatitude', 'GPSLongitude',
                   'GPSAltitude', 'GPSTimeStamp', 'GPSImgDirection', 'GPSSpeed']
          })

          if (exifData) {
            result.metadata.exif = {
              camera: {
                make: exifData.Make || 'Unknown',
                model: exifData.Model || 'Unknown',
                software: exifData.Software || 'Unknown'
              },
              image: {
                width: exifData.ExifImageWidth || 0,
                height: exifData.ExifImageHeight || 0,
                resolution: {
                  x: exifData.XResolution || 72,
                  y: exifData.YResolution || 72
                },
                colorSpace: exifData.ColorSpace ? `ColorSpace ${exifData.ColorSpace}` : 'Unknown',
                bitsPerSample: 8,
                compression: magic.startsWith('ffd8ff') ? 'JPEG' : 'PNG',
                orientation: exifData.Orientation || 1
              },
              gps: exifData.GPSLatitude ? {
                latitude: exifData.GPSLatitude,
                longitude: exifData.GPSLongitude,
                altitude: exifData.GPSAltitude,
                timestamp: exifData.GPSTimeStamp ? new Date(exifData.GPSTimeStamp) : undefined,
                direction: exifData.GPSImgDirection,
                speed: exifData.GPSSpeed
              } : undefined,
              technical: {
                iso: exifData.ISO,
                exposureTime: exifData.ExposureTime?.toString(),
                fNumber: exifData.FNumber,
                focalLength: exifData.FocalLength,
                flash: !!exifData.Flash,
                whiteBalance: exifData.WhiteBalance?.toString(),
                meteringMode: exifData.MeteringMode?.toString(),
                exposureMode: exifData.ExposureMode?.toString(),
                sceneType: exifData.SceneCaptureType?.toString()
              },
              copyright: exifData.Copyright,
              artist: exifData.Artist,
              description: exifData.ImageDescription,
              userComment: exifData.UserComment
            }

            if (exifData.GPSLatitude && exifData.GPSLongitude) {
              result.analysis.insights.push(`Image contains GPS coordinates: ${exifData.GPSLatitude}, ${exifData.GPSLongitude}`)
            }

            if (exifData.Make && exifData.Model) {
              result.analysis.insights.push(`Captured with ${exifData.Make} ${exifData.Model}`)
            }

            result.analysis.confidence += 0.4
          }
        } catch (exifError) {
          result.analysis.warnings.push(`EXIF analysis failed: ${exifError instanceof Error ? exifError.message : 'Unknown error'}`)
        }
      }

      // Análisis con Sharp si está disponible
      if (MetadataLibraries.isSharpAvailable()) {
        try {
          const sharp = MetadataLibraries.getSharp()
          const sharpMetadata = await sharp(fileBuffer).metadata()
          
          if (sharpMetadata && !result.metadata.exif?.image?.width) {
            if (!result.metadata.exif) {
              result.metadata.exif = {
                camera: { make: 'Unknown', model: 'Unknown', software: 'Unknown' },
                image: {
                  width: sharpMetadata.width || 0,
                  height: sharpMetadata.height || 0,
                  resolution: { x: 72, y: 72 },
                  colorSpace: sharpMetadata.space || 'Unknown',
                  bitsPerSample: sharpMetadata.depth || 8,
                  compression: sharpMetadata.compression || 'Unknown',
                  orientation: 1
                }
              }
                         } else if (result.metadata.exif?.image) {
               result.metadata.exif.image.width = sharpMetadata.width || result.metadata.exif.image.width
               result.metadata.exif.image.height = sharpMetadata.height || result.metadata.exif.image.height
               result.metadata.exif.image.colorSpace = sharpMetadata.space || result.metadata.exif.image.colorSpace
               result.metadata.exif.image.bitsPerSample = sharpMetadata.depth || result.metadata.exif.image.bitsPerSample
             }

            result.analysis.insights.push(`Image dimensions: ${sharpMetadata.width}x${sharpMetadata.height}`)
            result.analysis.confidence += 0.2
          }
        } catch (sharpError) {
          result.analysis.warnings.push(`Sharp analysis failed: ${sharpError instanceof Error ? sharpError.message : 'Unknown error'}`)
        }
      }

      // Análisis básico si no hay librerías disponibles
      if (!result.metadata.exif) {
        if (magic.startsWith('ffd8ff')) {
          result.metadata.exif = {
            camera: { make: 'Unknown', model: 'Unknown', software: 'Unknown' },
            image: {
              width: 0, height: 0,
              resolution: { x: 72, y: 72 },
              colorSpace: 'RGB',
              bitsPerSample: 8,
              compression: 'JPEG',
              orientation: 1
            }
          }
          result.analysis.insights.push('JPEG image detected')
        } else if (magic.startsWith('89504e47')) {
          result.metadata.exif = {
            camera: { make: 'Unknown', model: 'Unknown', software: 'Unknown' },
            image: {
              width: 0, height: 0,
              resolution: { x: 72, y: 72 },
              colorSpace: 'RGB',
              bitsPerSample: 8,
              compression: 'PNG',
              orientation: 1
            }
          }
          result.analysis.insights.push('PNG image detected')
        }
        result.analysis.confidence += 0.1
      }

    } catch (error) {
      result.analysis.errors.push(`Image analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  private static async analyzeDocumentAdvanced(fileBuffer: Buffer, mimeType: string, result: AdvancedMetadataResult): Promise<void> {
    try {
      const content = fileBuffer.toString('utf8', 0, Math.min(10000, fileBuffer.length))
      
      if (mimeType === 'application/pdf' && MetadataLibraries.isPdfParseAvailable()) {
        try {
          const pdfParse = MetadataLibraries.getPdfParse()
          const pdfData = await pdfParse(fileBuffer, {
            max: 0 // Parse all pages
          })

          result.metadata.document = {
            title: pdfData.info?.Title || 'PDF Document',
            author: pdfData.info?.Author || 'Unknown Author',
            subject: pdfData.info?.Subject || 'Document',
            keywords: pdfData.info?.Keywords?.split(',').map(k => k.trim()).filter(k => k) || [],
            pages: pdfData.numpages,
            version: pdfData.version || 'PDF',
            language: pdfData.info?.Language || 'Unknown',
            creator: pdfData.info?.Creator || 'Unknown',
            producer: pdfData.info?.Producer || 'Unknown',
            creationDate: pdfData.info?.CreationDate ? new Date(pdfData.info.CreationDate) : undefined,
            modificationDate: pdfData.info?.ModDate ? new Date(pdfData.info.ModDate) : undefined,
            wordCount: pdfData.text.split(/\s+/).filter(word => word.length > 0).length,
            characterCount: pdfData.text.length,
            paragraphCount: pdfData.text.split(/\n\s*\n/).length,
            lineCount: pdfData.text.split('\n').length,
            hyperlinks: this.extractHyperlinks(pdfData.text),
            images: (pdfData.text.match(/image/gi) || []).length
          }

          result.analysis.insights.push(`PDF contains ${pdfData.numpages} pages with ${result.metadata.document.wordCount} words`)
          result.analysis.confidence += 0.4
        } catch (pdfError) {
          result.analysis.warnings.push(`PDF analysis failed: ${pdfError instanceof Error ? pdfError.message : 'Unknown error'}`)
          // Fallback to basic analysis
          this.analyzeDocumentBasic(fileBuffer, mimeType, result)
        }

      } else if (mimeType.includes('wordprocessingml.document') && MetadataLibraries.isMammothAvailable()) {
        try {
          const mammoth = MetadataLibraries.getMammoth()
          const docxData = await mammoth.extractRawText({ buffer: fileBuffer })
          const htmlData = await mammoth.convertToHtml({ buffer: fileBuffer })

          result.metadata.document = {
            title: 'Word Document',
            author: 'Unknown Author',
            subject: 'Document',
            pages: 1,
            version: 'DOCX',
            wordCount: docxData.value.split(/\s+/).filter(word => word.length > 0).length,
            characterCount: docxData.value.length,
            paragraphCount: docxData.value.split(/\n\s*\n/).length,
            lineCount: docxData.value.split('\n').length,
            hyperlinks: this.extractHyperlinks(htmlData.value),
            images: (htmlData.value.match(/<img/gi) || []).length,
            tables: (htmlData.value.match(/<table/gi) || []).length
          }

          result.analysis.insights.push(`DOCX contains ${result.metadata.document.wordCount} words and ${result.metadata.document.images} images`)
          result.analysis.confidence += 0.3
        } catch (docxError) {
          result.analysis.warnings.push(`DOCX analysis failed: ${docxError instanceof Error ? docxError.message : 'Unknown error'}`)
          // Fallback to basic analysis
          this.analyzeDocumentBasic(fileBuffer, mimeType, result)
        }

      } else if (mimeType.includes('spreadsheetml.sheet') && MetadataLibraries.isXLSXAvailable()) {
        try {
          const XLSX = MetadataLibraries.getXLSX()
          const workbook = XLSX.read(fileBuffer, { type: 'buffer', cellDates: true })
          const sheetNames = workbook.SheetNames
          let totalCells = 0
          let totalData = ''

          sheetNames.forEach(name => {
            const sheet = workbook.Sheets[name]
            const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 })
            totalCells += jsonData.length
            totalData += JSON.stringify(jsonData)
          })

          result.metadata.document = {
            title: 'Excel Spreadsheet',
            author: 'Unknown Author',
            subject: 'Spreadsheet',
            pages: sheetNames.length,
            version: 'XLSX',
            wordCount: totalData.split(/\s+/).filter(word => word.length > 0).length,
            characterCount: totalData.length,
            sections: sheetNames.length,
            hyperlinks: this.extractHyperlinks(totalData)
          }

          result.analysis.insights.push(`XLSX contains ${sheetNames.length} sheets with ${totalCells} total cells`)
          result.analysis.confidence += 0.3
        } catch (xlsxError) {
          result.analysis.warnings.push(`XLSX analysis failed: ${xlsxError instanceof Error ? xlsxError.message : 'Unknown error'}`)
          // Fallback to basic analysis
          this.analyzeDocumentBasic(fileBuffer, mimeType, result)
        }

      } else {
        // Fallback to basic analysis for other document types
        this.analyzeDocumentBasic(fileBuffer, mimeType, result)
      }

    } catch (error) {
      result.analysis.errors.push(`Document analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  private static async analyzeDocumentBasic(fileBuffer: Buffer, mimeType: string, result: AdvancedMetadataResult): Promise<void> {
    try {
      const content = fileBuffer.toString('utf8', 0, Math.min(10000, fileBuffer.length))
      
      if (mimeType === 'application/pdf') {
        result.metadata.document = {
          title: 'PDF Document',
          author: 'Unknown Author',
          subject: 'Document',
          pages: 1,
          version: 'PDF',
          language: 'Unknown',
          creator: 'Unknown',
          producer: 'Unknown',
          wordCount: content.split(/\s+/).filter(word => word.length > 0).length,
          characterCount: content.length,
          paragraphCount: content.split(/\n\s*\n/).length,
          lineCount: content.split('\n').length,
          hyperlinks: this.extractHyperlinks(content),
          images: (content.match(/image/gi) || []).length
        }

        result.analysis.insights.push('PDF document analyzed')
        result.analysis.confidence += 0.3

      } else if (mimeType.includes('wordprocessingml.document')) {
        result.metadata.document = {
          title: 'Word Document',
          author: 'Unknown Author',
          subject: 'Document',
          pages: 1,
          version: 'DOCX',
          wordCount: content.split(/\s+/).filter(word => word.length > 0).length,
          characterCount: content.length,
          paragraphCount: content.split(/\n\s*\n/).length,
          lineCount: content.split('\n').length,
          hyperlinks: this.extractHyperlinks(content),
          images: (content.match(/<img/gi) || []).length,
          tables: (content.match(/<table/gi) || []).length
        }

        result.analysis.insights.push('DOCX document analyzed')
        result.analysis.confidence += 0.3

      } else if (mimeType === 'text/plain' || result.fileName.endsWith('.txt')) {
        result.metadata.document = {
          title: content.includes('MALICIOUS DEMO FILE') ? 'Malicious Demo File' : 'Text Document',
          author: 'Unknown Author',
          subject: content.includes('MALICIOUS DEMO FILE') ? 'High Risk Security Test' : 'Text File',
          pages: 1,
          version: 'TXT',
          keywords: content.includes('MALICIOUS DEMO FILE') ? ['malicious', 'demo', 'high-risk', 'security-test'] : [],
          wordCount: content.split(/\s+/).filter(word => word.length > 0).length,
          characterCount: content.length,
          paragraphCount: content.split(/\n\s*\n/).length,
          lineCount: content.split('\n').length,
          hyperlinks: this.extractHyperlinks(content)
        }

        if (content.includes('MALICIOUS DEMO FILE')) {
          result.risk = 'high'
          result.analysis.warnings.push('File identified as malicious demo content')
        }

        result.analysis.confidence += 0.2
      }

    } catch (error) {
      result.analysis.errors.push(`Document analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  private static async analyzeArchiveBasic(fileBuffer: Buffer, result: AdvancedMetadataResult): Promise<void> {
    try {
      const magic = fileBuffer.toString('hex', 0, 4)
      
      if (magic.startsWith('504b')) {
        result.metadata.archive = {
          files: [],
          totalFiles: 0,
          totalSize: result.fileSize,
          compressedSize: result.fileSize,
          compressionRatio: 0,
          isEncrypted: false,
          passwordProtected: false,
          archiveType: 'ZIP',
          version: '2.0'
        }

        result.analysis.insights.push('ZIP archive detected')
        result.analysis.confidence += 0.3
      }

    } catch (error) {
      result.analysis.errors.push(`Archive analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  private static async analyzeEmailBasic(fileBuffer: Buffer, result: AdvancedMetadataResult): Promise<void> {
    try {
      const content = fileBuffer.toString('utf8', 0, Math.min(10000, fileBuffer.length))
      
      result.metadata.email = {
        from: {
          name: 'Unknown',
          email: 'unknown@example.com',
          address: 'unknown@example.com'
        },
        to: [],
        cc: [],
        bcc: [],
        subject: 'No Subject',
        date: new Date(),
        headers: {},
        attachments: [],
        body: {
          text: content,
          html: content,
          textAsHtml: content
        }
      }

      result.analysis.insights.push('Email file analyzed')
      result.analysis.confidence += 0.3

    } catch (error) {
      result.analysis.errors.push(`Email analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  private static async detectAndAnalyzeByContent(fileBuffer: Buffer, result: AdvancedMetadataResult): Promise<void> {
    const magic = fileBuffer.toString('hex', 0, 16)
    const content = fileBuffer.toString('utf8', 0, Math.min(1000, fileBuffer.length))

    // Detect file type by magic numbers
    if (magic.startsWith('ffd8ff')) {
      result.mimeType = 'image/jpeg'
      await this.analyzeImageAdvanced(fileBuffer, result)
    } else if (magic.startsWith('89504e47')) {
      result.mimeType = 'image/png'
      await this.analyzeImageAdvanced(fileBuffer, result)
    } else if (magic.startsWith('25504446')) {
      result.mimeType = 'application/pdf'
      await this.analyzeDocumentBasic(fileBuffer, 'application/pdf', result)
    } else if (magic.startsWith('504b0304')) {
      result.mimeType = 'application/zip'
      await this.analyzeArchiveBasic(fileBuffer, result)
    } else if (magic.startsWith('4d5a')) {
      result.mimeType = 'application/x-msdownload'
      await this.analyzeExecutableBasic(fileBuffer, result)
    }
  }

  private static async analyzeExecutableBasic(fileBuffer: Buffer, result: AdvancedMetadataResult): Promise<void> {
    try {
      const magic = fileBuffer.toString('hex', 0, 4)
      
      if (magic.startsWith('4d5a')) { // PE executable
        result.metadata.executable = {
          type: 'PE',
          architecture: 'x86',
          platform: 'Windows',
          version: '1.0',
          description: 'Windows Executable',
          company: 'Unknown',
          product: 'Unknown',
          originalFilename: result.fileName,
          digitalSignature: {
            signed: false
          }
        }

        result.risk = 'high'
        result.analysis.warnings.push('Executable file detected - requires careful analysis')
        
      } else if (magic.startsWith('504b')) { // APK (Android Package)
        result.metadata.executable = {
          type: 'APK',
          architecture: 'Android',
          platform: 'Android',
          version: '1.0',
          description: 'Android Application Package',
          digitalSignature: {
            signed: false
          }
        }

        result.risk = 'medium'
        result.analysis.warnings.push('Android package detected')
      }

      result.analysis.confidence += 0.3

    } catch (error) {
      result.analysis.errors.push(`Executable analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  // Helper methods for basic analysis

  private static extractHyperlinks(text: string): string[] {
    const urlRegex = /https?:\/\/[^\s<>"]+/gi
    return (text.match(urlRegex) || []).slice(0, 10) // Limit to first 10 URLs
  }

  private static async performBasicSecurityAnalysis(fileBuffer: Buffer, fileName: string, result: AdvancedMetadataResult): Promise<void> {
    try {
      const content = fileBuffer.toString('utf8', 0, Math.min(20000, fileBuffer.length))
      const hex = fileBuffer.toString('hex', 0, Math.min(10000, fileBuffer.length))

      // Basic malware signature detection
      const malwareSignatures = this.detectBasicMalwareSignatures(fileBuffer, content, hex)
      if (malwareSignatures.length > 0) {
        result.metadata.security!.malwareSignatures = malwareSignatures
        result.risk = 'critical'
      }

      // Basic network indicators
      const networkIndicators = this.extractBasicNetworkIndicators(content)
      result.metadata.security!.network = networkIndicators

      // Basic cryptographic analysis
      const cryptoAnalysis = this.analyzeBasicCryptographicContent(content, hex)
      result.metadata.security!.cryptographic = cryptoAnalysis

    } catch (error) {
      result.analysis.errors.push(`Security analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  private static detectBasicMalwareSignatures(fileBuffer: Buffer, content: string, hex: string): string[] {
    const signatures = []

    // Demo malware patterns
    if (content.includes('MALICIOUS DEMO FILE')) signatures.push('Demo Malware Pattern')
    if (content.includes('CRITICAL SECURITY THREAT')) signatures.push('Security Threat Pattern')
    if (content.includes('QUARANTINE IMMEDIATELY')) signatures.push('Quarantine Pattern')

    // Basic signatures
    if (hex.includes('4d5a') && hex.includes('50450000')) signatures.push('PE Executable')
    if (hex.includes('4d444d50')) signatures.push('Windows Memory Dump')

    // Suspicious strings
    if (content.includes('backdoor') || content.includes('trojan')) signatures.push('Malware Keywords')
    if (content.includes('rootkit') || content.includes('keylogger')) signatures.push('Malware Keywords')

    return signatures
  }

  private static extractBasicNetworkIndicators(content: string): any {
    const indicators = {
      urls: [] as string[],
      ips: [] as string[],
      domains: [] as string[],
      ports: [] as number[],
      emailAddresses: [] as string[]
    }

    // Basic URL extraction
    const urlRegex = /https?:\/\/[^\s<>"{}|\\^`\[\]]+/gi
    indicators.urls = [...new Set((content.match(urlRegex) || []))].slice(0, 20)

    // IP addresses
    const ipv4Regex = /\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/g
    indicators.ips = [...new Set((content.match(ipv4Regex) || []))].slice(0, 15)

    // Domain names
    const domainRegex = /\b[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?\.([a-zA-Z]{2,})\b/g
    indicators.domains = [...new Set((content.match(domainRegex) || []))].slice(0, 20)

    // Email addresses
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g
    indicators.emailAddresses = [...new Set((content.match(emailRegex) || []))].slice(0, 15)

    // Ports
    const portRegex = /:([0-9]{1,5})\b/g
    const portMatches = content.match(portRegex) || []
    indicators.ports = [...new Set(
      portMatches
        .map(match => parseInt(match.slice(1)))
        .filter(port => port > 0 && port <= 65535)
    )].slice(0, 10)

    return indicators
  }

  private static analyzeBasicCryptographicContent(content: string, hex: string): any {
    const crypto = {
      algorithms: [] as string[],
      keys: [] as string[],
      certificates: [] as string[]
    }

    // Basic cryptographic algorithms
    const algorithms = ['AES', 'RSA', 'DES', 'SHA1', 'SHA256', 'MD5', 'HMAC', 'ECDSA']
    algorithms.forEach(alg => {
      if (content.toUpperCase().includes(alg)) {
        crypto.algorithms.push(alg)
      }
    })

    // Basic certificate patterns
    if (content.includes('-----BEGIN CERTIFICATE-----')) crypto.certificates.push('X.509 Certificate')
    if (content.includes('-----BEGIN PRIVATE KEY-----')) crypto.keys.push('Private Key')
    if (content.includes('-----BEGIN PUBLIC KEY-----')) crypto.keys.push('Public Key')

    return crypto
  }

  private static calculateConfidenceScore(result: AdvancedMetadataResult): number {
    let confidence = 0.1 // Base confidence

    // Metadata completeness
    if (result.metadata.exif) confidence += 0.2
    if (result.metadata.document) confidence += 0.2
    if (result.metadata.email) confidence += 0.2
    if (result.metadata.archive) confidence += 0.2
    if (result.metadata.executable) confidence += 0.2

    // Analysis depth
    if (result.analysis.insights.length > 0) confidence += 0.1
    if (result.metadata.security?.network?.urls.length > 0) confidence += 0.1
    if (result.metadata.security?.entropy > 0) confidence += 0.1

    // Reduce confidence for errors
    confidence -= result.analysis.errors.length * 0.1

    return Math.max(0.1, Math.min(1.0, confidence))
  }

  private static generateBasicInsightsAndRecommendations(result: AdvancedMetadataResult): void {
    const insights = result.analysis.insights
    const recommendations = result.analysis.recommendations

    // Basic insights generation
    if (result.metadata.security?.entropy > 7.5) {
      insights.push(`High entropy (${result.metadata.security.entropy}) suggests encryption or compression`)
    }

    if (result.metadata.security?.network?.urls.length > 0) {
      insights.push(`File contains ${result.metadata.security.network.urls.length} network indicators`)
    }

    if (result.metadata.security?.malwareSignatures?.length > 0) {
      insights.push(`Malware signatures detected: ${result.metadata.security.malwareSignatures.join(', ')}`)
    }

    // Basic recommendations
    if (result.risk === 'critical') {
      recommendations.push('IMMEDIATE QUARANTINE REQUIRED')
      recommendations.push('Full system scan with updated antivirus')
      recommendations.push('Review all recent file activities')
    } else if (result.risk === 'high') {
      recommendations.push('Manual security review required')
      recommendations.push('Monitor system for suspicious activity')
      recommendations.push('Verify file source and integrity')
    } else if (result.risk === 'medium') {
      recommendations.push('Standard security protocols apply')
      recommendations.push('Monitor for unusual behavior')
      recommendations.push('Verify file authenticity')
    } else {
      recommendations.push('File appears safe for normal use')
      recommendations.push('Regular security monitoring recommended')
    }

    // Specific recommendations based on findings
    if (result.metadata.security?.network?.urls.length > 0) {
      recommendations.push('Verify all network indicators against threat intelligence')
    }

    if (result.metadata.executable) {
      recommendations.push('Run in isolated environment before execution')
    }

    if (result.metadata.email?.attachments?.length > 0) {
      recommendations.push('Scan all email attachments separately')
    }
  }
} 