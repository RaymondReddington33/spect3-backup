"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { HeroUpload } from "@/components/landing/hero-upload"
import { RegisterModal } from "@/components/landing/register-modal"
import { Sidebar } from "@/components/dashboard/sidebar"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { MetadataTable } from "@/components/dashboard/metadata-table"

import { FileAnalysis } from "@/components/dashboard/file-analysis"
import { FileArchive } from "@/components/dashboard/file-archive"
import { FileAnalysisResult } from "@/types/analysis"
import { Reports } from "@/components/dashboard/reports"
import { DatabaseManagement } from "@/components/dashboard/database-management"
import { Settings } from "@/components/dashboard/settings"
import { AnalysisFullView } from "@/components/dashboard/analysis-full-view"
import { Footer } from "@/components/landing/footer"
import { TechnicalOverview } from "@/components/landing/technical-overview"
import { RoadmapGantt } from "@/components/landing/roadmap-gantt"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/translations"
import { useAuth } from "@/lib/auth-context"
import { analysisService } from "@/lib/database"

export default function HomePage() {
  const [currentView, setCurrentView] = useState("landing")
  const [activeSection, setActiveSection] = useState("Dashboard")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  
  // File analysis states
  const [analysisResults, setAnalysisResults] = useState<any[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [selectedResult, setSelectedResult] = useState<any | null>(null)
  const [showModal, setShowModal] = useState(false)

  const { language } = useLanguage()
  const { user, loading, signOut } = useAuth()
  const t = (key: string) => getTranslation(language, key)

  // Listen for navigation events from child components
  useEffect(() => {
    const handleNavigateToSection = (event: CustomEvent) => {
      const section = event.detail
      setActiveSection(section)
      setIsMobileMenuOpen(false)
    }

    window.addEventListener('navigateToSection', handleNavigateToSection as EventListener)
    
    return () => {
      window.removeEventListener('navigateToSection', handleNavigateToSection as EventListener)
    }
  }, [])

  // Cargar análisis del usuario cuando se autentica
  useEffect(() => {
    if (user) {
      loadUserAnalyses()
    }
  }, [user])

  const loadUserAnalyses = async () => {
    if (!user) return
    
    try {
      const { data, error } = await analysisService.getUserAnalyses(user.id)
      if (error) {
        console.error('Error loading analyses:', error)
        return
      }
      
      if (data) {
        // Convertir datos de la BD al formato esperado por la UI
        const convertedResults = data.map(dbResult => ({
          ...dbResult.analysis_data,
          id: dbResult.id,
          createdAt: dbResult.created_at,
          // Asegurar que los campos básicos estén disponibles
          fileName: dbResult.file_name,
          fileSize: dbResult.file_size,
          fileType: dbResult.file_type,
          mimeType: dbResult.mime_type,
          risk: dbResult.risk_level
        }))
        setAnalysisResults(convertedResults)
      }
    } catch (error) {
      console.error('Error loading user analyses:', error)
    }
  }

  const handleLogin = async (email: string, password: string) => {
    // La autenticación ya se maneja en el contexto
    setCurrentView("dashboard")
    return true
  }

  const handleRegister = async (email: string, password: string, company: string) => {
    // La autenticación ya se maneja en el contexto
    setCurrentView("dashboard")
    setShowRegisterModal(false)
    return true
  }

  const handleLogout = async () => {
    await signOut()
    setCurrentView("landing")
    setAnalysisResults([])
  }

  const handleSectionChange = (section: string) => {
    setActiveSection(section)
    setIsMobileMenuOpen(false) // Close mobile menu when navigating
  }

  // File analysis functions
  const analyzeFile = async (file: File) => {
    setIsAnalyzing(true)
    setProgress(0)

    try {
      const formData = new FormData()
      formData.append('file', file)

      // Simular progreso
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
        throw new Error('Error analyzing file')
      }

      const result = await response.json()
      
      // Guardar en Supabase si el usuario está autenticado
      if (user) {
        try {
          const analysisData = {
            user_id: user.id,
            file_name: result.fileName,
            file_size: result.fileSize,
            file_type: result.fileType,
            mime_type: result.mimeType,
            risk_level: result.risk,
            analysis_data: result
          }
          
          const { data: savedAnalysis, error } = await analysisService.createAnalysis(analysisData)
          
          if (error) {
            console.error('Error saving analysis to database:', error)
          } else if (savedAnalysis) {
            // Agregar el ID de la base de datos al resultado
            result.id = savedAnalysis.id
            result.createdAt = savedAnalysis.created_at
          }
        } catch (error) {
          console.error('Error saving analysis to database:', error)
        }
      }

      setAnalysisResults(prev => [result, ...prev])
      
      return result
    } catch (error) {
      console.error('Error analyzing file:', error)
      throw error
    } finally {
      setIsAnalyzing(false)
      setProgress(0)
    }
  }

  const exportAnalysis = (analysis: any) => {
    const dataStr = JSON.stringify(analysis, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${analysis.fileName}_analysis.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const removeAnalysis = async (index: number) => {
    const result = analysisResults[index]
    
    // Eliminar de Supabase si tiene ID
    if (result.id && user) {
      try {
        await analysisService.deleteAnalysis(result.id)
      } catch (error) {
        console.error('Error deleting analysis from database:', error)
      }
    }
    
    setAnalysisResults(prev => prev.filter((_, i) => i !== index))
  }

  const handleViewReport = (result: FileAnalysisResult) => {
    setSelectedResult(result)
    setShowModal(true)
  }

  const handleSaveToArchive = (result: FileAnalysisResult) => {
    // The result is already in analysisResults, so we just need to navigate to Archive
    setActiveSection("Archivo")
  }

  const renderActiveSection = () => {
    switch (activeSection) {
      case "Dashboard":
        return (
          <div className="space-y-4 md:space-y-6">
            <StatsCards analysisResults={analysisResults} />
            <MetadataTable 
              analysisResults={analysisResults} 
              onViewFile={(file) => {
                setSelectedResult(file)
                setShowModal(true)
              }}
            />
          </div>
        )

      case "File Analysis":
        return (
          <div className="max-w-6xl mx-auto">
            <FileAnalysis 
              analysisResults={analysisResults}
              isAnalyzing={isAnalyzing}
              progress={progress}
              onAnalyzeFile={analyzeFile}
              onExport={exportAnalysis}
              onRemove={removeAnalysis}
              onViewReport={handleViewReport}
              onSaveToArchive={handleSaveToArchive}
            />
          </div>
        )
      case "Archivo":
        return (
          <div className="max-w-7xl mx-auto">
            <FileArchive 
              analysisResults={analysisResults} 
              onExport={exportAnalysis} 
              onRemove={removeAnalysis} 
            />
          </div>
        )
      case "Reports":
        return (
          <div className="max-w-7xl mx-auto">
            <Reports />
          </div>
        )
      case "Database":
        return (
          <div className="max-w-7xl mx-auto">
            <DatabaseManagement />
          </div>
        )
      case "Settings":
        return (
          <div className="max-w-4xl mx-auto">
            <Settings />
          </div>
        )
      default:
        return (
          <div className="space-y-4 md:space-y-6">
            <StatsCards analysisResults={analysisResults} />
            <MetadataTable analysisResults={analysisResults} />
          </div>
        )
    }
  }

  // Mostrar loading mientras se verifica la autenticación
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="vibrancy-label">Cargando...</p>
        </div>
      </div>
    )
  }

  // Landing page view
  if (currentView === "landing") {
    return (
      <>
        <HeroUpload onRegisterRequired={() => setShowRegisterModal(true)} />
        <TechnicalOverview />
        <RoadmapGantt />
        <Footer />
        <RegisterModal
          isOpen={showRegisterModal}
          onClose={() => setShowRegisterModal(false)}
          onRegister={handleRegister}
        />
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={() => setCurrentView("login")}
            className="px-4 py-2 text-sm font-medium vibrancy-label liquid-glass-thin border border-yellow-500/30 rounded-lg hover:bg-yellow-500/10 transition-colors"
          >
            {t('auth.navigation.alreadyHaveAccount')}
          </button>
        </div>
      </>
    )
  }

  // Login view
  if (currentView === "login") {
    return (
      <>
        <LoginForm onLogin={handleLogin} />
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={() => setCurrentView("landing")}
            className="px-4 py-2 text-sm font-medium vibrancy-label liquid-glass-thin border border-yellow-500/30 rounded-lg hover:bg-yellow-500/10 transition-colors"
          >
            {t('auth.navigation.back')}
          </button>
        </div>
      </>
    )
  }

  // Dashboard view (existing code)
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      <Sidebar
        onLogout={handleLogout}
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        isMobileMenuOpen={isMobileMenuOpen}
        onMobileMenuClose={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-background/80 backdrop-blur-sm border-b border-border/50 p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold vibrancy-label">{activeSection}</h1>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-md hover:bg-accent"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {renderActiveSection()}
        </main>
      </div>

      {/* Analysis Full View Modal */}
      {showModal && selectedResult && (
        <AnalysisFullView
          result={selectedResult}
          onClose={() => {
            setShowModal(false)
            setSelectedResult(null)
          }}
          onExport={() => exportAnalysis(selectedResult)}
          onRemove={() => {
            const index = analysisResults.findIndex(result => 
              result.fileName === selectedResult.fileName && 
              (typeof result.hash === 'string' ? result.hash : result.hash?.md5) === 
              (typeof selectedResult.hash === 'string' ? selectedResult.hash : selectedResult.hash?.md5)
            )
            if (index !== -1) {
              removeAnalysis(index)
            }
            setShowModal(false)
            setSelectedResult(null)
          }}
        />
      )}
    </div>
  )
}
