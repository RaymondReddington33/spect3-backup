export interface FileAnalysisResult {
  fileName: string
  fileSize: number
  fileType: string
  mimeType: string
  hash: {
    md5: string
    sha256: string
    sha1?: string
    crc32?: string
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
    insights?: string[]
    recommendations?: string[]
    confidence?: number
  }
  id?: string
  createdAt?: string
} 