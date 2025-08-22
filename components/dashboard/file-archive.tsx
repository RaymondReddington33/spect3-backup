"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Search, 
  Filter, 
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
  SortAsc,
  SortDesc,
  ChevronDown,
  ChevronRight,
  Upload,
  RefreshCw,
  Cloud,
  HardDrive
} from "lucide-react"
import { AnalysisFullView } from "./analysis-full-view"
import { AdvancedMetadataView } from "./advanced-metadata-view"
import { UnifiedAnalysisReport } from "./unified-analysis-report"
import { useAuth } from "@/lib/auth-context"
import { analysisService } from "@/lib/database"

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
  id?: string
  createdAt?: string
}

interface FileArchiveProps {
  analysisResults: FileAnalysisResult[]
  onExport: (result: FileAnalysisResult) => void
  onRemove: (index: number) => void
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

const formatDate = (date?: Date | string): string => {
  if (!date) return 'N/A'
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateObj.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getRiskDisclaimer = (result: FileAnalysisResult) => {
  const hasWarnings = result.analysis.warnings.length > 0
  const hasErrors = result.analysis.errors.length > 0
  const isEncrypted = result.metadata.security?.isEncrypted
  const hasSuspiciousPatterns = (result.metadata.security?.suspiciousPatterns?.length || 0) > 0
  
  switch (result.risk) {
    case 'high':
      return {
        title: "⚠️ Archivo de Alto Riesgo Detectado",
        message: "Este archivo presenta múltiples indicadores de amenaza. Se recomienda encarecidamente revisar el informe completo antes de cualquier interacción. Contiene patrones sospechosos, posibles elementos maliciosos y requiere análisis forense detallado.",
        color: "border-red-500/30 bg-red-500/5 text-red-400",
        icon: AlertTriangle,
        urgent: true
      }
    case 'medium':
      return {
        title: "⚠️ Análisis Requiere Atención",
        message: "Se han detectado elementos que requieren revisión manual. Aunque no es crítico, se recomienda examinar el informe completo para evaluar posibles riesgos y determinar la procedencia del archivo.",
        color: "border-yellow-500/30 bg-yellow-500/5 text-yellow-400",
        icon: Clock,
        urgent: false
      }
    case 'low':
    default:
      return {
        title: "✅ Archivo Seguro",
        message: "El análisis no ha detectado amenazas significativas. Puede proceder con confianza. No es necesario abrir el archivo ni guardarlo para revisión adicional.",
        color: "border-green-500/30 bg-green-500/5 text-green-400",
        icon: CheckCircle,
        urgent: false
      }
  }
}

export function FileArchive({ analysisResults, onExport, onRemove }: FileArchiveProps) {
  const { user } = useAuth()
  const [dbResults, setDbResults] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRisk, setFilterRisk] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [sortBy, setSortBy] = useState("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [selectedResult, setSelectedResult] = useState<FileAnalysisResult | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [expandedDisclaimers, setExpandedDisclaimers] = useState<Set<string>>(new Set())
  const [viewMode, setViewMode] = useState<"all" | "local" | "cloud">("all")
  const [showAdvancedMetadata, setShowAdvancedMetadata] = useState(false)
  const [selectedMetadata, setSelectedMetadata] = useState<any>(null)

  // Cargar datos de la base de datos
  useEffect(() => {
    const loadDatabaseResults = async () => {
      if (!user) {
        setLoading(false)
        return
      }

      try {
        const { data, error } = await analysisService.getUserAnalyses(user.id)
        if (error) {
          console.error('Error loading database results:', error)
        } else if (data) {
          setDbResults(data)
        }
      } catch (error) {
        console.error('Error loading database results:', error)
      } finally {
        setLoading(false)
      }
    }

    loadDatabaseResults()
  }, [user])

  // Combinar resultados locales con los de la base de datos
  const allResults: FileAnalysisResult[] = [
    ...analysisResults,
    ...dbResults.map(dbResult => ({
      ...dbResult.analysis_data,
      id: dbResult.id,
      createdAt: dbResult.created_at,
      fileName: dbResult.file_name,
      fileSize: dbResult.file_size,
      fileType: dbResult.file_type,
      mimeType: dbResult.mime_type,
      risk: dbResult.risk_level
    }))
  ]

  // Filtrar por modo de vista
  const getFilteredResults = () => {
    let results = allResults

    switch (viewMode) {
      case "local":
        results = analysisResults
        break
      case "cloud":
        results = dbResults.map(dbResult => ({
          ...dbResult.analysis_data,
          id: dbResult.id,
          createdAt: dbResult.created_at,
          fileName: dbResult.file_name,
          fileSize: dbResult.file_size,
          fileType: dbResult.file_type,
          mimeType: dbResult.mime_type,
          risk: dbResult.risk_level
        }))
        break
      default:
        results = allResults
    }

    return results
    .filter(result => {
      const matchesSearch = result.fileName.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesRisk = filterRisk === "all" || result.risk === filterRisk
      const matchesType = filterType === "all" || result.fileType.toLowerCase().includes(filterType.toLowerCase())
      return matchesSearch && matchesRisk && matchesType
    })
    .sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case "name":
          comparison = a.fileName.localeCompare(b.fileName)
          break
        case "size":
          comparison = a.fileSize - b.fileSize
          break
        case "risk":
          const riskOrder = { low: 1, medium: 2, high: 3 }
          comparison = riskOrder[a.risk] - riskOrder[b.risk]
          break
        case "date":
        default:
            const dateA = a.createdAt ? new Date(a.createdAt) : (a.metadata.basic.modified || a.metadata.basic.created)
            const dateB = b.createdAt ? new Date(b.createdAt) : (b.metadata.basic.modified || b.metadata.basic.created)
          
          const timeA = dateA instanceof Date ? dateA.getTime() : (typeof dateA === 'string' ? new Date(dateA).getTime() : 0)
          const timeB = dateB instanceof Date ? dateB.getTime() : (typeof dateB === 'string' ? new Date(dateB).getTime() : 0)
          
          comparison = timeA - timeB
          break
      }
      return sortOrder === "asc" ? comparison : -comparison
    })
  }

  const filteredResults = getFilteredResults()

  const handleViewResult = (result: FileAnalysisResult) => {
    setSelectedResult(result)
    setShowModal(true)
  }

  const handleViewAdvancedMetadata = (result: FileAnalysisResult) => {
    // Pasar los metadatos completos al modal de análisis avanzado
    setSelectedMetadata(result.metadata || result)
    setShowAdvancedMetadata(true)
  }

  const handleSyncWithCloud = async () => {
    if (!user) return
    
    setSyncing(true)
    try {
      const { data, error } = await analysisService.getUserAnalyses(user.id)
      if (error) {
        console.error('Error syncing with cloud:', error)
      } else if (data) {
        setDbResults(data)
      }
    } catch (error) {
      console.error('Error syncing with cloud:', error)
    } finally {
      setSyncing(false)
    }
  }

  // Auto-expand the most recent file only when there are no expanded disclaimers
  useEffect(() => {
    if (filteredResults.length > 0 && expandedDisclaimers.size === 0) {
      const mostRecentFile = filteredResults[0]
      const fileKey = `${mostRecentFile.fileName}-${mostRecentFile.fileSize}`
      setExpandedDisclaimers(new Set([fileKey]))
    }
  }, [filteredResults.length])

  const toggleDisclaimer = (fileKey: string) => {
    setExpandedDisclaimers(prev => {
      const newSet = new Set(prev)
      if (newSet.has(fileKey)) {
        newSet.delete(fileKey)
      } else {
        newSet.add(fileKey)
      }
      return newSet
    })
  }

  const isDisclaimerExpanded = (fileKey: string) => {
    return expandedDisclaimers.has(fileKey)
  }

  const getStats = () => {
    const total = allResults.length
    const local = analysisResults.length
    const cloud = dbResults.length
    const lowRisk = allResults.filter(r => r.risk === 'low').length
    const mediumRisk = allResults.filter(r => r.risk === 'medium').length
    const highRisk = allResults.filter(r => r.risk === 'high').length
    const totalSize = allResults.reduce((sum, r) => sum + r.fileSize, 0)
    const avgSize = total > 0 ? totalSize / total : 0
    const totalWarnings = allResults.reduce((sum, r) => sum + r.analysis.warnings.length, 0)
    const totalErrors = allResults.filter(r => r.analysis.errors.length > 0).length
    const encryptedFiles = allResults.filter(r => r.metadata.security?.isEncrypted).length
    const suspiciousFiles = allResults.filter(r => (r.metadata.security?.suspiciousPatterns?.length || 0) > 0).length
    
    return { 
      total, 
      local,
      cloud,
      lowRisk, 
      mediumRisk, 
      highRisk, 
      totalSize, 
      avgSize, 
      totalWarnings, 
      totalErrors, 
      encryptedFiles, 
      suspiciousFiles 
    }
  }

  const stats = getStats()

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold vibrancy-label">Archivo de Análisis</h1>
          <p className="text-sm vibrancy-secondary-label">Lista completa de todos tus análisis de archivos</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-yellow-500/30 text-yellow-400">
            {stats.total} Archivos
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSyncWithCloud}
            disabled={syncing || !user}
            className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Sincronizando...' : 'Sincronizar'}
          </Button>
        </div>
      </div>

      {/* View Mode Tabs */}
      <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as any)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all" className="flex items-center gap-2">
            <Database className="w-4 h-4" />
            Todos ({stats.total})
          </TabsTrigger>
          <TabsTrigger value="local" className="flex items-center gap-2">
            <HardDrive className="w-4 h-4" />
            Local ({stats.local})
          </TabsTrigger>
          <TabsTrigger value="cloud" className="flex items-center gap-2">
            <Cloud className="w-4 h-4" />
            Nube ({stats.cloud})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Statistics Cards - Compact Inline */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-green-500/10 border border-green-500/20">
          <CheckCircle className="w-3 h-3 text-green-400" />
          <span className="text-xs font-medium text-green-400">Bajo: {stats.lowRisk}</span>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-yellow-500/10 border border-yellow-500/20">
          <Clock className="w-3 h-3 text-yellow-400" />
          <span className="text-xs font-medium text-yellow-400">Medio: {stats.mediumRisk}</span>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-red-500/10 border border-red-500/20">
          <AlertTriangle className="w-3 h-3 text-red-400" />
          <span className="text-xs font-medium text-red-400">Alto: {stats.highRisk}</span>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-purple-500/10 border border-purple-500/20">
          <Shield className="w-3 h-3 text-purple-400" />
          <span className="text-xs font-medium text-purple-400">Encriptados: {stats.encryptedFiles}</span>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-orange-500/10 border border-orange-500/20">
          <AlertTriangle className="w-3 h-3 text-orange-400" />
          <span className="text-xs font-medium text-orange-400">Sospechosos: {stats.suspiciousFiles}</span>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-pink-500/10 border border-pink-500/20">
          <Database className="w-3 h-3 text-pink-400" />
          <span className="text-xs font-medium text-pink-400">Con Errores: {stats.totalErrors}</span>
        </div>
      </div>

      {/* Filters and Search - Compact */}
      <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar archivos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-9"
          />
        </div>

        <Select value={filterRisk} onValueChange={setFilterRisk}>
          <SelectTrigger className="h-9 w-32">
            <SelectValue placeholder="Riesgo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="low">Bajo</SelectItem>
            <SelectItem value="medium">Medio</SelectItem>
            <SelectItem value="high">Alto</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="h-9 w-32">
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="pdf">PDF</SelectItem>
            <SelectItem value="image">Imágenes</SelectItem>
            <SelectItem value="document">Documentos</SelectItem>
            <SelectItem value="archive">Archivos</SelectItem>
            <SelectItem value="executable">Ejecutables</SelectItem>
            <SelectItem value="email">Emails</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="h-9 w-28">
            <SelectValue placeholder="Orden" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Fecha</SelectItem>
            <SelectItem value="name">Nombre</SelectItem>
            <SelectItem value="size">Tamaño</SelectItem>
            <SelectItem value="risk">Riesgo</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          className="h-9 w-9 p-0"
        >
          {sortOrder === "asc" ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
        </Button>
      </div>

      {/* Results - Compact */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm vibrancy-label">
            Resultados ({filteredResults.length})
            {loading && <span className="ml-2 text-muted-foreground">Cargando...</span>}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              filteredResults.forEach(result => onExport(result))
            }}
            className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10 h-8 text-xs"
          >
            <Download className="w-3 h-3 mr-1" />
            Exportar Todo
          </Button>
        </div>
        
        {loading ? (
          <div className="text-center py-8">
            <RefreshCw className="w-8 h-8 animate-spin text-muted-foreground mx-auto mb-3" />
            <p className="text-sm vibrancy-secondary-label">Cargando archivos...</p>
          </div>
        ) : filteredResults.length === 0 ? (
          <div className="text-center py-8">
            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <h3 className="text-sm font-semibold vibrancy-label mb-1">No se encontraron archivos</h3>
            <p className="text-xs vibrancy-secondary-label mb-4">
              {searchTerm || filterRisk !== "all" || filterType !== "all" 
                ? "Intenta ajustar los filtros de búsqueda"
                : "Aún no has analizado ningún archivo"}
            </p>
            {!searchTerm && filterRisk === "all" && filterType === "all" && (
              <p className="text-xs vibrancy-secondary-label">
                <span 
                  onClick={() => {
                    // Navegar a la sección de análisis
                    const event = new CustomEvent('navigateToSection', { detail: 'File Analysis' })
                    window.dispatchEvent(event)
                  }}
                  className="underline cursor-pointer text-yellow-400 hover:text-yellow-300 transition-colors"
                >
                  Sube tu primer archivo
                </span>
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredResults.map((result, index) => {
              const FileIcon = getFileIcon(result.fileType)
              const originalIndex = analysisResults.findIndex(r => r.fileName === result.fileName)
              const disclaimer = getRiskDisclaimer(result)
              const DisclaimerIcon = disclaimer.icon
              const fileKey = `${result.fileName}-${result.fileSize}`
              const isExpanded = isDisclaimerExpanded(fileKey)
              const isFromCloud = result.id && !analysisResults.find(r => r.fileName === result.fileName)
              
              return (
                <div key={index} className="rounded-lg border border-yellow-500/20 bg-yellow-500/5 hover:bg-yellow-500/10 transition-colors overflow-hidden">
                  {/* File Entry Content */}
                  <div className="flex items-center justify-between p-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="p-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex-shrink-0">
                        <FileIcon className="w-4 h-4 text-yellow-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                        <h3 className="font-semibold vibrancy-label text-sm truncate">
                          {result.fileName}
                        </h3>
                          {isFromCloud && (
                            <div className="relative">
                              <Cloud className="w-3 h-3 text-blue-400" />
                              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                Almacenado en la nube
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs vibrancy-secondary-label">
                          <span>{formatFileSize(result.fileSize)}</span>
                          <span>•</span>
                          <span>{result.fileType.toUpperCase()}</span>
                          <span>•</span>
                          <span>{formatDate(result.createdAt || result.metadata.basic.modified || result.metadata.basic.created)}</span>
                          {result.analysis.warnings.length > 0 && (
                            <>
                              <span>•</span>
                              <span className="text-yellow-400">{result.analysis.warnings.length} warnings</span>
                            </>
                          )}
                          {result.analysis.errors.length > 0 && (
                            <>
                              <span>•</span>
                              <span className="text-red-400">{result.analysis.errors.length} errors</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge className={`${getRiskColor(result.risk)} text-xs px-2 py-0.5`}>
                        {getRiskIcon(result.risk)}
                        <span className="ml-1">{result.risk.charAt(0).toUpperCase()}</span>
                      </Badge>
                      
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          onClick={() => handleViewResult(result)}
                          className="bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/30 text-yellow-400 h-7 px-2 text-xs"
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Ver
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onExport(result)}
                          className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10 h-7 w-7 p-0"
                        >
                          <Download className="w-3 h-3" />
                        </Button>
                        {originalIndex !== -1 && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onRemove(originalIndex)}
                          className="border-red-500/30 text-red-400 hover:bg-red-500/10 h-7 w-7 p-0"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Collapsible Disclaimer at the bottom */}
                  <div className={`border-t ${disclaimer.color} ${disclaimer.urgent ? 'animate-pulse' : ''}`}>
                    <button
                      onClick={() => toggleDisclaimer(fileKey)}
                      className="w-full p-3 flex items-start gap-3 hover:bg-opacity-10 transition-colors"
                    >
                      <DisclaimerIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 text-left">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-semibold">{disclaimer.title}</h4>
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 flex-shrink-0" />
                          ) : (
                            <ChevronRight className="w-4 h-4 flex-shrink-0" />
                          )}
                        </div>
                        {isExpanded && (
                          <p className="text-xs opacity-90 leading-relaxed mt-1">{disclaimer.message}</p>
                        )}
                      </div>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Full Screen View */}
      {selectedResult && (
        <UnifiedAnalysisReport
          result={selectedResult}
          onClose={() => {
            setShowModal(false)
            setSelectedResult(null)
          }}
          onExport={() => onExport(selectedResult)}
          onRemove={() => {
            const index = analysisResults.findIndex(r => r.fileName === selectedResult.fileName)
            if (index !== -1) {
              onRemove(index)
              setShowModal(false)
              setSelectedResult(null)
            }
          }}
          onViewAdvancedMetadata={() => {
            if (selectedResult) {
              handleViewAdvancedMetadata(selectedResult)
            }
          }}
        />
      )}

      {/* Advanced Metadata View */}
      {showAdvancedMetadata && selectedMetadata && (
        <AdvancedMetadataView
          metadata={selectedMetadata}
          onClose={() => {
            setShowAdvancedMetadata(false)
            setSelectedMetadata(null)
          }}
        />
      )}
    </div>
  )
} 