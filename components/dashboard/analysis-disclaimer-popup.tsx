"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { AlertTriangle, CheckCircle, Clock, Eye, Download, Trash2, X, AlertCircle } from "lucide-react"

interface AnalysisDisclaimerPopupProps {
  result: any
  isOpen: boolean
  onClose: () => void
  onViewReport: () => void
  onSaveToArchive: () => void
  onDelete: () => void
}

export function AnalysisDisclaimerPopup({
  result,
  isOpen,
  onClose,
  onViewReport,
  onSaveToArchive,
  onDelete
}: AnalysisDisclaimerPopupProps) {
  const [showCloseConfirmation, setShowCloseConfirmation] = useState(false)
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false)
  const [deleteConfirmationText, setDeleteConfirmationText] = useState("")
  const [timeLeft, setTimeLeft] = useState(30)

  // Reset timer when popup opens
  React.useEffect(() => {
    if (isOpen) {
      setTimeLeft(30)
    }
  }, [isOpen])

  // Countdown timer
  React.useEffect(() => {
    if (!isOpen || showCloseConfirmation || showDeleteConfirmation) {
      return
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isOpen, showCloseConfirmation, showDeleteConfirmation])

  if (!isOpen || !result) return null

  const getRiskInfo = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'high':
        return {
          icon: AlertTriangle,
          color: 'text-red-400',
          bgColor: 'bg-red-500/10',
          borderColor: 'border-red-500/20',
          title: 'Alto Riesgo Detectado',
          description: 'Este archivo presenta características sospechosas que requieren atención inmediata.',
          recommendation: 'Se recomienda revisar el informe completo para evaluar los detalles del análisis.',
          action: 'Revisar Informe'
        }
      case 'medium':
        return {
          icon: Clock,
          color: 'text-yellow-400',
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/20',
          title: 'Riesgo Medio Detectado',
          description: 'Este archivo presenta algunas características que merecen atención.',
          recommendation: 'Puede ser útil revisar el informe para obtener más detalles.',
          action: 'Ver Informe'
        }
      case 'low':
        return {
          icon: CheckCircle,
          color: 'text-green-400',
          bgColor: 'bg-green-500/10',
          borderColor: 'border-green-500/20',
          title: 'Bajo Riesgo',
          description: 'Este archivo no presenta amenazas significativas detectadas.',
          recommendation: 'No es necesario revisar el informe completo, pero puede guardarlo para referencia.',
          action: 'Guardar en Archivo'
        }
      default:
        return {
          icon: AlertTriangle,
          color: 'text-gray-400',
          bgColor: 'bg-gray-500/10',
          borderColor: 'border-gray-500/20',
          title: 'Análisis Completado',
          description: 'El análisis se ha completado exitosamente.',
          recommendation: 'Puede revisar el informe o guardarlo para más tarde.',
          action: 'Ver Informe'
        }
    }
  }

  const riskInfo = getRiskInfo(result.risk)
  const IconComponent = riskInfo.icon

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleClose = () => {
    setShowCloseConfirmation(true)
  }

  const handleConfirmClose = (action: 'save' | 'delete') => {
    setShowCloseConfirmation(false)
    if (action === 'save') {
      onSaveToArchive()
    } else {
      onDelete()
    }
  }

  const handleDeleteClick = () => {
    setShowDeleteConfirmation(true)
  }

  const handleConfirmDelete = () => {
    if (deleteConfirmationText.toLowerCase() === 'borrar') {
      setShowDeleteConfirmation(false)
      setDeleteConfirmationText("")
      onDelete()
    }
  }

  const handleCancelDelete = () => {
    setShowDeleteConfirmation(false)
    setDeleteConfirmationText("")
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md liquid-glass-thin border-yellow-500/20">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <IconComponent className={`w-5 h-5 ${riskInfo.color}`} />
              Análisis Completado
            </CardTitle>
            <div className="flex items-center gap-2">
              <div className="text-xs text-yellow-400/70">
                Auto-cierre en {timeLeft}s
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClose}
                className="h-8 w-8 p-0 hover:bg-yellow-500/10"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* File Info */}
          <div className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold vibrancy-label text-sm truncate">{result.fileName}</h3>
              <Badge variant="outline" className={`text-xs ${riskInfo.borderColor} ${riskInfo.color}`}>
                {result.risk.toUpperCase()}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-xs vibrancy-secondary-label">
              <span>{result.fileType}</span>
              <span>{formatFileSize(result.fileSize)}</span>
            </div>
          </div>

          {/* Risk Assessment */}
          <div className={`p-4 rounded-lg ${riskInfo.bgColor} border ${riskInfo.borderColor}`}>
            <div className="flex items-start gap-3">
              <IconComponent className={`w-5 h-5 ${riskInfo.color} mt-0.5 flex-shrink-0`} />
              <div className="space-y-2">
                <h4 className={`font-semibold ${riskInfo.color}`}>{riskInfo.title}</h4>
                <p className="text-sm vibrancy-secondary-label">{riskInfo.description}</p>
                <p className="text-xs vibrancy-tertiary-label">{riskInfo.recommendation}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2 pt-2">
            {/* Primary Action Button - Always show View Report */}
            <Button
              onClick={onViewReport}
              className="w-full bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/30 text-yellow-400"
            >
              <Eye className="w-4 h-4 mr-2" />
              Ver Informe Completo
            </Button>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleDeleteClick}
                className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Eliminar
              </Button>
              
              <Button
                variant="outline"
                onClick={onSaveToArchive}
                className="flex-1 border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
              >
                <Download className="w-4 h-4 mr-2" />
                Guardar en Archivo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Close Confirmation Modal */}
      {showCloseConfirmation && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-sm liquid-glass-thin border-yellow-500/20">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-yellow-400">
                <AlertCircle className="w-5 h-5" />
                Confirmar Acción
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm vibrancy-secondary-label">
                Si cierras este popup, el archivo se eliminará automáticamente. ¿Qué quieres hacer?
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={() => handleConfirmClose('save')}
                  className="flex-1 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 text-green-400"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Guardar
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleConfirmClose('delete')}
                  className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Eliminar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirmation && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-sm liquid-glass-thin border-red-500/20">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-red-400">
                <AlertTriangle className="w-5 h-5" />
                Confirmar Eliminación
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm vibrancy-secondary-label">
                Para confirmar la eliminación, escribe <strong>"borrar"</strong> en el campo de abajo:
              </p>
              <Input
                value={deleteConfirmationText}
                onChange={(e) => setDeleteConfirmationText(e.target.value)}
                placeholder="Escribe 'borrar' para confirmar"
                className="border-red-500/30 focus:border-red-500/50"
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleConfirmDelete}
                  disabled={deleteConfirmationText.toLowerCase() !== 'borrar'}
                  className="flex-1 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Eliminar
                </Button>
                <Button
                  variant="outline"
                  onClick={handleCancelDelete}
                  className="flex-1 border-gray-500/30 text-gray-400 hover:bg-gray-500/10"
                >
                  Cancelar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
} 