"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Clock, CheckCircle, AlertTriangle, Shield, Database, AlertCircle, FileWarning, TrendingUp, TrendingDown } from "lucide-react"
import { DashboardStats, calculateDashboardStats, getStatsChange } from "@/lib/dashboard-data"
import { FileAnalysisResult } from "@/types/analysis"
import { useAuth } from "@/lib/auth-context"
import { analysisService } from "@/lib/database"

interface StatsCardsProps {
  analysisResults: FileAnalysisResult[]
}

export function StatsCards({ analysisResults }: StatsCardsProps) {
  const { user } = useAuth()
  const [dbStats, setDbStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  // Cargar estadísticas de la base de datos
  useEffect(() => {
    const loadDatabaseStats = async () => {
      if (!user) {
        setLoading(false)
        return
      }

      try {
        const { data, error } = await analysisService.getAnalysisStats(user.id)
        if (error) {
          console.error('Error loading database stats:', error)
        } else if (data) {
          setDbStats(data)
        }
      } catch (error) {
        console.error('Error loading database stats:', error)
      } finally {
        setLoading(false)
      }
    }

    loadDatabaseStats()
  }, [user])

  const stats = calculateDashboardStats(analysisResults)
  const changes = getStatsChange(stats)

  // Combinar estadísticas locales con las de la base de datos
  const combinedStats = {
    totalFiles: dbStats?.total || stats.totalFiles,
    highRiskFiles: dbStats?.high || stats.highRiskFiles,
    mediumRiskFiles: dbStats?.medium || 0,
    lowRiskFiles: dbStats?.low || 0,
    recentFiles: dbStats?.recent || 0,
    avgProcessingTime: stats.avgProcessingTime,
    successRate: stats.successRate,
    totalAlerts: stats.totalAlerts,
    encryptedFiles: stats.encryptedFiles,
    suspiciousFiles: stats.suspiciousFiles,
    totalSize: stats.totalSize
  }

  const statsData = [
    {
      title: "Total Files",
      value: combinedStats.totalFiles.toLocaleString(),
      change: changes.totalFiles,
      icon: FileText,
      color: "text-blue-500",
      loading: loading
    },
    {
      title: "High Risk",
      value: combinedStats.highRiskFiles.toString(),
      change: `+${combinedStats.highRiskFiles}`,
      icon: FileWarning,
      color: "text-red-600",
      loading: loading
    },
    {
      title: "Medium Risk",
      value: combinedStats.mediumRiskFiles.toString(),
      change: `+${combinedStats.mediumRiskFiles}`,
      icon: AlertTriangle,
      color: "text-yellow-500",
      loading: loading
    },
    {
      title: "Low Risk",
      value: combinedStats.lowRiskFiles.toString(),
      change: `+${combinedStats.lowRiskFiles}`,
      icon: CheckCircle,
      color: "text-green-500",
      loading: loading
    },
    {
      title: "Recent (7d)",
      value: combinedStats.recentFiles.toString(),
      change: `+${combinedStats.recentFiles}`,
      icon: Clock,
      color: "text-purple-500",
      loading: loading
    },
    {
      title: "Success Rate",
      value: `${combinedStats.successRate.toFixed(1)}%`,
      change: changes.successRate,
      icon: CheckCircle,
      color: "text-green-400",
      loading: false
    },
    {
      title: "Suspicious Files",
      value: combinedStats.suspiciousFiles.toString(),
      change: "+0",
      icon: AlertCircle,
      color: "text-orange-500",
      loading: false
    },
    {
      title: "Total Size",
      value: formatFileSize(combinedStats.totalSize),
      change: "+0%",
      icon: Database,
      color: "text-cyan-500",
      loading: false
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8">
      {statsData.map((stat) => (
        <Card key={stat.title} className="glass hover:bg-accent/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {stat.loading ? (
                <div className="h-8 w-16 bg-muted animate-pulse rounded"></div>
              ) : (
                stat.value
              )}
            </div>
            <div className="flex items-center gap-1 mt-1">
              {stat.change.startsWith("+") ? (
                <TrendingUp className="h-3 w-3 text-green-500" />
              ) : stat.change.startsWith("-") ? (
                <TrendingDown className="h-3 w-3 text-red-500" />
              ) : null}
              <p className="text-xs text-muted-foreground">
                <span className={stat.change.startsWith("+") ? "text-green-500" : stat.change.startsWith("-") ? "text-red-500" : "text-muted-foreground"}>
                  {stat.change}
                </span>
                {stat.title === "Total Files" && " from last month"}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}
