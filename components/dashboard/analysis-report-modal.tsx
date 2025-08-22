"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { 
  X, 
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
  Download,
  Info,
  MapPin,
  Calendar,
  Hash,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Copy,
  ExternalLink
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

interface AnalysisReportModalProps {
  isOpen: boolean
  onClose: () => void
  result: FileAnalysisResult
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
  if (!date) return 'Not available'
  return new Date(date).toLocaleString()
}

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text)
}

export function AnalysisReportModal({ isOpen, onClose, result, onViewAdvancedMetadata }: AnalysisReportModalProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const FileIcon = getFileIcon(result.fileType)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto liquid-glass-thin">
        <DialogHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                <FileIcon className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold vibrancy-label">
                  {result.fileName}
                </DialogTitle>
                <p className="text-sm vibrancy-secondary-label">
                  {formatFileSize(result.fileSize)} • {result.fileType.toUpperCase()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`${getRiskColor(result.risk)} text-sm px-3 py-1`}>
                {getRiskIcon(result.risk)}
                <span className="ml-2">{result.risk.toUpperCase()} RISK</span>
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
                onClick={onClose}
                className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-yellow-400" />
                <span className="text-xs vibrancy-secondary-label">Analysis Time</span>
              </div>
              <p className="text-sm font-semibold vibrancy-label">{result.analysis.duration}ms</p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                <span className="text-xs vibrancy-secondary-label">Warnings</span>
              </div>
              <p className="text-sm font-semibold vibrancy-label">{result.analysis.warnings.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-4 h-4 text-yellow-400" />
                <span className="text-xs vibrancy-secondary-label">Security Score</span>
              </div>
              <p className="text-sm font-semibold vibrancy-label">
                {result.risk === 'low' ? '85%' : result.risk === 'medium' ? '65%' : '35%'}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <div className="flex items-center gap-2 mb-1">
                <Info className="w-4 h-4 text-yellow-400" />
                <span className="text-xs vibrancy-secondary-label">Data Points</span>
              </div>
              <p className="text-sm font-semibold vibrancy-label">
                {Object.keys(result.metadata).length}
              </p>
            </div>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
            <TabsTrigger value="metadata" className="text-xs">Metadata</TabsTrigger>
            <TabsTrigger value="security" className="text-xs">Security</TabsTrigger>
            <TabsTrigger value="technical" className="text-xs">Technical</TabsTrigger>
            <TabsTrigger value="timeline" className="text-xs">Timeline</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5" />
                  File Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-secondary-label">File Name:</span>
                      <span className="text-sm vibrancy-label font-mono">{result.fileName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-secondary-label">File Type:</span>
                      <Badge variant="outline" className="text-xs border-yellow-500/30 text-yellow-400">
                        {result.fileType.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-secondary-label">MIME Type:</span>
                      <span className="text-sm vibrancy-label font-mono">{result.mimeType}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-secondary-label">File Size:</span>
                      <span className="text-sm vibrancy-label">{formatFileSize(result.fileSize)}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-secondary-label">Risk Level:</span>
                      <Badge className={`${getRiskColor(result.risk)} text-xs`}>
                        {getRiskIcon(result.risk)}
                        <span className="ml-1">{result.risk.toUpperCase()}</span>
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-secondary-label">Analysis Duration:</span>
                      <span className="text-sm vibrancy-label">{result.analysis.duration}ms</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-secondary-label">Warnings Found:</span>
                      <span className={`text-sm ${result.analysis.warnings.length > 0 ? 'text-yellow-400' : 'text-green-400'}`}>
                        {result.analysis.warnings.length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm vibrancy-secondary-label">Errors Found:</span>
                      <span className={`text-sm ${result.analysis.errors.length > 0 ? 'text-red-400' : 'text-green-400'}`}>
                        {result.analysis.errors.length}
                      </span>
                    </div>
                  </div>
                </div>

                <Separator className="bg-yellow-500/20" />

                <div className="space-y-3">
                  <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                    <Hash className="w-4 h-4" />
                    File Hashes
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs vibrancy-secondary-label">MD5:</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs vibrancy-label font-mono">{result.hash.md5}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(result.hash.md5)}
                          className="h-6 w-6 p-0 text-yellow-400 hover:bg-yellow-500/10"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs vibrancy-secondary-label">SHA256:</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs vibrancy-label font-mono">{result.hash.sha256}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(result.hash.sha256)}
                          className="h-6 w-6 p-0 text-yellow-400 hover:bg-yellow-500/10"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metadata" className="space-y-4">
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Extracted Metadata
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Metadata */}
                <div className="space-y-3">
                  <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Basic Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                      <span className="text-xs vibrancy-secondary-label">Created</span>
                      <p className="text-sm vibrancy-label">{formatDate(result.metadata.basic.created)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                      <span className="text-xs vibrancy-secondary-label">Modified</span>
                      <p className="text-sm vibrancy-label">{formatDate(result.metadata.basic.modified)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                      <span className="text-xs vibrancy-secondary-label">Accessed</span>
                      <p className="text-sm vibrancy-label">{formatDate(result.metadata.basic.accessed)}</p>
                    </div>
                  </div>
                </div>

                {/* EXIF Data */}
                {result.metadata.exif && (
                  <div className="space-y-3">
                    <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                      <Camera className="w-4 h-4" />
                      EXIF Data
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {result.metadata.exif.camera && typeof result.metadata.exif.camera === 'object' && (
                        <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                          <span className="text-xs vibrancy-secondary-label">Camera</span>
                          <p className="text-sm vibrancy-label">
                            {result.metadata.exif.camera.make && typeof result.metadata.exif.camera.make === 'string' ? result.metadata.exif.camera.make : ''}
                            {result.metadata.exif.camera.model && typeof result.metadata.exif.camera.model === 'string' ? ` ${result.metadata.exif.camera.model}` : ''}
                          </p>
                        </div>
                      )}
                      {result.metadata.exif.software && typeof result.metadata.exif.software === 'string' && (
                        <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                          <span className="text-xs vibrancy-secondary-label">Software</span>
                          <p className="text-sm vibrancy-label">{result.metadata.exif.software}</p>
                        </div>
                      )}
                      {result.metadata.exif.gps && (
                        <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                          <span className="text-xs vibrancy-secondary-label flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            GPS Coordinates
                          </span>
                          <p className="text-sm vibrancy-label">
                            {typeof result.metadata.exif.gps.latitude === 'string' || typeof result.metadata.exif.gps.latitude === 'number' ? result.metadata.exif.gps.latitude : 'N/A'}, {typeof result.metadata.exif.gps.longitude === 'string' || typeof result.metadata.exif.gps.longitude === 'number' ? result.metadata.exif.gps.longitude : 'N/A'}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Document Metadata */}
                {result.metadata.document && (
                  <div className="space-y-3">
                    <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Document Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {result.metadata.document.title && (
                        <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                          <span className="text-xs vibrancy-secondary-label">Title</span>
                          <p className="text-sm vibrancy-label">{result.metadata.document.title}</p>
                        </div>
                      )}
                      {result.metadata.document.author && (
                        <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                          <span className="text-xs vibrancy-secondary-label">Author</span>
                          <p className="text-sm vibrancy-label">{result.metadata.document.author}</p>
                        </div>
                      )}
                      {result.metadata.document.pages && (
                        <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                          <span className="text-xs vibrancy-secondary-label">Pages</span>
                          <p className="text-sm vibrancy-label">{result.metadata.document.pages}</p>
                        </div>
                      )}
                      {result.metadata.document.version && (
                        <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                          <span className="text-xs vibrancy-secondary-label">Version</span>
                          <p className="text-sm vibrancy-label">{result.metadata.document.version}</p>
                        </div>
                      )}
                    </div>
                    {result.metadata.document.keywords && result.metadata.document.keywords.length > 0 && (
                      <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                        <span className="text-xs vibrancy-secondary-label">Keywords</span>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {result.metadata.document.keywords.map((keyword, index) => (
                            <Badge key={index} variant="outline" className="text-xs border-green-500/30 text-green-400">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Email Metadata */}
                {result.metadata.email && (
                  <div className="space-y-3">
                    <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {result.metadata.email.from && (
                        <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/20">
                          <span className="text-xs vibrancy-secondary-label">From</span>
                          <p className="text-sm vibrancy-label">{result.metadata.email.from}</p>
                        </div>
                      )}
                      {result.metadata.email.subject && (
                        <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/20">
                          <span className="text-xs vibrancy-secondary-label">Subject</span>
                          <p className="text-sm vibrancy-label">{result.metadata.email.subject}</p>
                        </div>
                      )}
                      {result.metadata.email.date && (
                        <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/20">
                          <span className="text-xs vibrancy-secondary-label">Date</span>
                          <p className="text-sm vibrancy-label">{formatDate(result.metadata.email.date)}</p>
                        </div>
                      )}
                    </div>
                    {result.metadata.email.to && result.metadata.email.to.length > 0 && (
                      <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/20">
                        <span className="text-xs vibrancy-secondary-label">Recipients</span>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {result.metadata.email.to.map((recipient, index) => (
                            <Badge key={index} variant="outline" className="text-xs border-orange-500/30 text-orange-400">
                              {recipient}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Archive Metadata */}
                {result.metadata.archive && (
                  <div className="space-y-3">
                    <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                      <Archive className="w-4 h-4" />
                      Archive Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {result.metadata.archive.compressedSize && (
                        <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                          <span className="text-xs vibrancy-secondary-label">Compressed Size</span>
                          <p className="text-sm vibrancy-label">{formatFileSize(result.metadata.archive.compressedSize)}</p>
                        </div>
                      )}
                      {result.metadata.archive.uncompressedSize && (
                        <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                          <span className="text-xs vibrancy-secondary-label">Uncompressed Size</span>
                          <p className="text-sm vibrancy-label">{formatFileSize(result.metadata.archive.uncompressedSize)}</p>
                        </div>
                      )}
                    </div>
                    {result.metadata.archive.files && result.metadata.archive.files.length > 0 && (
                      <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                        <span className="text-xs vibrancy-secondary-label">Contained Files ({result.metadata.archive.files.length})</span>
                        <div className="max-h-32 overflow-y-auto mt-2 space-y-1">
                          {result.metadata.archive.files.slice(0, 10).map((file, index) => (
                            <div key={index} className="text-xs vibrancy-label font-mono bg-purple-500/10 p-1 rounded">
                              {file}
                            </div>
                          ))}
                          {result.metadata.archive.files.length > 10 && (
                            <div className="text-xs vibrancy-secondary-label text-center py-2">
                              ... and {result.metadata.archive.files.length - 10} more files
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-4">
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Security Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Risk Assessment */}
                <div className="space-y-3">
                  <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Risk Assessment
                  </h4>
                  <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm vibrancy-label">Overall Risk Level</span>
                      <Badge className={`${getRiskColor(result.risk)} text-sm`}>
                        {getRiskIcon(result.risk)}
                        <span className="ml-2">{result.risk.toUpperCase()}</span>
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm vibrancy-secondary-label">
                      {result.risk === 'high' && (
                        <p>⚠️ This file poses significant security risks. Exercise extreme caution and consider quarantining.</p>
                      )}
                      {result.risk === 'medium' && (
                        <p>⚠️ This file has moderate security concerns. Review carefully before use.</p>
                      )}
                      {result.risk === 'low' && (
                        <p>✅ This file appears to be safe with minimal security risks.</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Security Features */}
                <div className="space-y-3">
                  <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Security Features
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className={`p-3 rounded-lg border ${result.metadata.security?.isEncrypted ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        {result.metadata.security?.isEncrypted ? <Lock className="w-4 h-4 text-green-400" /> : <Unlock className="w-4 h-4 text-red-400" />}
                        <span className="text-xs vibrancy-secondary-label">Encryption</span>
                      </div>
                      <p className="text-sm vibrancy-label">
                        {result.metadata.security?.isEncrypted ? 'File is encrypted' : 'File is not encrypted'}
                      </p>
                    </div>
                    <div className={`p-3 rounded-lg border ${result.metadata.security?.hasPassword ? 'bg-yellow-500/10 border-yellow-500/20' : 'bg-green-500/10 border-green-500/20'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        {result.metadata.security?.hasPassword ? <Lock className="w-4 h-4 text-yellow-400" /> : <Unlock className="w-4 h-4 text-green-400" />}
                        <span className="text-xs vibrancy-secondary-label">Password Protected</span>
                      </div>
                      <p className="text-sm vibrancy-label">
                        {result.metadata.security?.hasPassword ? 'Password required' : 'No password protection'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Suspicious Patterns */}
                {result.metadata.security?.suspiciousPatterns && result.metadata.security.suspiciousPatterns.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                      Suspicious Patterns Detected
                    </h4>
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                      <div className="space-y-2">
                        {result.metadata.security.suspiciousPatterns.map((pattern, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                            <span className="text-sm vibrancy-label">{pattern}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Analysis Warnings */}
                {result.analysis.warnings.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-400" />
                      Analysis Warnings
                    </h4>
                    <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                      <div className="space-y-2">
                        {result.analysis.warnings.map((warning, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                            <span className="text-sm vibrancy-label">{warning}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Analysis Errors */}
                {result.analysis.errors.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                      Analysis Errors
                    </h4>
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                      <div className="space-y-2">
                        {result.analysis.errors.map((error, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                            <span className="text-sm vibrancy-label">{error}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="technical" className="space-y-4">
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Technical Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* File Structure */}
                <div className="space-y-3">
                  <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    File Structure
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                      <span className="text-xs vibrancy-secondary-label">File Extension</span>
                      <p className="text-sm vibrancy-label font-mono">.{result.fileType}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                      <span className="text-xs vibrancy-secondary-label">MIME Type</span>
                      <p className="text-sm vibrancy-label font-mono">{result.mimeType}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                      <span className="text-xs vibrancy-secondary-label">File Size (Bytes)</span>
                      <p className="text-sm vibrancy-label font-mono">{result.fileSize.toLocaleString()}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                      <span className="text-xs vibrancy-secondary-label">Analysis Duration</span>
                      <p className="text-sm vibrancy-label font-mono">{result.analysis.duration}ms</p>
                    </div>
                  </div>
                </div>

                {/* Hash Information */}
                <div className="space-y-3">
                  <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                    <Hash className="w-4 h-4" />
                    Cryptographic Hashes
                  </h4>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs vibrancy-secondary-label">MD5 Hash</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(result.hash.md5)}
                          className="h-6 w-6 p-0 text-green-400 hover:bg-green-500/10"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                      <p className="text-xs vibrancy-label font-mono break-all">{result.hash.md5}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs vibrancy-secondary-label">SHA256 Hash</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(result.hash.sha256)}
                          className="h-6 w-6 p-0 text-green-400 hover:bg-green-500/10"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                      <p className="text-xs vibrancy-label font-mono break-all">{result.hash.sha256}</p>
                    </div>
                  </div>
                </div>

                {/* Analysis Statistics */}
                <div className="space-y-3">
                  <h4 className="font-semibold vibrancy-label flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    Analysis Statistics
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                      <span className="text-xs vibrancy-secondary-label">Metadata Categories</span>
                      <p className="text-sm vibrancy-label">{Object.keys(result.metadata).length}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                      <span className="text-xs vibrancy-secondary-label">Data Points Extracted</span>
                      <p className="text-sm vibrancy-label">
                        {Object.values(result.metadata).filter(Boolean).length}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                      <span className="text-xs vibrancy-secondary-label">Processing Speed</span>
                      <p className="text-sm vibrancy-label">
                        {Math.round((result.fileSize / result.analysis.duration) * 1000)} KB/s
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-4">
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  File Timeline
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-yellow-500/30"></div>
                    
                    {result.metadata.basic.created && (
                      <div className="relative flex items-center gap-4 mb-6">
                        <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                          <Calendar className="w-4 h-4 text-green-400" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold vibrancy-label">File Created</h4>
                          <p className="text-sm vibrancy-secondary-label">{formatDate(result.metadata.basic.created)}</p>
                        </div>
                      </div>
                    )}

                    {result.metadata.basic.modified && (
                      <div className="relative flex items-center gap-4 mb-6">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                          <FileText className="w-4 h-4 text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold vibrancy-label">Last Modified</h4>
                          <p className="text-sm vibrancy-secondary-label">{formatDate(result.metadata.basic.modified)}</p>
                        </div>
                      </div>
                    )}

                    {result.metadata.basic.accessed && (
                      <div className="relative flex items-center gap-4 mb-6">
                        <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center">
                          <Eye className="w-4 h-4 text-yellow-400" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold vibrancy-label">Last Accessed</h4>
                          <p className="text-sm vibrancy-secondary-label">{formatDate(result.metadata.basic.accessed)}</p>
                        </div>
                      </div>
                    )}

                    {result.metadata.email?.date && (
                      <div className="relative flex items-center gap-4 mb-6">
                        <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                          <Mail className="w-4 h-4 text-orange-400" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold vibrancy-label">Email Date</h4>
                          <p className="text-sm vibrancy-secondary-label">{formatDate(result.metadata.email.date)}</p>
                        </div>
                      </div>
                    )}

                    <div className="relative flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                        <Shield className="w-4 h-4 text-purple-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold vibrancy-label">Analysis Completed</h4>
                        <p className="text-sm vibrancy-secondary-label">{new Date().toLocaleString()}</p>
                        <p className="text-xs vibrancy-tertiary-label">Analysis took {result.analysis.duration}ms</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="bg-yellow-500/20" />

                <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <h4 className="font-semibold vibrancy-label mb-2">Timeline Analysis</h4>
                  <p className="text-sm vibrancy-secondary-label">
                    This timeline shows the chronological events related to this file. 
                    Pay attention to any unusual gaps or patterns that might indicate tampering or suspicious activity.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
} 