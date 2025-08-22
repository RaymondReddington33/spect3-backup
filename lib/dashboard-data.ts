import { FileAnalysisResult } from "@/types/analysis"

export interface DashboardStats {
  totalFiles: number
  avgProcessingTime: number
  successRate: number
  totalAlerts: number
  totalWarnings: number
  totalErrors: number
  encryptedFiles: number
  suspiciousFiles: number
  totalSize: number
  avgFileSize: number
  highRiskFiles: number
  mediumRiskFiles: number
  lowRiskFiles: number
}

export interface RecentFile {
  id: string
  filename: string
  type: string
  size: string
  author: string
  created: string
  status: string
  risk: string
  warnings: number
  errors: number
}

export function calculateDashboardStats(analysisResults: FileAnalysisResult[]): DashboardStats {
  if (analysisResults.length === 0) {
    return {
      totalFiles: 0,
      avgProcessingTime: 0,
      successRate: 100,
      totalAlerts: 0,
      totalWarnings: 0,
      totalErrors: 0,
      encryptedFiles: 0,
      suspiciousFiles: 0,
      totalSize: 0,
      avgFileSize: 0,
      highRiskFiles: 0,
      mediumRiskFiles: 0,
      lowRiskFiles: 0,
    }
  }

  const totalFiles = analysisResults.length
  const totalWarnings = analysisResults.reduce((sum, file) => sum + (file.warnings?.length || 0), 0)
  const totalErrors = analysisResults.reduce((sum, file) => sum + (file.errors?.length || 0), 0)
  const totalAlerts = totalWarnings + totalErrors
  
  const encryptedFiles = analysisResults.filter(file => file.metadata?.security?.isEncrypted).length
  const suspiciousFiles = analysisResults.filter(file => file.metadata?.security?.suspiciousPatterns?.length > 0).length
  
  const totalSize = analysisResults.reduce((sum, file) => sum + (file.fileSize || 0), 0)
  const avgFileSize = totalSize / totalFiles
  
  const highRiskFiles = analysisResults.filter(file => file.risk === 'high').length
  const mediumRiskFiles = analysisResults.filter(file => file.risk === 'medium').length
  const lowRiskFiles = analysisResults.filter(file => file.risk === 'low').length
  
  // Calcular tiempo promedio de procesamiento (simulado basado en el tamaño del archivo)
  const avgProcessingTime = analysisResults.reduce((sum, file) => {
    const baseTime = 0.5 // tiempo base en segundos
    const sizeFactor = (file.fileSize || 0) / (1024 * 1024) // factor basado en MB
    return sum + (baseTime + sizeFactor * 0.1)
  }, 0) / totalFiles
  
  // Calcular tasa de éxito (archivos sin errores críticos)
  const successfulFiles = analysisResults.filter(file => (file.errors?.length || 0) === 0).length
  const successRate = (successfulFiles / totalFiles) * 100

  return {
    totalFiles,
    avgProcessingTime,
    successRate,
    totalAlerts,
    totalWarnings,
    totalErrors,
    encryptedFiles,
    suspiciousFiles,
    totalSize,
    avgFileSize,
    highRiskFiles,
    mediumRiskFiles,
    lowRiskFiles,
  }
}

export function getRecentFiles(analysisResults: FileAnalysisResult[]): RecentFile[] {
  return analysisResults
    .sort((a, b) => {
      const dateA = new Date(a.metadata?.basic?.modified || a.metadata?.basic?.created || Date.now())
      const dateB = new Date(b.metadata?.basic?.modified || b.metadata?.basic?.created || Date.now())
      return dateB.getTime() - dateA.getTime()
    })
    .slice(0, 10)
    .map((file, index) => {
      const fileType = file.fileType?.toUpperCase() || 'UNKNOWN'
      const fileSize = formatFileSize(file.fileSize || 0)
      const author = file.metadata?.basic?.author || 
                    file.metadata?.exif?.artist || 
                    file.metadata?.document?.author || 
                    'Unknown'
      
      const createdDate = file.metadata?.basic?.created || 
                         file.metadata?.basic?.modified || 
                         new Date().toISOString()
      const created = new Date(createdDate).toLocaleString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
      
      const status = (file.errors?.length || 0) > 0 ? 'Error' : 'Processed'
      const risk = file.risk?.charAt(0).toUpperCase() + file.risk?.slice(1) || 'Unknown'
      
      return {
        id: (index + 1).toString(),
        filename: file.fileName,
        type: fileType,
        size: fileSize,
        author,
        created,
        status,
        risk,
        warnings: file.warnings?.length || 0,
        errors: file.errors?.length || 0,
      }
    })
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

export function getStatsChange(currentStats: DashboardStats, previousStats?: DashboardStats) {
  if (!previousStats) {
    return {
      totalFiles: '+0%',
      avgProcessingTime: '+0%',
      successRate: '+0%',
      totalAlerts: '+0',
    }
  }

  const calculateChange = (current: number, previous: number, isPercentage = false) => {
    if (previous === 0) return current > 0 ? '+100%' : '+0%'
    
    const change = ((current - previous) / previous) * 100
    const sign = change >= 0 ? '+' : ''
    
    if (isPercentage) {
      return `${sign}${change.toFixed(1)}%`
    } else {
      return `${sign}${Math.round(change)}%`
    }
  }

  return {
    totalFiles: calculateChange(currentStats.totalFiles, previousStats.totalFiles),
    avgProcessingTime: calculateChange(currentStats.avgProcessingTime, previousStats.avgProcessingTime),
    successRate: calculateChange(currentStats.successRate, previousStats.successRate, true),
    totalAlerts: currentStats.totalAlerts > previousStats.totalAlerts ? 
      `+${currentStats.totalAlerts - previousStats.totalAlerts}` : 
      `${currentStats.totalAlerts - previousStats.totalAlerts}`,
  }
} 