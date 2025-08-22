"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/translations"

interface RegisterModalProps {
  isOpen: boolean
  onClose: () => void
  onRegister: (email: string, password: string, company: string) => void
}

export function RegisterModal({ isOpen, onClose, onRegister }: RegisterModalProps) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    company: "",
    sector: "",
  })

  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onRegister(formData.email, formData.password, formData.company)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <Card className="w-full max-w-md liquid-glass-regular border-yellow-500/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold vibrancy-label">{t('auth.register.title')}</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium vibrancy-label mb-2">{t('auth.register.corporateEmail')}</label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              className="liquid-glass-thin border-yellow-500/30"
              placeholder={t('auth.register.emailPlaceholder')}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium vibrancy-label mb-2">{t('auth.register.password')}</label>
            <Input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
              className="liquid-glass-thin border-yellow-500/30"
              placeholder={t('auth.register.passwordPlaceholder')}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium vibrancy-label mb-2">{t('auth.register.organization')}</label>
            <Input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
              className="liquid-glass-thin border-yellow-500/30"
              placeholder={t('auth.register.organizationPlaceholder')}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium vibrancy-label mb-2">{t('auth.register.sector')}</label>
            <select
              value={formData.sector}
              onChange={(e) => setFormData((prev) => ({ ...prev, sector: e.target.value }))}
              className="w-full p-3 rounded-md liquid-glass-thin border border-yellow-500/30 bg-transparent vibrancy-secondary-label"
              required
            >
              <option value="">{t('auth.register.selectSector')}</option>
              <option value="intelligence">{t('auth.register.sectors.intelligence')}</option>
              <option value="military">{t('auth.register.sectors.military')}</option>
              <option value="ngo">{t('auth.register.sectors.ngo')}</option>
              <option value="political">{t('auth.register.sectors.political')}</option>
              <option value="corporate">{t('auth.register.sectors.corporate')}</option>
              <option value="government">{t('auth.register.sectors.government')}</option>
            </select>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-yellow-400/40 via-amber-500/30 to-yellow-600/40 hover:from-yellow-400/60 hover:via-amber-500/50 hover:to-yellow-600/60 border border-yellow-500/30"
          >
            {t('auth.register.createAccountButton')}
          </Button>
        </form>

        <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-yellow-400/10 via-amber-500/10 to-yellow-600/10 border border-yellow-500/20">
          <p className="text-xs vibrancy-secondary-label text-center">
            {t('auth.register.termsText')}
          </p>
        </div>
      </Card>
    </div>
  )
}
