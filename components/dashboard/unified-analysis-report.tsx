"use client"

import React, { useState } from 'react'
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Shield,
  Download,
  Trash2,
  X,
  FileText,
  Camera,
  Database,
  Mail,
  Archive,
  Lock,
  Hash,
  Calendar,
  User,
  Monitor,
  Globe,
  MapPin,
  Settings,
  Info,
  Eye,
  Search,
  BarChart3,
  Activity,
  Zap,
  Target,
  AlertCircle,
  CheckSquare,
  FileWarning,
  Network,
  HardDrive,
  Cpu,
  HardDriveIcon,
  FileCode,
  FileImage,
  FileVideo,
  FileAudio,
  FileArchive,
  FileSpreadsheet,
  Code
} from 'lucide-react'
import { FileAnalysisResult } from '@/types/analysis'

interface UnifiedAnalysisReportProps {
  result: FileAnalysisResult
  onClose: () => void
  onExport: () => void
  onRemove: () => void
}

export function UnifiedAnalysisReport({ 
  result, 
  onClose, 
  onExport, 
  onRemove 
}: UnifiedAnalysisReportProps) {
  const [activeTab, setActiveTab] = useState("overview")

  const getRiskColor = (risk?: string) => {
    if (!risk) return 'bg-gray-500 text-white'
    
    switch (risk.toLowerCase()) {
      case 'critical':
        return 'bg-red-600 text-white'
      case 'high':
        return 'bg-red-500 text-white'
      case 'medium':
        return 'bg-yellow-500 text-white'
      case 'low':
        return 'bg-green-500 text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  const getRiskIcon = (risk?: string) => {
    if (!risk) return <Shield className="w-4 h-4" />
    
    switch (risk.toLowerCase()) {
      case 'critical':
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

  const getFileIcon = (mimeType: string) => {
    if (mimeType.includes('image')) return <FileImage className="w-5 h-5" />
    if (mimeType.includes('video')) return <FileVideo className="w-5 h-5" />
    if (mimeType.includes('audio')) return <FileAudio className="w-5 h-5" />
    if (mimeType.includes('zip') || mimeType.includes('rar')) return <FileArchive className="w-5 h-5" />
    if (mimeType.includes('spreadsheet')) return <FileSpreadsheet className="w-5 h-5" />
    if (mimeType.includes('presentation')) return <FileText className="w-5 h-5" />
    if (mimeType.includes('pdf')) return <FileText className="w-5 h-5" />
    if (mimeType.includes('text')) return <FileText className="w-5 h-5" />
    return <FileCode className="w-5 h-5" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background border border-border rounded-lg shadow-2xl w-full max-w-7xl h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {getFileIcon(result.mimeType)}
              <div>
                <h2 className="text-xl font-bold vibrancy-label">{result.fileName}</h2>
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(result.fileSize)} • {result.mimeType}
                </p>
              </div>
            </div>
            <Badge className={getRiskColor(result.risk)}>
              {getRiskIcon(result.risk)}
              <span className="ml-1">{result.risk ? result.risk.toUpperCase() : 'UNKNOWN'}</span>
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={onExport}
              className="bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/30 text-yellow-400"
            >
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onRemove}
              className="border-red-500/30 text-red-400 hover:bg-red-500/10"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Eliminar
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onClose}
              className="border-border"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <div className="px-6 pt-4">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="overview" className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Resumen
                </TabsTrigger>
                <TabsTrigger value="basic" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Básico
                </TabsTrigger>
                <TabsTrigger value="advanced" className="flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Avanzado
                </TabsTrigger>
                <TabsTrigger value="security" className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Seguridad
                </TabsTrigger>
                <TabsTrigger value="insights" className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Insights
                </TabsTrigger>
                <TabsTrigger value="raw" className="flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Raw Data
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* File Info Card */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Información del Archivo
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Nombre:</span>
                        <span className="text-sm font-medium">{result.fileName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Tamaño:</span>
                        <span className="text-sm font-medium">{formatFileSize(result.fileSize)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Tipo:</span>
                        <span className="text-sm font-medium">{result.mimeType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Análisis:</span>
                        <span className="text-sm font-medium">{formatDate(result.createdAt || new Date())}</span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Risk Assessment Card */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" />
                        Evaluación de Riesgo
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge className={getRiskColor(result.risk)}>
                          {getRiskIcon(result.risk)}
                          <span className="ml-1">{result.risk ? result.risk.toUpperCase() : 'UNKNOWN'}</span>
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Confianza: {Math.round((result.analysis?.confidence || 0) * 100)}%
                      </div>
                      {result.analysis?.insights && result.analysis.insights.length > 0 && (
                        <div className="text-sm">
                          <div className="font-medium mb-1">Insights:</div>
                          <ul className="text-xs space-y-1">
                            {result.analysis.insights.slice(0, 3).map((insight, index) => (
                              <li key={index} className="flex items-start gap-1">
                                <span className="text-blue-400 mt-1">•</span>
                                <span>{insight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Quick Stats Card */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <BarChart3 className="w-5 h-5" />
                        Estadísticas Rápidas
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="text-center p-2 bg-blue-500/10 rounded">
                          <div className="text-lg font-bold text-blue-400">
                            {result.metadata?.exif ? 'Sí' : 'No'}
                          </div>
                          <div className="text-xs text-muted-foreground">EXIF</div>
                        </div>
                        <div className="text-center p-2 bg-green-500/10 rounded">
                          <div className="text-lg font-bold text-green-400">
                            {result.metadata?.document ? 'Sí' : 'No'}
                          </div>
                          <div className="text-xs text-muted-foreground">Documento</div>
                        </div>
                        <div className="text-center p-2 bg-purple-500/10 rounded">
                          <div className="text-lg font-bold text-purple-400">
                            {result.metadata?.email ? 'Sí' : 'No'}
                          </div>
                          <div className="text-xs text-muted-foreground">Email</div>
                        </div>
                        <div className="text-center p-2 bg-orange-500/10 rounded">
                          <div className="text-lg font-bold text-orange-400">
                            {result.metadata?.archive ? 'Sí' : 'No'}
                          </div>
                          <div className="text-xs text-muted-foreground">Archivo</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Actividad Reciente
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-green-500/5 border border-green-500/20 rounded">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <div>
                          <div className="text-sm font-medium">Análisis completado</div>
                          <div className="text-xs text-muted-foreground">{formatDate(result.createdAt || new Date())}</div>
                        </div>
                      </div>
                      {result.analysis?.warnings && result.analysis.warnings.length > 0 && (
                        <div className="flex items-center gap-3 p-3 bg-yellow-500/5 border border-yellow-500/20 rounded">
                          <AlertCircle className="w-4 h-4 text-yellow-400" />
                          <div>
                            <div className="text-sm font-medium">Advertencias detectadas</div>
                            <div className="text-xs text-muted-foreground">{result.analysis.warnings.length} advertencias</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Basic Analysis Tab */}
              <TabsContent value="basic" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Basic File Info */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Información Básica
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Nombre:</span>
                        <span className="text-sm font-medium">{result.fileName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Tamaño:</span>
                        <span className="text-sm font-medium">{formatFileSize(result.fileSize)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Tipo MIME:</span>
                        <span className="text-sm font-medium">{result.mimeType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Fecha de análisis:</span>
                        <span className="text-sm font-medium">{formatDate(result.createdAt || new Date())}</span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Hash Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Hash className="w-5 h-5" />
                        Hashes
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {result.hash?.md5 && (
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">MD5:</div>
                          <div className="text-xs font-mono bg-muted p-2 rounded break-all">
                            {result.hash.md5}
                          </div>
                        </div>
                      )}
                      {result.hash?.sha256 && (
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">SHA256:</div>
                          <div className="text-xs font-mono bg-muted p-2 rounded break-all">
                            {result.hash.sha256}
                          </div>
                        </div>
                      )}
                      {result.hash?.crc32 && (
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">CRC32:</div>
                          <div className="text-xs font-mono bg-muted p-2 rounded">
                            {result.hash.crc32}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Basic Metadata */}
                {result.metadata && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Database className="w-5 h-5" />
                        Metadatos Básicos
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {result.metadata.exif && (
                          <div className="space-y-2">
                            <h4 className="font-semibold flex items-center gap-2">
                              <Camera className="w-4 h-4" />
                              EXIF
                            </h4>
                            <div className="text-sm space-y-1">
                              {result.metadata.exif.camera && typeof result.metadata.exif.camera === 'object' && (
                                <div>
                                  <span className="text-muted-foreground">Cámara:</span>
                                  <span className="ml-2">
                                    {result.metadata.exif.camera.make && typeof result.metadata.exif.camera.make === 'string' ? result.metadata.exif.camera.make : ''}
                                    {result.metadata.exif.camera.model && typeof result.metadata.exif.camera.model === 'string' ? ` ${result.metadata.exif.camera.model}` : ''}
                                  </span>
                                </div>
                              )}
                              {result.metadata.exif.camera?.software && typeof result.metadata.exif.camera.software === 'string' && (
                                <div>
                                  <span className="text-muted-foreground">Software:</span>
                                  <span className="ml-2">{result.metadata.exif.camera.software}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {result.metadata.document && (
                          <div className="space-y-2">
                            <h4 className="font-semibold flex items-center gap-2">
                              <FileText className="w-4 h-4" />
                              Documento
                            </h4>
                            <div className="text-sm space-y-1">
                              {result.metadata.document.title && typeof result.metadata.document.title === 'string' && (
                                <div>
                                  <span className="text-muted-foreground">Título:</span>
                                  <span className="ml-2">{result.metadata.document.title}</span>
                                </div>
                              )}
                              {result.metadata.document.author && typeof result.metadata.document.author === 'string' && (
                                <div>
                                  <span className="text-muted-foreground">Autor:</span>
                                  <span className="ml-2">{result.metadata.document.author}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {result.metadata.email && (
                          <div className="space-y-2">
                            <h4 className="font-semibold flex items-center gap-2">
                              <Mail className="w-4 h-4" />
                              Email
                            </h4>
                            <div className="text-sm space-y-1">
                              {result.metadata.email.from && typeof result.metadata.email.from === 'object' && result.metadata.email.from.email && (
                                <div>
                                  <span className="text-muted-foreground">De:</span>
                                  <span className="ml-2">{result.metadata.email.from.email}</span>
                                </div>
                              )}
                              {result.metadata.email.subject && typeof result.metadata.email.subject === 'string' && (
                                <div>
                                  <span className="text-muted-foreground">Asunto:</span>
                                  <span className="ml-2">{result.metadata.email.subject}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Advanced Analysis Tab */}
              <TabsContent value="advanced" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Advanced EXIF */}
                  {result.metadata?.exif && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Camera className="w-5 h-5" />
                          Análisis EXIF Avanzado
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {result.metadata.exif.camera && typeof result.metadata.exif.camera === 'object' && (
                          <div className="space-y-3">
                            <h5 className="font-medium text-sm">Información de Cámara</h5>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              {result.metadata.exif.camera.make && typeof result.metadata.exif.camera.make === 'string' && (
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Fabricante:</span>
                                  <span>{result.metadata.exif.camera.make}</span>
                                </div>
                              )}
                              {result.metadata.exif.camera.model && typeof result.metadata.exif.camera.model === 'string' && (
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Modelo:</span>
                                  <span>{result.metadata.exif.camera.model}</span>
                                </div>
                              )}
                              {result.metadata.exif.camera?.software && typeof result.metadata.exif.camera.software === 'string' && (
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Software:</span>
                                  <span>{result.metadata.exif.camera.software}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {result.metadata.exif.gps && (
                          <div className="space-y-3">
                            <h5 className="font-medium text-sm">Datos GPS</h5>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Latitud:</span>
                                <span>{result.metadata.exif.gps.latitude}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Longitud:</span>
                                <span>{result.metadata.exif.gps.longitude}</span>
                              </div>
                              {result.metadata.exif.gps.altitude && (
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Altitud:</span>
                                  <span>{result.metadata.exif.gps.altitude}m</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {result.metadata.exif.technical && (
                          <div className="space-y-3">
                            <h5 className="font-medium text-sm">Datos Técnicos</h5>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              {result.metadata.exif.technical.iso && (
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">ISO:</span>
                                  <span>{result.metadata.exif.technical.iso}</span>
                                </div>
                              )}
                              {result.metadata.exif.technical.exposureTime && (
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Exposición:</span>
                                  <span>{result.metadata.exif.technical.exposureTime}s</span>
                                </div>
                              )}
                              {result.metadata.exif.technical.fNumber && (
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">F-Number:</span>
                                  <span>f/{result.metadata.exif.technical.fNumber}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )}

                  {/* Advanced Document Analysis */}
                  {result.metadata?.document && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <FileText className="w-5 h-5" />
                          Análisis de Documento Avanzado
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          {result.metadata.document.title && typeof result.metadata.document.title === 'string' && (
                            <div>
                              <div className="text-sm text-muted-foreground mb-1">Título</div>
                              <div className="text-sm font-medium">{result.metadata.document.title}</div>
                            </div>
                          )}
                          {result.metadata.document.author && typeof result.metadata.document.author === 'string' && (
                            <div>
                              <div className="text-sm text-muted-foreground mb-1">Autor</div>
                              <div className="text-sm font-medium">{result.metadata.document.author}</div>
                            </div>
                          )}
                          {result.metadata.document.subject && (
                            <div>
                              <div className="text-sm text-muted-foreground mb-1">Asunto</div>
                              <div className="text-sm font-medium">{result.metadata.document.subject}</div>
                            </div>
                          )}
                          {result.metadata.document.keywords && (
                            <div>
                              <div className="text-sm text-muted-foreground mb-1">Palabras clave</div>
                              <div className="text-sm font-medium">{result.metadata.document.keywords}</div>
                            </div>
                          )}
                        </div>

                        {result.metadata.document.pages && (
                          <div className="pt-2 border-t">
                            <div className="text-sm text-muted-foreground mb-1">Páginas</div>
                            <div className="text-sm font-medium">{result.metadata.document.pages}</div>
                          </div>
                        )}

                        {result.metadata.document.wordCount && (
                          <div className="pt-2 border-t">
                            <div className="text-sm text-muted-foreground mb-1">Palabras</div>
                            <div className="text-sm font-medium">{result.metadata.document.wordCount.toLocaleString()}</div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )}
                </div>

                {/* Advanced Email Analysis */}
                {result.metadata?.email && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Mail className="w-5 h-5" />
                        Análisis de Email Avanzado
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {result.metadata.email.from && typeof result.metadata.email.from === 'object' && result.metadata.email.from.email && (
                          <div>
                            <div className="text-sm text-muted-foreground mb-1">Remitente</div>
                            <div className="text-sm font-medium">{result.metadata.email.from.email}</div>
                            {result.metadata.email.from.name && (
                              <div className="text-xs text-muted-foreground">{result.metadata.email.from.name}</div>
                            )}
                          </div>
                        )}
                        {result.metadata.email.to && Array.isArray(result.metadata.email.to) && (
                          <div>
                            <div className="text-sm text-muted-foreground mb-1">Destinatarios</div>
                            <div className="text-sm font-medium">
                              {result.metadata.email.to.map((recipient, index) => (
                                <div key={index}>
                                  {typeof recipient === 'string' ? recipient : 
                                   typeof recipient === 'object' && recipient.email ? recipient.email : 
                                   'Destinatario desconocido'}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        {result.metadata.email.subject && typeof result.metadata.email.subject === 'string' && (
                          <div>
                            <div className="text-sm text-muted-foreground mb-1">Asunto</div>
                            <div className="text-sm font-medium">{result.metadata.email.subject}</div>
                          </div>
                        )}
                        {result.metadata.email.date && (
                          <div>
                            <div className="text-sm text-muted-foreground mb-1">Fecha</div>
                            <div className="text-sm font-medium">{formatDate(result.metadata.email.date)}</div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Security Analysis Tab */}
              <TabsContent value="security" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Security Assessment */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Shield className="w-5 h-5" />
                        Evaluación de Seguridad
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Badge className={getRiskColor(result.risk)}>
                          {getRiskIcon(result.risk)}
                          <span className="ml-1">{result.risk ? result.risk.toUpperCase() : 'UNKNOWN'}</span>
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          Nivel de confianza: {Math.round((result.analysis?.confidence || 0) * 100)}%
                        </span>
                      </div>

                      {result.analysis?.warnings && result.analysis.warnings.length > 0 && (
                        <div className="space-y-2">
                          <h5 className="font-medium text-sm text-yellow-400">Advertencias</h5>
                          <div className="space-y-1">
                            {result.analysis.warnings.map((warning, index) => (
                              <div key={index} className="text-sm p-2 bg-yellow-500/10 border border-yellow-500/20 rounded">
                                {warning}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {result.analysis?.errors && result.analysis.errors.length > 0 && (
                        <div className="space-y-2">
                          <h5 className="font-medium text-sm text-red-400">Errores</h5>
                          <div className="space-y-1">
                            {result.analysis.errors.map((error, index) => (
                              <div key={index} className="text-sm p-2 bg-red-500/10 border border-red-500/20 rounded">
                                {error}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Security Indicators */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Target className="w-5 h-5" />
                        Indicadores de Seguridad
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-green-500/10 border border-green-500/20 rounded">
                          <div className="text-lg font-bold text-green-400">
                            {result.metadata?.security?.entropy ? 'Alto' : 'Normal'}
                          </div>
                          <div className="text-xs text-muted-foreground">Entropía</div>
                        </div>
                        <div className="text-center p-3 bg-blue-500/10 border border-blue-500/20 rounded">
                          <div className="text-lg font-bold text-blue-400">
                            {result.metadata?.security?.obfuscation ? 'Detectado' : 'No'}
                          </div>
                          <div className="text-xs text-muted-foreground">Ofuscación</div>
                        </div>
                        <div className="text-center p-3 bg-purple-500/10 border border-purple-500/20 rounded">
                          <div className="text-lg font-bold text-purple-400">
                            {result.metadata?.security?.steganography ? 'Posible' : 'No'}
                          </div>
                          <div className="text-xs text-muted-foreground">Esteganografía</div>
                        </div>
                        <div className="text-center p-3 bg-orange-500/10 border border-orange-500/20 rounded">
                          <div className="text-lg font-bold text-orange-400">
                            {result.metadata?.security?.suspiciousPatterns && result.metadata.security.suspiciousPatterns.length > 0 ? 'Sí' : 'No'}
                          </div>
                          <div className="text-xs text-muted-foreground">Patrones Sospechosos</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Malware Analysis */}
                {result.metadata?.security && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" />
                        Análisis de Malware
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {result.metadata.security.malwareSignatures && result.metadata.security.malwareSignatures.length > 0 ? (
                        <div className="space-y-2">
                          <h5 className="font-medium text-sm text-red-400">Firmas de Malware Detectadas</h5>
                          <div className="space-y-1">
                            {result.metadata.security.malwareSignatures.map((signature, index) => (
                              <div key={index} className="text-sm p-2 bg-red-500/10 border border-red-500/20 rounded">
                                {signature}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="text-center p-4 bg-green-500/10 border border-green-500/20 rounded">
                          <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                          <div className="text-sm font-medium">No se detectaron firmas de malware</div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Insights Tab */}
              <TabsContent value="insights" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Analysis Insights */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <BarChart3 className="w-5 h-5" />
                        Insights del Análisis
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {result.analysis?.insights && result.analysis.insights.length > 0 ? (
                        <div className="space-y-3">
                          {result.analysis.insights.map((insight, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 bg-blue-500/5 border border-blue-500/20 rounded">
                              <Info className="w-4 h-4 text-blue-400 mt-0.5" />
                              <div className="text-sm">{insight}</div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center p-4 text-muted-foreground">
                          No hay insights disponibles
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* File Statistics */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Activity className="w-5 h-5" />
                        Estadísticas del Archivo
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-blue-500/10 border border-blue-500/20 rounded">
                          <div className="text-lg font-bold text-blue-400">
                            {formatFileSize(result.fileSize)}
                          </div>
                          <div className="text-xs text-muted-foreground">Tamaño</div>
                        </div>
                        <div className="text-center p-3 bg-green-500/10 border border-green-500/20 rounded">
                          <div className="text-lg font-bold text-green-400">
                            {result.mimeType.split('/')[1]?.toUpperCase() || 'UNKNOWN'}
                          </div>
                          <div className="text-xs text-muted-foreground">Tipo</div>
                        </div>
                        <div className="text-center p-3 bg-purple-500/10 border border-purple-500/20 rounded">
                          <div className="text-lg font-bold text-purple-400">
                            {Math.round((result.analysis?.confidence || 0) * 100)}%
                          </div>
                          <div className="text-xs text-muted-foreground">Confianza</div>
                        </div>
                        <div className="text-center p-3 bg-orange-500/10 border border-orange-500/20 rounded">
                          <div className="text-lg font-bold text-orange-400">
                            {result.analysis?.insights?.length || 0}
                          </div>
                          <div className="text-xs text-muted-foreground">Insights</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recommendations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      Recomendaciones
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {result.risk === 'critical' || result.risk === 'high' ? (
                        <div className="flex items-start gap-3 p-3 bg-red-500/5 border border-red-500/20 rounded">
                          <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />
                          <div>
                            <div className="text-sm font-medium text-red-400">Alto Riesgo Detectado</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              Se recomienda revisar cuidadosamente este archivo antes de abrirlo. 
                              Considere ejecutarlo en un entorno aislado.
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start gap-3 p-3 bg-green-500/5 border border-green-500/20 rounded">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <div>
                            <div className="text-sm font-medium text-green-400">Archivo Seguro</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              Este archivo parece ser seguro. Puede proceder con confianza.
                            </div>
                          </div>
                        </div>
                      )}

                      {result.metadata?.exif?.gps && (
                        <div className="flex items-start gap-3 p-3 bg-yellow-500/5 border border-yellow-500/20 rounded">
                          <MapPin className="w-4 h-4 text-yellow-400 mt-0.5" />
                          <div>
                            <div className="text-sm font-medium text-yellow-400">Datos de Ubicación Detectados</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              Este archivo contiene información de GPS. Considere la privacidad antes de compartirlo.
                            </div>
                          </div>
                        </div>
                      )}

                      {result.metadata?.security?.obfuscation && (
                        <div className="flex items-start gap-3 p-3 bg-orange-500/5 border border-orange-500/20 rounded">
                          <Settings className="w-4 h-4 text-orange-400 mt-0.5" />
                          <div>
                            <div className="text-sm font-medium text-orange-400">Código Ofuscado Detectado</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              Se detectó código ofuscado. Esto puede indicar intentos de ocultar funcionalidad.
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Raw Data Tab */}
              <TabsContent value="raw" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Code className="w-5 h-5" />
                      Datos Raw del Análisis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted p-4 rounded-lg">
                      <pre className="text-xs overflow-x-auto">
                        <code>{JSON.stringify(result, null, 2)}</code>
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  )
} 