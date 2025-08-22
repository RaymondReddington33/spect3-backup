"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface ProtocolStep {
  id: string
  name: string
  description: string
  duration: string
  security: "low" | "medium" | "high" | "critical"
  automated: boolean
  details: string[]
}

const protocolSteps: ProtocolStep[] = [
  {
    id: "intake",
    name: "Recepción Segura",
    description: "Aislamiento y verificación inicial del archivo en entorno controlado",
    duration: "< 1 segundo",
    security: "critical",
    automated: true,
    details: [
      "Aislamiento en sandbox militar-grade",
      "Verificación de integridad SHA-256",
      "Detección de formato y tipo MIME",
      "Escaneo inicial de malware",
    ],
  },
  {
    id: "quarantine",
    name: "Cuarentena Activa",
    description: "Análisis profundo en entorno aislado sin conexión a red",
    duration: "2-5 segundos",
    security: "critical",
    automated: true,
    details: [
      "Ejecución en VM aislada air-gapped",
      "Análisis de comportamiento dinámico",
      "Detección de payloads ocultos",
      "Verificación de firmas digitales",
    ],
  },
  {
    id: "metadata",
    name: "Extracción de Metadatos",
    description: "Análisis forense completo de metadatos y propiedades ocultas",
    duration: "3-8 segundos",
    security: "high",
    automated: true,
    details: [
      "Extracción EXIF/XMP/IPTC completa",
      "Análisis de metadatos de aplicación",
      "Detección de información geográfica",
      "Historial de modificaciones",
    ],
  },
  {
    id: "content",
    name: "Análisis de Contenido",
    description: "Inspección profunda del contenido y estructura interna",
    duration: "5-15 segundos",
    security: "high",
    automated: true,
    details: [
      "Análisis de esteganografía avanzada",
      "Detección de canales encubiertos",
      "OCR y análisis de texto embebido",
      "Verificación de integridad estructural",
    ],
  },
  {
    id: "threat",
    name: "Evaluación de Amenazas",
    description: "Correlación con bases de datos de inteligencia y amenazas conocidas",
    duration: "2-10 segundos",
    security: "medium",
    automated: true,
    details: [
      "Comparación con IOCs conocidos",
      "Análisis de patrones de ataque",
      "Correlación con threat intelligence",
      "Evaluación de riesgo contextual",
    ],
  },
  {
    id: "classification",
    name: "Clasificación de Seguridad",
    description: "Asignación de nivel de clasificación según protocolo organizacional",
    duration: "1-3 segundos",
    security: "medium",
    automated: false,
    details: [
      "Aplicación de políticas de clasificación",
      "Etiquetado según sensibilidad",
      "Asignación de permisos de acceso",
      "Generación de alertas automáticas",
    ],
  },
  {
    id: "report",
    name: "Generación de Reporte",
    description: "Compilación de hallazgos y recomendaciones de seguridad",
    duration: "2-5 segundos",
    security: "low",
    automated: true,
    details: [
      "Reporte técnico detallado",
      "Resumen ejecutivo",
      "Recomendaciones de mitigación",
      "Evidencia forense preservada",
    ],
  },
]

const securityColors = {
  low: "bg-green-500/20 text-green-400 border-green-500/30",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  critical: "bg-red-500/20 text-red-400 border-red-500/30",
}

export function FileProtocol() {
  const [activeStep, setActiveStep] = useState<string | null>(null)
  const [simulationRunning, setSimulationRunning] = useState(false)
  const [currentSimulationStep, setCurrentSimulationStep] = useState(0)
  const [simulationProgress, setSimulationProgress] = useState(0)

  const runSimulation = async () => {
    setSimulationRunning(true)
    setCurrentSimulationStep(0)
    setSimulationProgress(0)

    for (let i = 0; i < protocolSteps.length; i++) {
      setCurrentSimulationStep(i)
      const step = protocolSteps[i]
      const duration = Number.parseInt(step.duration.split("-")[1] || step.duration.split(" ")[1]) * 1000 || 3000

      // Animate progress for current step
      const progressInterval = setInterval(() => {
        setSimulationProgress((prev) => {
          const newProgress = prev + 2
          if (newProgress >= 100) {
            clearInterval(progressInterval)
            return 100
          }
          return newProgress
        })
      }, duration / 50)

      await new Promise((resolve) => setTimeout(resolve, duration))
      setSimulationProgress(100)
      await new Promise((resolve) => setTimeout(resolve, 500))
      setSimulationProgress(0)
    }

    setSimulationRunning(false)
    setCurrentSimulationStep(0)
  }

  return (
    <div className="py-20 px-4 bg-gradient-to-br from-black via-zinc-900 to-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full liquid-glass-thin vibrancy-tertiary-label border border-yellow-500/20 mb-6">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Protocolo de Seguridad Militar</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent mb-6">
            Tratamiento de Archivos de Alto Riesgo
          </h2>

          <p className="text-xl vibrancy-secondary-label max-w-3xl mx-auto mb-8">
            Cada archivo pasa por un protocolo de 7 fases diseñado según estándares militares y de inteligencia para
            garantizar máxima seguridad operacional.
          </p>

          <Button
            onClick={runSimulation}
            disabled={simulationRunning}
            className="bg-gradient-to-r from-yellow-400/40 via-amber-500/30 to-yellow-600/40 hover:from-yellow-400/60 hover:via-amber-500/50 hover:to-yellow-600/60 border border-yellow-500/30"
          >
            {simulationRunning ? "Ejecutando Protocolo..." : "Simular Protocolo Completo"}
          </Button>
        </div>

        {/* Protocol Timeline */}
        <div className="relative mb-12">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-400/40 via-amber-500/30 to-yellow-600/40"></div>

          <div className="space-y-8">
            {protocolSteps.map((step, index) => (
              <div key={step.id} className="relative flex items-start gap-6">
                {/* Timeline Node */}
                <div
                  className={`relative z-10 w-16 h-16 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                    simulationRunning && currentSimulationStep === index
                      ? "border-yellow-400 bg-yellow-400/20 scale-110"
                      : simulationRunning && currentSimulationStep > index
                        ? "border-green-400 bg-green-400/20"
                        : "border-yellow-500/30 bg-gradient-to-r from-yellow-400/10 via-amber-500/10 to-yellow-600/10"
                  }`}
                >
                  {simulationRunning && currentSimulationStep === index ? (
                    <div className="w-6 h-6 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                  ) : simulationRunning && currentSimulationStep > index ? (
                    <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-lg font-bold vibrancy-label">{index + 1}</span>
                  )}
                </div>

                {/* Step Content */}
                <Card
                  className={`flex-1 liquid-glass-regular border-yellow-500/20 p-6 cursor-pointer transition-all duration-300 ${
                    activeStep === step.id ? "ring-2 ring-yellow-400/50 scale-105" : ""
                  } ${
                    simulationRunning && currentSimulationStep === index
                      ? "ring-2 ring-yellow-400/50 bg-yellow-400/5"
                      : ""
                  }`}
                  onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold vibrancy-label mb-2">{step.name}</h3>
                      <p className="vibrancy-secondary-label">{step.description}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={securityColors[step.security]}>{step.security.toUpperCase()}</Badge>
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                        {step.automated ? "AUTO" : "MANUAL"}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm vibrancy-secondary-label">Duración: {step.duration}</span>
                    {simulationRunning && currentSimulationStep === index && (
                      <div className="flex items-center gap-2">
                        <Progress value={simulationProgress} className="w-32" />
                        <span className="text-sm vibrancy-secondary-label">{simulationProgress}%</span>
                      </div>
                    )}
                  </div>

                  {activeStep === step.id && (
                    <div className="mt-6 pt-6 border-t border-yellow-500/20 animate-in slide-in-from-top-2 duration-300">
                      <h4 className="font-semibold vibrancy-label mb-3">Procesos Técnicos:</h4>
                      <ul className="space-y-2">
                        {step.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-start gap-2 vibrancy-secondary-label">
                            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Security Standards */}
        <Card className="liquid-glass-thick border-yellow-500/20 p-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold vibrancy-label mb-6">Estándares de Seguridad</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="vibrancy-secondary-label">ISO 27001 - Gestión de Seguridad de la Información</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="vibrancy-secondary-label">NIST Cybersecurity Framework</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="vibrancy-secondary-label">Common Criteria EAL4+ Certification</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="vibrancy-secondary-label">FIPS 140-2 Level 3 Cryptographic Standards</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="vibrancy-secondary-label">NATO RESTRICTED Protocol Compliance</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold vibrancy-label mb-6">Garantías Operacionales</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-gradient-to-r from-green-400/10 via-emerald-500/10 to-green-600/10 border border-green-500/20">
                  <h4 className="font-semibold text-green-400 mb-2">Zero Trust Architecture</h4>
                  <p className="text-sm vibrancy-secondary-label">
                    Ningún archivo es considerado seguro hasta completar el protocolo completo de verificación.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-r from-blue-400/10 via-cyan-500/10 to-blue-600/10 border border-blue-500/20">
                  <h4 className="font-semibold text-blue-400 mb-2">Air-Gapped Analysis</h4>
                  <p className="text-sm vibrancy-secondary-label">
                    Análisis en entornos completamente aislados sin conexión a red externa.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-r from-purple-400/10 via-violet-500/10 to-purple-600/10 border border-purple-500/20">
                  <h4 className="font-semibold text-purple-400 mb-2">Forensic Chain of Custody</h4>
                  <p className="text-sm vibrancy-secondary-label">
                    Preservación completa de evidencia digital para uso legal y forense.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
