"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Shield, FileText, Camera, Mail, Archive, AlertTriangle, CheckCircle, Clock, Upload, Download, Trash2, Image, Video, Music, Code, FileSpreadsheet, FolderOpen, Database, Binary } from "lucide-react"
import { AnalysisReportCard } from "./analysis-report-card"
import { AnalysisDisclaimerPopup } from "./analysis-disclaimer-popup"
import { AdvancedMetadataView } from "./advanced-metadata-view"
import { UnifiedAnalysisReport } from "./unified-analysis-report"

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

const supportedFileTypes = [
  {
    category: "Images",
    icon: Image,
    types: ["JPEG", "PNG", "TIFF", "WebP", "BMP", "GIF"],
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20"
  },
  {
    category: "Documents",
    icon: FileText,
    types: ["PDF", "DOCX", "XLSX", "PPTX", "TXT", "RTF"],
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20"
  },
  {
    category: "Archives",
    icon: FolderOpen,
    types: ["ZIP", "RAR", "7Z", "TAR", "GZ"],
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20"
  },
  {
    category: "Emails",
    icon: Mail,
    types: ["EML", "PST", "MSG", "MBOX"],
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20"
  },
  {
    category: "Executables",
    icon: Binary,
    types: ["EXE", "APK", "DMG", "DEB", "RPM"],
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/20"
  },
  {
    category: "Databases",
    icon: Database,
    types: ["SQL", "DB", "SQLITE", "MDB"],
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20"
  }
]

const comingSoonTypes = [
  {
    category: "Videos",
    icon: Video,
    types: ["MP4", "AVI", "MOV", "MKV", "WMV"],
    description: "Video metadata extraction and frame analysis"
  },
  {
    category: "Audio",
    icon: Music,
    types: ["MP3", "WAV", "FLAC", "AAC", "OGG"],
    description: "Audio metadata and waveform analysis"
  },
  {
    category: "Code",
    icon: Code,
    types: ["JS", "PY", "JAVA", "CPP", "PHP", "HTML"],
    description: "Source code analysis and vulnerability detection"
  },
  {
    category: "Presentations",
    icon: FileText,
    types: ["PPTX", "KEY", "ODP"],
    description: "Presentation metadata and embedded content"
  },
  {
    category: "Spreadsheets",
    icon: FileSpreadsheet,
    types: ["XLSX", "CSV", "ODS"],
    description: "Advanced spreadsheet data analysis"
  }
]

interface FileAnalysisProps {
  analysisResults: any[]
  isAnalyzing: boolean
  progress: number
  onAnalyzeFile: (file: File) => Promise<void>
  onExport: (analysis: any) => void
  onRemove: (index: number) => void
  onViewReport: (result: any) => void
  onSaveToArchive: (result: any) => void
}

export function FileAnalysis({ 
  analysisResults, 
  isAnalyzing, 
  progress, 
  onAnalyzeFile, 
  onExport, 
  onRemove,
  onViewReport,
  onSaveToArchive
}: FileAnalysisProps) {
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [disclaimerPopup, setDisclaimerPopup] = useState<{
    isOpen: boolean
    result: any | null
  }>({
    isOpen: false,
    result: null
  })
  const [previousAnalysisCount, setPreviousAnalysisCount] = useState(0)
  const [hasNewUpload, setHasNewUpload] = useState(false)
  const [showAdvancedMetadata, setShowAdvancedMetadata] = useState(false)
  const [selectedMetadata, setSelectedMetadata] = useState<any>(null)

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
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



  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      setHasNewUpload(true)
      onAnalyzeFile(file)
    }
  }, [onAnalyzeFile])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setHasNewUpload(true)
      onAnalyzeFile(file)
    }
  }

  // Show disclaimer popup when analysis completes
  const handleAnalysisComplete = (result: any) => {
    setDisclaimerPopup({
      isOpen: true,
      result: result
    })
  }

  // Función para obtener el hash único del archivo
  const getFileHash = (result: any) => {
    if (typeof result.hash === 'string') {
      return result.hash
    }
    if (result.hash?.md5) {
      return result.hash.md5
    }
    if (result.id) {
      return result.id
    }
    return `${result.fileName}-${result.fileSize}`
  }

  const handleCloseDisclaimer = () => {
    setDisclaimerPopup({
      isOpen: false,
      result: null
    })
    setHasNewUpload(false) // Reset the upload flag when closing
  }

  const handleViewReport = () => {
    if (disclaimerPopup.result) {
      onViewReport(disclaimerPopup.result)
    }
    handleCloseDisclaimer()
  }

  const handleViewAdvancedMetadata = (result: any) => {
    // Pasar los metadatos completos al modal de análisis avanzado
    setSelectedMetadata(result.metadata || result)
    setShowAdvancedMetadata(true)
  }

  const handleSaveToArchive = () => {
    if (disclaimerPopup.result) {
      onSaveToArchive(disclaimerPopup.result)
    }
    handleCloseDisclaimer()
  }

  const handleDeleteFromDisclaimer = () => {
    if (disclaimerPopup.result) {
      const targetHash = getFileHash(disclaimerPopup.result)
      const index = analysisResults.findIndex(result => 
        getFileHash(result) === targetHash
      )
      if (index !== -1) {
        onRemove(index)
      }
    }
    handleCloseDisclaimer()
  }

  // Show disclaimer popup when a new analysis result is added
  useEffect(() => {
    // Only show popup when we finish analyzing (progress goes to 0) and we have new results
    // AND we actually uploaded a new file
    if (!isAnalyzing && progress === 0 && analysisResults.length > previousAnalysisCount && hasNewUpload) {
      const latestResult = analysisResults[0]
      
      if (latestResult && !disclaimerPopup.isOpen) {
        const timer = setTimeout(() => {
          setDisclaimerPopup({
            isOpen: true,
            result: latestResult
          })
        }, 500)
        
        return () => clearTimeout(timer)
      }
    }
    
    // Update the previous count
    setPreviousAnalysisCount(analysisResults.length)
  }, [isAnalyzing, progress, analysisResults.length, disclaimerPopup.isOpen, previousAnalysisCount, hasNewUpload])

  // Reset popup state when component unmounts or when navigating away
  useEffect(() => {
    return () => {
      setDisclaimerPopup({
        isOpen: false,
        result: null
      })
      setHasNewUpload(false) // Reset upload flag when unmounting
    }
  }, [])

  // Auto-close popup after 30 seconds if user doesn't interact
  useEffect(() => {
    if (disclaimerPopup.isOpen && disclaimerPopup.result) {
      const autoCloseTimer = setTimeout(() => {
        // Auto-delete the file if user doesn't interact
        const targetHash = getFileHash(disclaimerPopup.result)
        const index = analysisResults.findIndex(result => 
          getFileHash(result) === targetHash
        )
        if (index !== -1) {
          onRemove(index)
        }
        setDisclaimerPopup({
          isOpen: false,
          result: null
        })
        setHasNewUpload(false) // Reset upload flag when auto-closing
      }, 30000) // 30 seconds

      return () => clearTimeout(autoCloseTimer)
    }
  }, [disclaimerPopup.isOpen, disclaimerPopup.result, analysisResults, onRemove])





  return (
    <div className="space-y-6">
      {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
          <h1 className="text-2xl font-bold vibrancy-label">File Analysis</h1>
          <p className="vibrancy-secondary-label">Advanced metadata analysis and threat detection</p>
          
          {/* Upload Limits Disclaimer - Inline */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-yellow-500/5 border border-yellow-500/20 max-w-md">
            <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0" />
            <div className="text-xs text-yellow-300/80">
              <span className="font-medium text-yellow-400">Límites:</span> Máximo <strong>10 simultáneos</strong> de <strong>50MB</strong> por archivo, <strong>200MB</strong> total
            </div>
          </div>
            </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-yellow-500/30 text-yellow-400">
            {analysisResults.length} Files Analyzed
            </Badge>
          </div>
      </div>

      {/* Upload Area */}
      <Card className="liquid-glass-thin">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Upload Files for Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className={`relative border-2 border-dashed rounded-lg p-8 transition-colors ${
              dragActive
                ? 'border-yellow-400 bg-yellow-400/5'
                : 'border-yellow-500/30 hover:border-yellow-500/50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {!isAnalyzing ? (
              <div className="space-y-4 text-center">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                    <Upload className="w-8 h-8 text-yellow-400" />
                        </div>
                      </div>
                        <div>
                  <h3 className="text-lg font-semibold vibrancy-label mb-2">Drop files here or <span className="underline cursor-pointer text-yellow-400 hover:text-yellow-300 transition-colors" onClick={() => fileInputRef.current?.click()}>clic</span> to upload</h3>
                  <p className="vibrancy-secondary-label mb-4">
                    Supports: PDF, DOCX, XLSX, JPG, PNG, ZIP, EXE, APK, EML, PST and more
                  </p>
                </div>
                    </div>
            ) : (
              <div className="space-y-4 text-center">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold vibrancy-label mb-2">Analyzing file...</h3>
                  <p className="vibrancy-secondary-label mb-4">Extracting metadata and detecting threats</p>
                  <Progress value={progress} className="w-full" />
                      </div>
                      </div>
            )}
                      </div>
                    </CardContent>
                  </Card>

      {/* Supported File Types */}
                  <Card className="liquid-glass-thin">
                    <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Supported File Types
          </CardTitle>
                    </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {supportedFileTypes.map((category, index) => {
              const IconComponent = category.icon
              return (
                <div key={index} className={`p-4 rounded-lg border ${category.borderColor} ${category.bgColor}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg ${category.bgColor} border ${category.borderColor}`}>
                      <IconComponent className={`w-5 h-5 ${category.color}`} />
                      </div>
                    <h3 className="font-semibold vibrancy-label">{category.category}</h3>
                      </div>
                  <div className="flex flex-wrap gap-1">
                    {category.types.map((type, typeIndex) => (
                      <Badge key={typeIndex} variant="outline" className={`text-xs ${category.borderColor} ${category.color}`}>
                        {type}
                      </Badge>
                    ))}
                      </div>
                </div>
              )
            })}
                        </div>
                    </CardContent>
                  </Card>

      {/* Coming Soon */}
      <Card className="liquid-glass-thin border-yellow-500/20">
                    <CardHeader>
          <CardTitle className="flex items-center gap-2 text-yellow-400">
            <Clock className="w-5 h-5" />
            Coming Soon
          </CardTitle>
                    </CardHeader>
                    <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {comingSoonTypes.map((category, index) => {
              const IconComponent = category.icon
              return (
                <div key={index} className="p-4 rounded-lg border border-yellow-500/20 bg-yellow-500/5 opacity-60">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                      <IconComponent className="w-5 h-5 text-yellow-400" />
                          </div>
                    <div>
                      <h3 className="font-semibold vibrancy-label">{category.category}</h3>
                      <p className="text-xs vibrancy-secondary-label">{category.description}</p>
                      </div>
                </div>
                  <div className="flex flex-wrap gap-1">
                    {category.types.map((type, typeIndex) => (
                      <Badge key={typeIndex} variant="outline" className="text-xs border-yellow-500/20 text-yellow-400/60">
                        {type}
                          </Badge>
                        ))}
                      </div>
                </div>
              )
            })}
                        </div>
          <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
            <p className="text-sm vibrancy-secondary-label text-center">
              🚀 <strong>More file types and advanced analysis features coming soon!</strong> 
              We're constantly expanding our capabilities to support more formats and provide deeper insights.
            </p>
                    </div>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysisResults.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold vibrancy-label">Analysis Reports</h2>
                        <Button 
              variant="outline" 
              size="sm"
              onClick={() => analysisResults.forEach((_, index) => onRemove(index))}
              className="border-red-500/30 text-red-400 hover:bg-red-500/10"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
        </Button>
      </div>

          <div className="grid gap-4 w-full">
            {analysisResults.map((result, index) => (
              <AnalysisReportCard 
                key={index}
                result={result}
                onExport={() => onExport(result)}
                onRemove={() => onRemove(index)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.docx,.xlsx,.pptx,.jpg,.jpeg,.png,.mp4,.zip,.exe,.apk,.eml,.pst"
        onChange={handleFileSelect}
      />

      {/* Disclaimer Popup */}
      <AnalysisDisclaimerPopup
        result={disclaimerPopup.result}
        isOpen={disclaimerPopup.isOpen}
        onClose={handleCloseDisclaimer}
        onViewReport={handleViewReport}
        onSaveToArchive={handleSaveToArchive}
        onDelete={handleDeleteFromDisclaimer}
      />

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
