"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Logo } from "@/components/logo"
import { Eye, EyeOff, Shield } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/translations"
import { useAuth } from "@/lib/auth-context"

interface LoginFormProps {
  onLogin: (email: string, password: string) => Promise<boolean>
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  
  const { language } = useLanguage()
  const { signIn } = useAuth()
  const t = (key: string) => getTranslation(language, key)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const { error: authError } = await signIn(email, password)
      
      if (authError) {
        setError(authError.message || t('auth.login.invalidCredentials'))
      } else {
        // Si no hay error, la autenticación fue exitosa
        await onLogin(email, password)
      }
    } catch (err) {
      setError(t('auth.login.errorOccurred'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="liquid-glass border-border/50 golden-glow">
          <CardHeader className="text-center space-y-4">
            <Logo size="lg" className="justify-center" />
            <div>
              <CardTitle className="text-2xl font-bold vibrancy-label golden-text-glow">{t('auth.login.title')}</CardTitle>
              <CardDescription className="vibrancy-secondary-label">
                {t('auth.login.subtitle')}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="vibrancy-label">
                  {t('auth.login.email')}
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="agent@spect3.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="liquid-glass-thin"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="vibrancy-label">
                  {t('auth.login.password')}
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder={t('auth.login.passwordPlaceholder')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="liquid-glass-thin pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 vibrancy-tertiary-label" />
                    ) : (
                      <Eye className="h-4 w-4 vibrancy-tertiary-label" />
                    )}
                  </Button>
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full liquid-glass-thin golden-glow"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    {t('auth.login.signingIn')}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    {t('auth.login.signIn')}
                  </div>
                )}
              </Button>

              <div className="text-center">
                <p className="text-sm vibrancy-tertiary-label">
                  {t('auth.login.demoCredentials')}
                </p>
                <p className="text-xs vibrancy-tertiary-label mt-1">
                  agent@spect3.com / demo123
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
