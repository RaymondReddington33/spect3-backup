'use client'

import { Shield } from "lucide-react"
import { LANDING_CONFIG } from "@/lib/landing-config"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/translations"

export function Footer() {
  const { language, setLanguage } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  return (
    <footer className={`${LANDING_CONFIG.background} ${LANDING_CONFIG.section.fullWidth}`}>
      <div className="py-6 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 font-medium">Spect3</span>
            <span>© 2025 Intelligence Platform</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span>ISO 27001 • SOC 2</span>
            <span>ops@spect3.com</span>
            <span>GDPR Compliant</span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-400">{t('footer.language')}</span>
            <div className="flex gap-1">
              <button
                onClick={() => setLanguage('es')}
                className={`px-2 py-0.5 rounded text-xs transition-colors ${
                  language === 'es'
                    ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    : 'text-gray-400 hover:text-yellow-400 hover:bg-yellow-500/10'
                }`}
              >
                {t('footer.languages.es')}
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 rounded text-xs transition-colors ${
                  language === 'en'
                    ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    : 'text-gray-400 hover:text-yellow-400 hover:bg-yellow-500/10'
                }`}
              >
                {t('footer.languages.en')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
