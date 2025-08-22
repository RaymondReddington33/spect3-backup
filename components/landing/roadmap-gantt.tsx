"use client"

import type React from "react"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LANDING_CONFIG } from "@/lib/landing-config"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/translations"

interface GanttMilestone {
  id: number
  version: string
  title: string
  description: string
  startMonth: number
  endMonth: number
  status: "current" | "planned" | "completed"
  features: string[]
}

export function RoadmapGantt() {
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  const ganttData: GanttMilestone[] = [
    {
      id: 1,
      version: "v1.0",
      title: "Core DFIR Platform",
      description: "Plataforma base de análisis forense digital",
      startMonth: 8, // Agosto
      endMonth: 12, // Diciembre
      status: "completed",
      features: ["Análisis forense básico", "Extracción de metadatos EXIF/XMP", "Detección de malware signatures", "Reportes automatizados", "Google Hacking básico", "Descubrimiento de archivos ofimáticos"]
    },
    {
      id: 2,
      version: "v1.5",
      title: "Advanced Analytics",
      description: "Analytics avanzados con Machine Learning",
      startMonth: 1, // Enero
      endMonth: 6, // Junio
      status: "current",
      features: ["Machine Learning para detección de anomalías", "Correlación automática de IOCs", "API REST para integraciones SIEM", "Dashboard de threat intelligence", "Bing Hacking avanzado", "Mapeo de red y subdominios"]
    },
    {
      id: 3,
      version: "v2.0",
      title: "Enterprise Security",
      description: "Seguridad empresarial y certificaciones",
      startMonth: 2, // Febrero
      endMonth: 7, // Julio
      status: "planned",
      features: ["Análisis de tráfico de red en tiempo real", "Integración con plataformas SOAR", "Certificación Common Criteria EAL4+", "Deployment on-premise y cloud híbrido", "Transferencia de zonas DNS", "Integración con Burp y Metasploit"]
    }
  ]

  const months = [
    "AGO", "SEP", "OCT", "NOV", "DIC", "ENE",
    "FEB", "MAR", "ABR", "MAY", "JUN", "JUL"
  ]

  const getMilestonePosition = (startMonth: number) => {
    // Normalizar meses para el cálculo (AGO=8, SEP=9, ..., JUL=7)
    let normalizedMonth = startMonth
    if (startMonth < 8) {
      normalizedMonth = startMonth + 12 // Para meses del siguiente año
    }
    return ((normalizedMonth - 8) / 12) * 100
  }

  const getMilestoneWidth = (startMonth: number, endMonth: number) => {
    let duration = endMonth - startMonth + 1
    if (endMonth < startMonth) {
      // Si cruza el año, calcular correctamente
      duration = (12 - startMonth + 1) + endMonth
    }
    return (duration / 12) * 100
  }

  return (
    <div className={`${LANDING_CONFIG.background} ${LANDING_CONFIG.section.fullWidth}`}>
      <div className={`${LANDING_CONFIG.section.padding} ${LANDING_CONFIG.section.maxWidth}`}>
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className={LANDING_CONFIG.typography.sectionTitle}>
            {t('roadmap.title')}
          </h2>
          <p className={LANDING_CONFIG.typography.sectionSubtitle}>
            {t('roadmap.subtitle')}
          </p>
        </div>

        {/* Gantt Chart */}
        <Card className={`${LANDING_CONFIG.components.card} p-4`}>
                      {/* Timeline Header */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <div className="w-32 sm:w-40 md:w-48 flex-shrink-0">
                  <span className="text-xs sm:text-sm font-medium vibrancy-label">Fases</span>
                </div>
                <div className="flex-1 flex justify-between px-1">
                  {months.map((month, index) => (
                    <div key={index} className="text-center flex-1">
                      <div className="text-[10px] xs:text-xs sm:text-xs vibrancy-secondary-label mb-1">{month}</div>
                      <div className="h-1 bg-gray-600/30 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          {/* Gantt Rows */}
          <div className="space-y-3">
            {ganttData.map((milestone, index) => (
              <div key={milestone.id} className="relative">
                <div className="flex flex-col lg:flex-row lg:items-center gap-2 sm:gap-3">
                  {/* Milestone Info */}
                  <div className="w-full lg:w-32 sm:lg:w-40 md:lg:w-48 flex-shrink-0">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge className={
                          milestone.status === "current" ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" :
                          milestone.status === "planned" ? "bg-amber-500/20 text-amber-400 border-amber-500/30" :
                          "bg-green-500/20 text-green-400 border-green-500/30"
                        }>
                          {milestone.status === "current" ? t('roadmap.phases.current') : 
                           milestone.status === "planned" ? t('roadmap.phases.planned') : t('roadmap.phases.completed')}
                        </Badge>
                        <span className="text-[10px] sm:text-xs vibrancy-secondary-label">{milestone.version}</span>
                      </div>
                      <h3 className="font-semibold vibrancy-label text-sm sm:text-base">{milestone.title}</h3>
                      <p className="text-[10px] sm:text-xs vibrancy-secondary-label">{milestone.description}</p>
                    </div>
                  </div>

                                    {/* Gantt Bar */}
                  <div className="flex-1 relative">
                    <div className="relative h-5 sm:h-6 bg-gray-800/30 rounded-lg border border-gray-700 overflow-hidden mb-2">
                      {/* Background Months */}
                      <div className="absolute inset-0 flex">
                        {months.map((_, monthIndex) => (
                          <div key={monthIndex} className="flex-1 border-r border-gray-700/50 last:border-r-0"></div>
                        ))}
                      </div>

                      {/* Gantt Bar */}
                      <div
                        className={`absolute top-0.5 sm:top-1 bottom-0.5 sm:bottom-1 rounded-md transition-all duration-300 ${
                          milestone.status === "current" 
                            ? "bg-yellow-500/60 border border-yellow-400/30" 
                            : milestone.status === "planned"
                            ? "bg-amber-500/60 border border-amber-400/30"
                            : "bg-green-500/60 border border-green-400/30"
                        }`}
                        style={{
                          left: `${getMilestonePosition(milestone.startMonth)}%`,
                          width: `${getMilestoneWidth(milestone.startMonth, milestone.endMonth)}%`,
                        }}
                      >
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-[10px] sm:text-xs font-medium text-white px-1 sm:px-2">
                            {milestone.status === "current" ? "ACTUAL" : 
                             milestone.status === "planned" ? "PLANIFICADO" : "COMPLETADO"}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Features Inline Below Timeline */}
                    <div 
                      className="text-[10px] sm:text-xs vibrancy-secondary-label mt-1"
                      style={{
                        marginLeft: `${getMilestonePosition(milestone.startMonth)}%`,
                        width: `${getMilestoneWidth(milestone.startMonth, milestone.endMonth)}%`,
                      }}
                    >
                      {milestone.features.join(" • ")}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 sm:gap-4 justify-center mt-6 pt-4 border-t border-gray-700">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-yellow-500/60 rounded-full"></div>
              <span className="text-[10px] sm:text-xs vibrancy-secondary-label">{t('roadmap.phases.current')}</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-amber-500/60 rounded-full"></div>
              <span className="text-[10px] sm:text-xs vibrancy-secondary-label">{t('roadmap.phases.planned')}</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500/60 rounded-full"></div>
              <span className="text-[10px] sm:text-xs vibrancy-secondary-label">{t('roadmap.phases.completed')}</span>
            </div>
          </div>
        </Card>

        {/* Call to Action */}
        <div className="text-center mt-8">
          <h3 className="text-2xl font-bold vibrancy-label mb-4">{t('roadmap.callToAction.title')}</h3>
          <p className="vibrancy-secondary-label mb-6 max-w-2xl mx-auto">
            {t('roadmap.callToAction.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className={LANDING_CONFIG.components.button}
              onClick={() => window.open('https://calendly.com/spect3/demo', '_blank')}
            >
              {t('roadmap.callToAction.button')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
} 