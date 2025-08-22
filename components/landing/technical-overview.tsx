"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LANDING_CONFIG } from "@/lib/landing-config"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/translations"
import { Shield, Search, Database, Zap, Eye, Target, Network, Lock } from "lucide-react"

export function TechnicalOverview() {
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  const capabilities = [
    {
      icon: Shield,
      title: t('technicalOverview.capabilities.metadata.title'),
      description: t('technicalOverview.capabilities.metadata.description'),
      features: t('technicalOverview.capabilities.metadata.features') || []
    },
    {
      icon: Search,
      title: t('technicalOverview.capabilities.threats.title'),
      description: t('technicalOverview.capabilities.threats.description'),
      features: t('technicalOverview.capabilities.threats.features') || []
    },
    {
      icon: Database,
      title: t('technicalOverview.capabilities.fingerprinting.title'),
      description: t('technicalOverview.capabilities.fingerprinting.description'),
      features: t('technicalOverview.capabilities.fingerprinting.features') || []
    },
    {
      icon: Zap,
      title: t('technicalOverview.capabilities.integration.title'),
      description: t('technicalOverview.capabilities.integration.description'),
      features: t('technicalOverview.capabilities.integration.features') || []
    }
  ]

  return (
    <section className={`${LANDING_CONFIG.background} ${LANDING_CONFIG.section.fullWidth}`}>
      <div className={`${LANDING_CONFIG.section.padding} ${LANDING_CONFIG.section.maxWidth}`}>
        <div className="text-center mb-12 md:mb-16">
          <h2 className={LANDING_CONFIG.typography.sectionTitle}>
            {t('technicalOverview.title')}
          </h2>
          <p className={LANDING_CONFIG.typography.sectionSubtitle}>
            {t('technicalOverview.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {capabilities.map((capability, index) => {
            const IconComponent = capability.icon
            const features = Array.isArray(capability.features) ? capability.features : []
            
            return (
              <Card key={index} className={`${LANDING_CONFIG.components.card} p-6`}>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                      <IconComponent className="w-5 h-5 text-yellow-400" />
                    </div>
                    <h3 className="text-lg font-semibold vibrancy-label">{capability.title}</h3>
                  </div>
                  <p className="vibrancy-secondary-label text-sm">{capability.description}</p>
                  <div className="space-y-2">
                    {features.map((feature: string, featureIndex: number) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                        <span className="text-xs vibrancy-tertiary-label">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Additional Features Section */}
        <div className="mt-12 md:mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold vibrancy-label mb-4">
              {t('technicalOverview.additionalFeatures.title')}
            </h3>
            <p className="vibrancy-secondary-label">
              {t('technicalOverview.additionalFeatures.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {(t('technicalOverview.additionalFeatures.items') || []).map((item: any, index: number) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg liquid-glass-thin border border-yellow-500/10">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span className="text-sm vibrancy-secondary-label">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
