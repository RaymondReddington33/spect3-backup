// Configuración segura para librerías de metadatos
export class MetadataLibraries {
  private static exifr: any = null
  private static mammoth: any = null
  private static pdfParse: any = null
  private static XLSX: any = null
  private static unzipper: any = null
  private static mailparser: any = null
  private static sharp: any = null
  private static nodeId3: any = null

  // Cargar librerías de manera segura
  static async loadLibraries() {
    try {
      // Cargar exifr para análisis de imágenes
      if (!this.exifr) {
        this.exifr = await import('exifr')
      }
    } catch (error) {
      console.warn('exifr no disponible:', error)
    }

    try {
      // Cargar mammoth para documentos DOCX
      if (!this.mammoth) {
        this.mammoth = await import('mammoth')
      }
    } catch (error) {
      console.warn('mammoth no disponible:', error)
    }

    try {
      // Cargar pdf-parse para PDFs
      if (!this.pdfParse) {
        const pdfParseModule = await import('pdf-parse')
        this.pdfParse = pdfParseModule.default
      }
    } catch (error) {
      console.warn('pdf-parse no disponible:', error)
    }

    try {
      // Cargar xlsx para hojas de cálculo
      if (!this.XLSX) {
        this.XLSX = await import('xlsx')
      }
    } catch (error) {
      console.warn('xlsx no disponible:', error)
    }

    try {
      // Cargar unzipper para archivos comprimidos
      if (!this.unzipper) {
        const unzipperModule = await import('unzipper')
        this.unzipper = unzipperModule.default
      }
    } catch (error) {
      console.warn('unzipper no disponible:', error)
    }

    try {
      // Cargar mailparser para emails
      if (!this.mailparser) {
        const mailparserModule = await import('mailparser')
        this.mailparser = mailparserModule.default
      }
    } catch (error) {
      console.warn('mailparser no disponible:', error)
    }

    try {
      // Cargar sharp para procesamiento de imágenes
      if (!this.sharp) {
        const sharpModule = await import('sharp')
        this.sharp = sharpModule.default
      }
    } catch (error) {
      console.warn('sharp no disponible:', error)
    }

    try {
      // Cargar node-id3 para metadatos de audio
      if (!this.nodeId3) {
        this.nodeId3 = await import('node-id3')
      }
    } catch (error) {
      console.warn('node-id3 no disponible:', error)
    }
  }

  // Getters para acceder a las librerías
  static getExifr() { return this.exifr }
  static getMammoth() { return this.mammoth }
  static getPdfParse() { return this.pdfParse }
  static getXLSX() { return this.XLSX }
  static getUnzipper() { return this.unzipper }
  static getMailparser() { return this.mailparser }
  static getSharp() { return this.sharp }
  static getNodeId3() { return this.nodeId3 }

  // Verificar disponibilidad
  static isExifrAvailable() { return this.exifr !== null }
  static isMammothAvailable() { return this.mammoth !== null }
  static isPdfParseAvailable() { return this.pdfParse !== null }
  static isXLSXAvailable() { return this.XLSX !== null }
  static isUnzipperAvailable() { return this.unzipper !== null }
  static isMailparserAvailable() { return this.mailparser !== null }
  static isSharpAvailable() { return this.sharp !== null }
  static isNodeId3Available() { return this.nodeId3 !== null }
} 