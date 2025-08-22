"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowLeft, 
  Download, 
  Trash2, 
  Eye, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Shield,
  FileText,
  Camera,
  Mail,
  Archive,
  Code,
  Database,
  Calendar,
  Hash,
  Copy,
  ExternalLink,
  Lock,
  Unlock,
  MapPin,
  Settings,
  Info,
  Activity
} from "lucide-react"

interface FileAnalysisResult {
  fileName: string
  fileSize: number
  fileType: string
  mimeType: string
  hash: {
    md5: string
    sha256: string
  }
  risk: 'low' | 'medium' | 'high'
  metadata: {
    basic: {
      created?: Date
      modified?: Date
      accessed?: Date
    }
    exif?: {
      camera?: string
      gps?: {
        latitude?: number
        longitude?: number
      }
      software?: string
      description?: string
    }
    document?: {
      title?: string
      author?: string
      subject?: string
      keywords?: string[]
      pages?: number
      version?: string
    }
    email?: {
      from?: string
      to?: string[]
      subject?: string
      date?: Date
      headers?: Record<string, string>
    }
    archive?: {
      files?: string[]
      compressedSize?: number
      uncompressedSize?: number
    }
    security?: {
      isEncrypted?: boolean
      hasPassword?: boolean
      suspiciousPatterns?: string[]
    }
  }
  analysis: {
    duration: number
    errors: string[]
    warnings: string[]
  }
}

interface AnalysisFullViewProps {
  result: FileAnalysisResult
  onClose: () => void
  onExport: () => void
  onRemove: () => void
  onViewAdvancedMetadata?: () => void
}

const getFileIcon = (fileType: string) => {
  const type = fileType.toLowerCase()
  if (type.includes('image') || type.includes('jpg') || type.includes('png')) return Camera
  if (type.includes('pdf') || type.includes('doc')) return FileText
  if (type.includes('zip') || type.includes('rar')) return Archive
  if (type.includes('exe') || type.includes('apk')) return Code
  if (type.includes('eml') || type.includes('pst')) return Mail
  if (type.includes('db') || type.includes('sql')) return Database
  return FileText
}

const getRiskColor = (risk: string) => {
  switch (risk.toLowerCase()) {
    case 'high':
      return 'bg-red-500/20 text-red-400 border-red-500/30'
    case 'medium':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
    case 'low':
      return 'bg-green-500/20 text-green-400 border-green-500/30'
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }
}

const getRiskIcon = (risk: string) => {
  switch (risk.toLowerCase()) {
    case 'high':
      return <AlertTriangle className="w-4 h-4" />
    case 'medium':
      return <Clock className="w-4 h-4" />
    case 'low':
      return <CheckCircle className="w-4 h-4" />
    default:
      return <Shield className="w-4 h-4" />
  }
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const formatDate = (date?: Date): string => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text)
}

export function AnalysisFullView({ result, onClose, onExport, onRemove, onViewAdvancedMetadata }: AnalysisFullViewProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const FileIcon = getFileIcon(result.fileType)

  return (
    <div className="fixed inset-0 bg-background z-50 overflow-y-auto">
      {/* Top Navigation Bar */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border/50 z-10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al Archivo
            </Button>
            
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                <FileIcon className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <h1 className="text-lg font-semibold vibrancy-label truncate max-w-md">
                  {result.fileName}
                </h1>
                <p className="text-sm vibrancy-secondary-label">
                  {formatFileSize(result.fileSize)} • {result.fileType.toUpperCase()}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge className={`${getRiskColor(result.risk)}`}>
              {getRiskIcon(result.risk)}
              <span className="ml-1">{result.risk.toUpperCase()}</span>
            </Badge>
            
            <Button
              size="sm"
              onClick={() => {
                if (onViewAdvancedMetadata) {
                  onViewAdvancedMetadata()
                } else {
                  console.log('onViewAdvancedMetadata not provided')
                }
              }}
              className="bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 text-blue-400 px-3 py-1 text-sm"
              title="Advanced Metadata Analysis"
            >
              <Database className="w-4 h-4 mr-2" />
              Advanced
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={onExport}
              className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
            >
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={onRemove}
              className="border-red-500/30 text-red-400 hover:bg-red-500/10"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Eliminar
            </Button>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="px-4 pb-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5 bg-background/50">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Resumen
              </TabsTrigger>
              <TabsTrigger value="metadata" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Metadatos
              </TabsTrigger>
              <TabsTrigger value="security" className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Seguridad
              </TabsTrigger>
              <TabsTrigger value="technical" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Técnico
              </TabsTrigger>
              <TabsTrigger value="timeline" className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Timeline
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 max-w-7xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          
          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* File Information */}
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Información del Archivo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Nombre</p>
                      <p className="font-mono text-sm vibrancy-label">{result.fileName}</p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Tamaño</p>
                      <p className="font-mono text-sm vibrancy-label">{formatFileSize(result.fileSize)}</p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Tipo</p>
                      <p className="font-mono text-sm vibrancy-label">{result.fileType.toUpperCase()}</p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">MIME Type</p>
                      <p className="font-mono text-sm vibrancy-label">{result.mimeType}</p>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <p className="text-sm vibrancy-secondary-label mb-2">Hashes</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono bg-yellow-500/10 px-2 py-1 rounded">MD5</span>
                        <span className="font-mono text-xs vibrancy-label">{result.hash.md5}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(result.hash.md5)}
                          className="h-6 w-6 p-0"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono bg-yellow-500/10 px-2 py-1 rounded">SHA256</span>
                        <span className="font-mono text-xs vibrancy-label">{result.hash.sha256}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(result.hash.sha256)}
                          className="h-6 w-6 p-0"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Risk Assessment */}
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Evaluación de Riesgo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Badge className={`${getRiskColor(result.risk)} text-lg px-4 py-2`}>
                      {getRiskIcon(result.risk)}
                      <span className="ml-2">{result.risk.toUpperCase()}</span>
                    </Badge>
                  </div>
                  
                  <Separator />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Duración del Análisis</p>
                      <p className="font-mono text-sm vibrancy-label">{result.analysis.duration}ms</p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Advertencias</p>
                      <p className="font-mono text-sm vibrancy-label">{result.analysis.warnings.length}</p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Errores</p>
                      <p className="font-mono text-sm vibrancy-label">{result.analysis.errors.length}</p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Encriptado</p>
                      <p className="font-mono text-sm vibrancy-label">
                        {result.metadata.security?.isEncrypted ? 'Sí' : 'No'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Warnings and Errors */}
            {(result.analysis.warnings.length > 0 || result.analysis.errors.length > 0) && (
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Alertas y Errores
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {result.analysis.warnings.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold vibrancy-label mb-2 text-yellow-400">
                        Advertencias ({result.analysis.warnings.length})
                      </h4>
                      <div className="space-y-2">
                        {result.analysis.warnings.map((warning, index) => (
                          <div key={index} className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                            <p className="text-sm vibrancy-label">{warning}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {result.analysis.errors.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold vibrancy-label mb-2 text-red-400">
                        Errores ({result.analysis.errors.length})
                      </h4>
                      <div className="space-y-2">
                        {result.analysis.errors.map((error, index) => (
                          <div key={index} className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                            <p className="text-sm vibrancy-label">{error}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Metadata Tab */}
          <TabsContent value="metadata" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Metadata */}
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Metadatos Básicos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Fecha de Creación</p>
                      <p className="font-mono text-sm vibrancy-label">
                        {formatDate(result.metadata.basic.created)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Última Modificación</p>
                      <p className="font-mono text-sm vibrancy-label">
                        {formatDate(result.metadata.basic.modified)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Último Acceso</p>
                      <p className="font-mono text-sm vibrancy-label">
                        {formatDate(result.metadata.basic.accessed)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* EXIF Data */}
              {result.metadata.exif && (
                <Card className="liquid-glass-thin">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Camera className="w-5 h-5" />
                      Datos EXIF
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {result.metadata.exif.camera && typeof result.metadata.exif.camera === 'object' && (
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Camera:</span>
                        <p className="font-mono text-sm vibrancy-label">
                          {result.metadata.exif.camera.make && typeof result.metadata.exif.camera.make === 'string' ? result.metadata.exif.camera.make : ''}
                          {result.metadata.exif.camera.model && typeof result.metadata.exif.camera.model === 'string' ? ` ${result.metadata.exif.camera.model}` : ''}
                        </p>
                      </div>
                    )}
                    {result.metadata.exif.software && typeof result.metadata.exif.software === 'string' && (
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Software:</span>
                        <p className="font-mono text-sm vibrancy-label">{result.metadata.exif.software}</p>
                      </div>
                    )}
                    {result.metadata.exif.description && typeof result.metadata.exif.description === 'string' && (
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Description:</span>
                        <p className="font-mono text-sm vibrancy-label">{result.metadata.exif.description}</p>
                      </div>
                    )}
                    {result.metadata.exif.gps && (
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">GPS:</span>
                        <p className="font-mono text-sm vibrancy-label">
                          {typeof result.metadata.exif.gps.latitude === 'string' || typeof result.metadata.exif.gps.latitude === 'number' ? result.metadata.exif.gps.latitude : 'N/A'}, {typeof result.metadata.exif.gps.longitude === 'string' || typeof result.metadata.exif.gps.longitude === 'number' ? result.metadata.exif.gps.longitude : 'N/A'}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Document Metadata */}
              {result.metadata.document && (
                <Card className="liquid-glass-thin">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Metadatos del Documento
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {result.metadata.document.title && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Título</p>
                        <p className="font-mono text-sm vibrancy-label">{result.metadata.document.title}</p>
                      </div>
                    )}
                    {result.metadata.document.author && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Autor</p>
                        <p className="font-mono text-sm vibrancy-label">{result.metadata.document.author}</p>
                      </div>
                    )}
                    {result.metadata.document.subject && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Asunto</p>
                        <p className="font-mono text-sm vibrancy-label">{result.metadata.document.subject}</p>
                      </div>
                    )}
                    {result.metadata.document.pages && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Páginas</p>
                        <p className="font-mono text-sm vibrancy-label">{result.metadata.document.pages}</p>
                      </div>
                    )}
                    {result.metadata.document.keywords && result.metadata.document.keywords.length > 0 && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Palabras Clave</p>
                        <div className="flex flex-wrap gap-1">
                          {result.metadata.document.keywords.map((keyword, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Email Metadata */}
              {result.metadata.email && (
                <Card className="liquid-glass-thin">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mail className="w-5 h-5" />
                      Metadatos del Email
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {result.metadata.email.from && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">De</p>
                        <p className="font-mono text-sm vibrancy-label">{result.metadata.email.from}</p>
                      </div>
                    )}
                    {result.metadata.email.to && result.metadata.email.to.length > 0 && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Para</p>
                        <div className="space-y-1">
                          {result.metadata.email.to.map((recipient, index) => (
                            <p key={index} className="font-mono text-sm vibrancy-label">{recipient}</p>
                          ))}
                        </div>
                      </div>
                    )}
                    {result.metadata.email.subject && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Asunto</p>
                        <p className="font-mono text-sm vibrancy-label">{result.metadata.email.subject}</p>
                      </div>
                    )}
                    {result.metadata.email.date && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Fecha</p>
                        <p className="font-mono text-sm vibrancy-label">{formatDate(result.metadata.email.date)}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Security Analysis */}
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Análisis de Seguridad
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      {result.metadata.security?.isEncrypted ? (
                        <Lock className="w-4 h-4 text-red-400" />
                      ) : (
                        <Unlock className="w-4 h-4 text-green-400" />
                      )}
                      <span className="text-sm vibrancy-label">
                        {result.metadata.security?.isEncrypted ? 'Encriptado' : 'No Encriptado'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {result.metadata.security?.hasPassword ? (
                        <Lock className="w-4 h-4 text-red-400" />
                      ) : (
                        <Unlock className="w-4 h-4 text-green-400" />
                      )}
                      <span className="text-sm vibrancy-label">
                        {result.metadata.security?.hasPassword ? 'Con Contraseña' : 'Sin Contraseña'}
                      </span>
                    </div>
                  </div>
                  
                  {result.metadata.security?.suspiciousPatterns && result.metadata.security.suspiciousPatterns.length > 0 && (
                    <div>
                      <p className="text-sm vibrancy-secondary-label mb-2">Patrones Sospechosos</p>
                      <div className="space-y-2">
                        {result.metadata.security.suspiciousPatterns.map((pattern, index) => (
                          <div key={index} className="p-2 rounded-lg bg-red-500/10 border border-red-500/20">
                            <p className="font-mono text-sm vibrancy-label">{pattern}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Risk Indicators */}
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Indicadores de Riesgo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-label">Nivel de Riesgo</span>
                      <Badge className={getRiskColor(result.risk)}>
                        {getRiskIcon(result.risk)}
                        <span className="ml-1">{result.risk.toUpperCase()}</span>
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-label">Advertencias</span>
                      <Badge variant="outline" className="text-yellow-400 border-yellow-500/30">
                        {result.analysis.warnings.length}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-label">Errores</span>
                      <Badge variant="outline" className="text-red-400 border-red-500/30">
                        {result.analysis.errors.length}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-label">Encriptación</span>
                      <Badge variant="outline" className={result.metadata.security?.isEncrypted ? "text-red-400 border-red-500/30" : "text-green-400 border-green-500/30"}>
                        {result.metadata.security?.isEncrypted ? "Sí" : "No"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Technical Tab */}
          <TabsContent value="technical" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Technical Details */}
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Detalles Técnicos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Tamaño en Bytes</p>
                      <p className="font-mono text-sm vibrancy-label">{result.fileSize.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Tipo MIME</p>
                      <p className="font-mono text-sm vibrancy-label">{result.mimeType}</p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Duración Análisis</p>
                      <p className="font-mono text-sm vibrancy-label">{result.analysis.duration}ms</p>
                    </div>
                    <div>
                      <p className="text-sm vibrancy-secondary-label">Extensión</p>
                      <p className="font-mono text-sm vibrancy-label">{result.fileType.toUpperCase()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Archive Information */}
              {result.metadata.archive && (
                <Card className="liquid-glass-thin">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Archive className="w-5 h-5" />
                      Información del Archivo
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {result.metadata.archive.compressedSize && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Tamaño Comprimido</p>
                        <p className="font-mono text-sm vibrancy-label">
                          {formatFileSize(result.metadata.archive.compressedSize)}
                        </p>
                      </div>
                    )}
                    {result.metadata.archive.uncompressedSize && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Tamaño Descomprimido</p>
                        <p className="font-mono text-sm vibrancy-label">
                          {formatFileSize(result.metadata.archive.uncompressedSize)}
                        </p>
                      </div>
                    )}
                    {result.metadata.archive.files && result.metadata.archive.files.length > 0 && (
                      <div>
                        <p className="text-sm vibrancy-secondary-label">Archivos Contenidos</p>
                        <div className="max-h-32 overflow-y-auto space-y-1">
                          {result.metadata.archive.files.map((file, index) => (
                            <p key={index} className="font-mono text-xs vibrancy-label">{file}</p>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Timeline Tab */}
          <TabsContent value="timeline" className="space-y-6">
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Timeline del Archivo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <div>
                      <p className="text-sm font-semibold vibrancy-label">Creación</p>
                      <p className="text-sm vibrancy-secondary-label">
                        {formatDate(result.metadata.basic.created)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <div>
                      <p className="text-sm font-semibold vibrancy-label">Última Modificación</p>
                      <p className="text-sm vibrancy-secondary-label">
                        {formatDate(result.metadata.basic.modified)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div>
                      <p className="text-sm font-semibold vibrancy-label">Último Acceso</p>
                      <p className="text-sm vibrancy-secondary-label">
                        {formatDate(result.metadata.basic.accessed)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                    <div>
                      <p className="text-sm font-semibold vibrancy-label">Análisis Realizado</p>
                      <p className="text-sm vibrancy-secondary-label">
                        {formatDate(new Date())}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
} 