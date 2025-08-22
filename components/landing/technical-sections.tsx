"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface SectorData {
  id: string
  name: string
  icon: React.ReactNode
  description: string
  useCases: string[]
  features: string[]
  threats: string[]
  compliance: string[]
  color: string
}

const sectors: SectorData[] = [
  {
    id: "intelligence",
    name: "Centros de Inteligencia",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    description: "Análisis forense avanzado para operaciones de inteligencia nacional y contrainteligencia",
    useCases: [
      "Análisis de comunicaciones interceptadas",
      "Verificación de documentos clasificados",
      "Detección de operaciones de desinformación",
      "Análisis de metadatos en tiempo real",
    ],
    features: [
      "Extracción de metadatos EXIF/XMP completa",
      "Análisis de esteganografía avanzada",
      "Detección de canales encubiertos",
      "Correlación de patrones de comunicación",
    ],
    threats: [
      "Documentos con información clasificada filtrada",
      "Archivos con malware de espionaje",
      "Comunicaciones con esteganografía",
      "Metadatos que revelan ubicaciones sensibles",
    ],
    compliance: ["NATO RESTRICTED", "COSMIC TOP SECRET", "OTAN DIFFUSION RESTREINTE"],
    color: "from-blue-400/40 via-cyan-500/30 to-blue-600/40",
  },
  {
    id: "military",
    name: "Fuerzas Armadas",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
    description: "Seguridad operacional y análisis de amenazas para operaciones militares críticas",
    useCases: [
      "Verificación de documentos de misión",
      "Análisis de inteligencia de señales",
      "Seguridad en comunicaciones tácticas",
      "Protección de información operacional",
    ],
    features: [
      "Análisis de archivos multimedia de reconocimiento",
      "Detección de coordenadas GPS en metadatos",
      "Verificación de integridad de documentos",
      "Análisis de patrones de comunicación enemiga",
    ],
    threats: [
      "Filtración de coordenadas de bases militares",
      "Documentos con información de despliegues",
      "Archivos con malware de reconocimiento",
      "Comunicaciones interceptadas por adversarios",
    ],
    compliance: ["MIL-STD-188", "STANAG 4406", "Common Criteria EAL4+"],
    color: "from-green-400/40 via-emerald-500/30 to-green-600/40",
  },
  {
    id: "ngo",
    name: "ONGs y Organizaciones Civiles",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
    description: "Protección de activistas y verificación de evidencias para organizaciones de derechos humanos",
    useCases: [
      "Verificación de evidencias de violaciones DDHH",
      "Protección de identidad de fuentes",
      "Análisis de documentos gubernamentales filtrados",
      "Seguridad en comunicaciones sensibles",
    ],
    features: [
      "Anonimización automática de metadatos",
      "Verificación de autenticidad de evidencias",
      "Detección de manipulación digital",
      "Análisis forense de documentos legales",
    ],
    threats: [
      "Metadatos que comprometen fuentes",
      "Documentos con información de ubicación",
      "Archivos manipulados digitalmente",
      "Comunicaciones interceptadas por gobiernos",
    ],
    compliance: ["GDPR", "ISO 27001", "SOC 2 Type II"],
    color: "from-purple-400/40 via-violet-500/30 to-purple-600/40",
  },
  {
    id: "political",
    name: "Partidos Políticos",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
        />
      </svg>
    ),
    description: "Seguridad electoral y protección contra operaciones de influencia y desinformación",
    useCases: [
      "Análisis de campañas de desinformación",
      "Verificación de documentos electorales",
      "Detección de operaciones de influencia",
      "Protección de estrategias de campaña",
    ],
    features: [
      "Análisis de patrones de desinformación",
      "Detección de deepfakes y manipulación",
      "Verificación de autenticidad de encuestas",
      "Análisis de redes de influencia",
    ],
    threats: [
      "Documentos con estrategias filtradas",
      "Archivos con información de votantes",
      "Comunicaciones interceptadas por adversarios",
      "Campañas de desinformación coordinadas",
    ],
    compliance: ["Ley Electoral", "GDPR", "Transparencia Política"],
    color: "from-red-400/40 via-rose-500/30 to-red-600/40",
  },
  {
    id: "corporate",
    name: "Empresas de Alta Seguridad",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
    description: "Protección de propiedad intelectual y seguridad corporativa para empresas críticas",
    useCases: [
      "Protección de secretos comerciales",
      "Análisis de amenazas de espionaje industrial",
      "Verificación de documentos contractuales",
      "Seguridad en fusiones y adquisiciones",
    ],
    features: [
      "Detección de exfiltración de datos",
      "Análisis de comunicaciones corporativas",
      "Verificación de integridad de contratos",
      "Monitoreo de amenazas internas",
    ],
    threats: [
      "Documentos con propiedad intelectual",
      "Archivos con información financiera sensible",
      "Comunicaciones con datos de clientes",
      "Espionaje industrial por competidores",
    ],
    compliance: ["SOX", "PCI DSS", "ISO 27001", "NIST Cybersecurity Framework"],
    color: "from-orange-400/40 via-amber-500/30 to-orange-600/40",
  },
]

export function TechnicalSections() {
  const [activeSector, setActiveSector] = useState<string | null>(null)

  return (
    <div className="py-20 px-4 bg-gradient-to-br from-black via-zinc-900 to-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full liquid-glass-thin vibrancy-tertiary-label border border-yellow-500/20 mb-6">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Soluciones Especializadas por Sector</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent mb-6">
            Inteligencia Adaptada a tu Misión
          </h2>

          <p className="text-xl vibrancy-secondary-label max-w-3xl mx-auto">
            Cada sector enfrenta amenazas únicas. Spect3 se adapta a los protocolos y necesidades específicas de tu
            organización.
          </p>
        </div>

        {/* Sector Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {sectors.map((sector) => (
            <Card
              key={sector.id}
              className={`liquid-glass-regular border-yellow-500/20 p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${
                activeSector === sector.id ? "ring-2 ring-yellow-400/50" : ""
              }`}
              onClick={() => setActiveSector(activeSector === sector.id ? null : sector.id)}
            >
              <div
                className={`w-16 h-16 rounded-full bg-gradient-to-r ${sector.color} flex items-center justify-center mb-4`}
              >
                {sector.icon}
              </div>

              <h3 className="text-xl font-bold vibrancy-label mb-3">{sector.name}</h3>
              <p className="vibrancy-secondary-label text-sm mb-4">{sector.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {sector.compliance.slice(0, 2).map((comp) => (
                  <Badge key={comp} className="text-xs bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                    {comp}
                  </Badge>
                ))}
              </div>

              <Button variant="ghost" size="sm" className="w-full text-yellow-400 hover:bg-yellow-500/10">
                {activeSector === sector.id ? "Ocultar Detalles" : "Ver Detalles"}
              </Button>
            </Card>
          ))}
        </div>

        {/* Detailed View */}
        {activeSector && (
          <Card className="liquid-glass-thick border-yellow-500/20 p-8 animate-in slide-in-from-bottom-4 duration-500">
            {(() => {
              const sector = sectors.find((s) => s.id === activeSector)!
              return (
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-full bg-gradient-to-r ${sector.color} flex items-center justify-center`}
                      >
                        {sector.icon}
                      </div>
                      <h3 className="text-2xl font-bold vibrancy-label">{sector.name}</h3>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold vibrancy-label mb-3">Casos de Uso Principales</h4>
                      <ul className="space-y-2">
                        {sector.useCases.map((useCase, index) => (
                          <li key={index} className="flex items-start gap-2 vibrancy-secondary-label">
                            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold vibrancy-label mb-3">Capacidades Técnicas</h4>
                      <ul className="space-y-2">
                        {sector.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2 vibrancy-secondary-label">
                            <svg
                              className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold vibrancy-label mb-3">Amenazas Detectadas</h4>
                      <ul className="space-y-2">
                        {sector.threats.map((threat, index) => (
                          <li key={index} className="flex items-start gap-2 vibrancy-secondary-label">
                            <svg
                              className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                              />
                            </svg>
                            <span>{threat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold vibrancy-label mb-3">Cumplimiento Normativo</h4>
                      <div className="flex flex-wrap gap-2">
                        {sector.compliance.map((comp) => (
                          <Badge key={comp} className="bg-green-500/20 text-green-400 border-green-500/30">
                            {comp}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-gradient-to-r from-yellow-400/10 via-amber-500/10 to-yellow-600/10 border border-yellow-500/20">
                      <h5 className="font-semibold vibrancy-label mb-2">Implementación Personalizada</h5>
                      <p className="text-sm vibrancy-secondary-label mb-3">
                        Cada sector requiere configuraciones específicas. Nuestro equipo técnico adapta Spect3 a tus
                        protocolos y necesidades operacionales.
                      </p>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-yellow-400/40 via-amber-500/30 to-yellow-600/40 hover:from-yellow-400/60 hover:via-amber-500/50 hover:to-yellow-600/60 border border-yellow-500/30"
                      >
                        Solicitar Demo Personalizada
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })()}
          </Card>
        )}
      </div>
    </div>
  )
}
