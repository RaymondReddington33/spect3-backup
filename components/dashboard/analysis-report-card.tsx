"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Shield,
  Download,
  Trash2,
  Eye,
  Database,
  FileText,
  Calendar,
  Hash
} from 'lucide-react'
import { FileAnalysisResult } from '@/types/analysis'
import { UnifiedAnalysisReport } from './unified-analysis-report'

interface AnalysisReportCardProps {
  result: FileAnalysisResult
  onExport: () => void
  onRemove: () => void
}

export function AnalysisReportCard({ result, onExport, onRemove }: AnalysisReportCardProps) {
  const [showUnifiedReport, setShowUnifiedReport] = useState(false)

  const getRiskColor = (risk: string) => {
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

  const getRiskIcon = (risk: string) => {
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

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <FileText className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <CardTitle className="text-lg vibrancy-label">{result.fileName}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(result.fileSize)} • {result.mimeType}
                </p>
              </div>
            </div>
            <Badge className={getRiskColor(result.risk)}>
              {getRiskIcon(result.risk)}
              <span className="ml-1">{result.risk.toUpperCase()}</span>
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-blue-400">
                {result.metadata?.exif ? 'Sí' : 'No'}
              </div>
              <div className="text-xs text-muted-foreground">EXIF</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-green-400">
                {result.metadata?.document ? 'Sí' : 'No'}
              </div>
              <div className="text-xs text-muted-foreground">Documento</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-purple-400">
                {result.metadata?.email ? 'Sí' : 'No'}
              </div>
              <div className="text-xs text-muted-foreground">Email</div>
            </div>
          </div>

          {/* Analysis Info */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Analizado:</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formatDate(result.createdAt || new Date())}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Confianza:</span>
              <span className="font-medium">
                {Math.round((result.analysis?.confidence || 0) * 100)}%
              </span>
            </div>
            {result.hash?.md5 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">MD5:</span>
                <span className="font-mono text-xs text-muted-foreground truncate max-w-32">
                  {result.hash.md5}
                </span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-2">
            <Button
              size="sm"
              onClick={() => setShowUnifiedReport(true)}
              className="bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 text-blue-400 h-8 px-2 sm:px-3 text-xs sm:text-sm flex-1"
            >
              <Eye className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Ver Informe Completo</span>
              <span className="sm:hidden">Ver</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onExport}
              className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10 h-8 w-8 p-0"
            >
              <Download className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onRemove}
              className="border-red-500/30 text-red-400 hover:bg-red-500/10 h-8 w-8 p-0"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Unified Analysis Report Modal */}
      {showUnifiedReport && (
        <UnifiedAnalysisReport
          result={result}
          onClose={() => setShowUnifiedReport(false)}
          onExport={onExport}
          onRemove={onRemove}
        />
      )}
    </>
  )
} 