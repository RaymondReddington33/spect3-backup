"use client"

import { useState, useCallback, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { LANDING_CONFIG } from "@/lib/landing-config"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/translations"

interface FilePreview {
  name: string
  size: string
  metadata: {
    risk: string
    exif?: any
    document?: any
    email?: any
    archive?: any
    security?: any
  }
}

interface HeroUploadProps {
  onRegisterRequired: () => void
}

export function HeroUpload({ onRegisterRequired }: HeroUploadProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [filePreview, setFilePreview] = useState<FilePreview | null>(null)
  const [progress, setProgress] = useState(0)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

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

  const analyzeFile = async (file: File) => {
    setIsAnalyzing(true)
    setProgress(0)

    try {
      const formData = new FormData()
      formData.append('file', file)

      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData
      })

      clearInterval(progressInterval)
      setProgress(100)

      if (!response.ok) {
        throw new Error('Analysis failed')
      }

      const result = await response.json()
      
      if (result.success) {
        const analysis = result.data
        setFilePreview({
          name: analysis.fileName,
          size: formatFileSize(analysis.fileSize),
          metadata: {
            risk: analysis.risk,
            exif: analysis.metadata.exif,
            document: analysis.metadata.document,
            email: analysis.metadata.email,
            archive: analysis.metadata.archive,
            security: analysis.metadata.security
          }
        })
      } else {
        setFilePreview({
          name: file.name,
          size: formatFileSize(file.size),
          metadata: {
            risk: 'unknown',
            exif: null,
            document: null,
            email: null,
            archive: null,
            security: null
          }
        })
      }
    } catch (error) {
      console.error('Error analyzing file:', error)
      setFilePreview({
        name: file.name,
        size: formatFileSize(file.size),
        metadata: {
          risk: 'error',
          exif: null,
          document: null,
          email: null,
          archive: null,
          security: null
        }
      })
    } finally {
      setIsAnalyzing(false)
      setProgress(0)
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
      analyzeFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      analyzeFile(e.target.files[0])
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-4 md:p-8 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-transparent to-blue-500/5 pointer-events-none" />
      
      {/* Floating elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="relative z-10 w-full max-w-4xl mx-auto text-center space-y-8">
        {/* Hero Section with Register Button */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold vibrancy-label leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl vibrancy-secondary-label max-w-2xl mx-auto">
              {t('hero.subtitle')}
            </p>
          </div>
          
          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={onRegisterRequired}
              className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              {t('hero.registerNow')}
            </Button>
            
            <Button 
              variant="outline"
              className="px-8 py-4 text-lg font-semibold border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10 hover:border-yellow-500/50 transition-all duration-300"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {t('hero.learnMore')}
            </Button>
          </div>
          
          {/* Features Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="p-4 rounded-lg liquid-glass-thin border border-yellow-500/20">
              <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold vibrancy-label mb-1">{t('hero.features.advanced')}</h3>
              <p className="text-sm vibrancy-secondary-label">{t('hero.features.advancedDesc')}</p>
            </div>
            
            <div className="p-4 rounded-lg liquid-glass-thin border border-yellow-500/20">
              <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-semibold vibrancy-label mb-1">{t('hero.features.secure')}</h3>
              <p className="text-sm vibrancy-secondary-label">{t('hero.features.secureDesc')}</p>
            </div>
            
            <div className="p-4 rounded-lg liquid-glass-thin border border-yellow-500/20">
              <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold vibrancy-label mb-1">{t('hero.features.fast')}</h3>
              <p className="text-sm vibrancy-secondary-label">{t('hero.features.fastDesc')}</p>
            </div>
          </div>
        </div>

        {/* File Upload Section */}
        <Card className={`liquid-glass-thin border-2 border-dashed transition-all duration-300 ${
          dragActive
            ? 'border-yellow-400 bg-yellow-400/5'
            : 'border-yellow-500/30 hover:border-yellow-500/50'
        }`}>
          <div
            className="p-8 md:p-12 cursor-pointer transition-all duration-300"
            onClick={() => !isAnalyzing && !filePreview && fileInputRef.current?.click()}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {!isAnalyzing && !filePreview ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                    <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold vibrancy-label mb-2">{t('upload.title')}</h3>
                  <p className="vibrancy-secondary-label mb-4">
                    {t('hero.uploadText').split('clica').map((part: string, index: number, array: string[]) => {
                      if (index === array.length - 1) return part
                      return (
                        <span key={index}>
                          {part}
                          <span
                            className="underline underline-offset-2 decoration-yellow-400/60 hover:decoration-yellow-400 cursor-pointer transition-colors"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            clica
                          </span>
                        </span>
                      )
                    })}
                  </p>
                  <p className="text-xs vibrancy-tertiary-label">
                    {t('hero.supportedFormats')}
                  </p>
                </div>
              </div>
            ) : isAnalyzing ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                    <svg className="w-8 h-8 text-yellow-400 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold vibrancy-label mb-2">{t('upload.analyzing')}</h3>
                  <p className="vibrancy-secondary-label mb-4">{t('upload.analyzingDescription')}</p>
                  <Progress value={progress} className="w-full" />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                    <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold vibrancy-label mb-2">{t('upload.completed')}</h3>
                  <div className="space-y-2 text-left">
                    <div className="flex justify-between">
                      <span className="vibrancy-secondary-label">{t('upload.file')}</span>
                      <span className="vibrancy-label">{filePreview?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="vibrancy-secondary-label">{t('upload.size')}</span>
                      <span className="vibrancy-label">{filePreview?.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="vibrancy-secondary-label">{t('upload.risk')}</span>
                      <Badge className={getRiskColor(filePreview?.metadata.risk || "low")}>
                        {filePreview?.metadata.risk?.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 flex flex-col sm:flex-row gap-3">
                    <Button onClick={() => onRegisterRequired()} className={LANDING_CONFIG.components.button}>
                      {t('upload.viewAnalysis')}
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setFilePreview(null)}
                      className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
                    >
                      {t('upload.analyzeAnother')}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept=".pdf,.docx,.xlsx,.pptx,.jpg,.jpeg,.png,.mp4,.zip,.exe,.apk,.eml,.pst"
          onChange={handleFileSelect}
        />
      </div>
    </div>
  )
}
