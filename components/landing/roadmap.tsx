"use client"

import type React from "react"
import { useState } from "react"
import * as Progress from "@radix-ui/react-progress"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LANDING_CONFIG } from "@/lib/landing-config"

interface RoadmapPhase {
  id: string
  name: string
  period: string
  progress: number
  status: "completed" | "current" | "planned"
  color: string
  description: string
  features: string[]
}

const roadmapData: RoadmapPhase[] = [
  {
    id: "phase-1",
    name: "Fundación de Inteligencia",
    period: "Q1 2025",
    progress: 75,
    status: "current",
    color: "from-yellow-400 to-amber-500",
    description: "Plataforma base con capacidades esenciales de análisis forense y detección de amenazas",
    features: [
      "Análisis de metadatos EXIF/XMP/IPTC completo",
      "Detección de malware y amenazas conocidas",
      "Extracción de información geográfica",
      "Reportes técnicos automatizados",
      "Dashboard de monitoreo en tiempo real",
      "API REST para integraciones básicas"
    ]
  },
  {
    id: "phase-2",
    name: "Inteligencia Avanzada",
    period: "Q2 2025",
    progress: 0,
    status: "planned",
    color: "from-blue-400 to-cyan-500",
    description: "Capacidades de IA y machine learning para detección predictiva y análisis comportamental",
    features: [
      "IA para detección de esteganografía avanzada",
      "Análisis predictivo de amenazas",
      "Correlación automática de patrones",
      "Detección de deepfakes y manipulación",
      "Análisis de redes de comunicación",
      "Integración con threat intelligence feeds"
    ]
  },
  {
    id: "phase-3",
    name: "Operaciones Distribuidas",
    period: "Q3 2025",
    progress: 0,
    status: "planned",
    color: "from-green-400 to-emerald-500",
    description: "Arquitectura distribuida para operaciones multi-sitio y colaboración inter-agencias",
    features: [
      "Despliegue multi-nodo distribuido",
      "Sincronización segura entre sitios",
      "Colaboración inter-agencias",
      "Análisis distribuido de big data",
      "Redundancia y alta disponibilidad",
      "Federación de bases de datos"
    ]
  },
  {
    id: "phase-4",
    name: "Inteligencia Cuántica",
    period: "Q4 2025",
    progress: 0,
    status: "planned",
    color: "from-purple-400 to-violet-500",
    description: "Preparación para criptografía post-cuántica y análisis de próxima generación",
    features: [
      "Algoritmos resistentes a computación cuántica",
      "Análisis cuántico de patrones complejos",
      "Criptografía post-cuántica",
      "Detección de amenazas cuánticas",
      "Simulación de escenarios avanzados",
      "Integración con sistemas cuánticos"
    ]
  },
  {
    id: "phase-5",
    name: "Ecosistema Global",
    period: "Q1-Q2 2026",
    progress: 0,
    status: "planned",
    color: "from-red-400 to-rose-500",
    description: "Plataforma global integrada con capacidades de inteligencia artificial general",
    features: [
      "AGI para análisis contextual completo",
      "Integración con satélites y sensores IoT",
      "Análisis predictivo geopolítico",
      "Simulación de escenarios complejos",
      "Interfaz de realidad aumentada",
      "Automatización completa de workflows"
    ]
  }
]

const statusColors = {
  completed: "bg-green-500/20 text-green-400 border-green-500/30",
  current: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  planned: "bg-blue-500/20 text-blue-400 border-blue-500/30",
}

export function Roadmap() {
  const [selectedPhase, setSelectedPhase] = useState<string | null>(null)

  return (
    <div className={`${LANDING_CONFIG.background} ${LANDING_CONFIG.section.fullWidth}`}>
      <div className={`${LANDING_CONFIG.section.padding} ${LANDING_CONFIG.section.maxWidth}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full liquid-glass-thin vibrancy-tertiary-label border border-yellow-500/20 mb-6">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Evolución Tecnológica</span>
          </div>

          <h2 className={LANDING_CONFIG.typography.title}>
            Roadmap de Desarrollo
          </h2>

          <p className={LANDING_CONFIG.typography.subtitle}>
            Nuestra visión a largo plazo para transformar las operaciones de inteligencia y seguridad con tecnología de
            vanguardia.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mb-16">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-400/50 via-amber-500/50 to-yellow-400/50"></div>
          
          {roadmapData.map((phase, index) => (
            <div key={phase.id} className="relative flex items-start gap-8 mb-12">
              {/* Timeline Dot */}
              <div className="relative z-10 flex-shrink-0">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${phase.color} flex items-center justify-center shadow-lg border-4 border-black/20`}>
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
                {phase.status === "current" && (
                  <div className="absolute -inset-2 bg-yellow-400/20 rounded-full animate-ping"></div>
                )}
                  </div>

                  {/* Content */}
              <div className="flex-1 pt-2">
                <div className="flex items-center gap-4 mb-4">
                  <h3 className="text-2xl font-bold vibrancy-label">{phase.name}</h3>
                  <Badge className={statusColors[phase.status]}>{phase.status}</Badge>
                  <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">{phase.period}</Badge>
                        </div>
                
                <p className="vibrancy-secondary-label mb-6 text-lg">{phase.description}</p>
                
                {/* Progress */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm vibrancy-secondary-label">Progreso</span>
                    <span className="text-sm font-semibold vibrancy-label">{phase.progress}%</span>
                      </div>
                  <Progress.Root className="relative overflow-hidden bg-black/20 rounded-full w-full h-3">
                    <Progress.Indicator
                      className={`bg-gradient-to-r ${phase.color} h-full transition-all duration-300 ease-out rounded-full`}
                      style={{ width: `${phase.progress}%` }}
                    />
                  </Progress.Root>
                      </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {phase.features.slice(0, 4).map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3 p-3 rounded-lg liquid-glass-thin border border-yellow-500/10">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full flex-shrink-0"></div>
                      <span className="text-sm vibrancy-secondary-label">{feature}</span>
                    </div>
                  ))}
                          </div>

                {/* Expand/Collapse Button */}
                              <Button
                  onClick={() => setSelectedPhase(selectedPhase === phase.id ? null : phase.id)}
                  variant="ghost"
                  className="text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/10"
                              >
                  {selectedPhase === phase.id ? "Ocultar Detalles" : "Ver Todas las Funcionalidades"}
                              </Button>

                {/* Expanded Features */}
                {selectedPhase === phase.id && (
                  <div className="mt-6 p-6 liquid-glass-thin border border-yellow-500/20 rounded-lg animate-in slide-in-from-top-4 duration-500">
                    <h4 className="font-semibold vibrancy-label mb-4">Todas las Funcionalidades:</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {phase.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-3 p-3 rounded-lg liquid-glass-thin border border-yellow-500/10">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full flex-shrink-0"></div>
                          <span className="text-sm vibrancy-secondary-label">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}
                    </div>
                  </div>
          ))}
                </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-8 justify-center mb-16">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-lg"></div>
            <span className="text-sm vibrancy-secondary-label">En Progreso</span>
                    </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-lg"></div>
            <span className="text-sm vibrancy-secondary-label">Planificado</span>
                </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg"></div>
            <span className="text-sm vibrancy-secondary-label">Completado</span>
          </div>
        </div>

        {/* Call to Action */}
          <div className="text-center">
          <h3 className="text-3xl font-bold vibrancy-label mb-6">Únete al Futuro de la Inteligencia</h3>
          <p className="vibrancy-secondary-label mb-8 max-w-2xl mx-auto text-lg">
              Spect3 está diseñado para evolucionar con las amenazas emergentes. Nuestro roadmap refleja años de
              investigación en colaboración con centros de inteligencia líderes mundiales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className={LANDING_CONFIG.components.button}>
                Solicitar Demo Personalizada
              </Button>
              <Button variant="ghost" className="border border-yellow-500/30 hover:bg-yellow-500/10 vibrancy-label">
                Descargar Roadmap Técnico
              </Button>
            </div>
          </div>
      </div>
    </div>
  )
}
