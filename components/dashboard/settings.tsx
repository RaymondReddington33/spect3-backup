"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  User,
  Shield,
  Bell,
  Database,
  Key,
  Globe,
  Palette,
  Download,
  Upload,
  Trash2,
  Save,
  RefreshCw,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SettingsProps {
  className?: string
}

export function SettingsComponent({ className }: SettingsProps) {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    threats: true,
    reports: true,
    system: false,
  })

  const [security, setSecurity] = useState({
    twoFactor: true,
    sessionTimeout: "30",
    ipWhitelist: false,
    auditLog: true,
  })

  const [preferences, setPreferences] = useState({
    theme: "dark",
    language: "es",
    timezone: "Europe/Madrid",
    dateFormat: "DD/MM/YYYY",
  })

  const handleSave = () => {
    // Simulate save operation
    console.log("Settings saved")
  }

  return (
    <div className={cn("space-y-6", className)}>
      <Card className="liquid-glass-regular">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="vibrancy-label golden-text-glow">System Settings</CardTitle>
              <CardDescription className="vibrancy-secondary-label">
                Configure your Spect3 platform preferences and security
              </CardDescription>
            </div>
            <Button onClick={handleSave} className="golden-glow">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-6 liquid-glass-thin">
              <TabsTrigger value="profile" className="vibrancy-label">
                <User className="h-4 w-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="security" className="vibrancy-label">
                <Shield className="h-4 w-4 mr-2" />
                Security
              </TabsTrigger>
              <TabsTrigger value="notifications" className="vibrancy-label">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="integrations" className="vibrancy-label">
                <Database className="h-4 w-4 mr-2" />
                Integrations
              </TabsTrigger>
              <TabsTrigger value="appearance" className="vibrancy-label">
                <Palette className="h-4 w-4 mr-2" />
                Appearance
              </TabsTrigger>
              <TabsTrigger value="advanced" className="vibrancy-label">
                <Key className="h-4 w-4 mr-2" />
                Advanced
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-6 mt-6">
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">User Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="vibrancy-label">
                        First Name
                      </Label>
                      <Input id="firstName" defaultValue="Agent" className="liquid-glass-thin" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="vibrancy-label">
                        Last Name
                      </Label>
                      <Input id="lastName" defaultValue="Spect3" className="liquid-glass-thin" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="vibrancy-label">
                      Email Address
                    </Label>
                    <Input id="email" type="email" defaultValue="agent@spect3.com" className="liquid-glass-thin" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role" className="vibrancy-label">
                      Role
                    </Label>
                    <Select defaultValue="admin">
                      <SelectTrigger className="liquid-glass-thin">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Administrator</SelectItem>
                        <SelectItem value="analyst">Security Analyst</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">Account Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Account Type</p>
                      <p className="text-sm vibrancy-secondary-label">Professional Plan</p>
                    </div>
                    <Badge className="golden-glow">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Member Since</p>
                      <p className="text-sm vibrancy-secondary-label">January 2024</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Last Login</p>
                      <p className="text-sm vibrancy-secondary-label">Today at 14:30</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-6 mt-6">
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">Authentication</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Two-Factor Authentication</p>
                      <p className="text-sm vibrancy-secondary-label">Add an extra layer of security</p>
                    </div>
                    <Switch
                      checked={security.twoFactor}
                      onCheckedChange={(checked) => setSecurity({ ...security, twoFactor: checked })}
                    />
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label htmlFor="sessionTimeout" className="vibrancy-label">
                      Session Timeout (minutes)
                    </Label>
                    <Select
                      value={security.sessionTimeout}
                      onValueChange={(value) => setSecurity({ ...security, sessionTimeout: value })}
                    >
                      <SelectTrigger className="liquid-glass-thin">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="240">4 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">IP Whitelist</p>
                      <p className="text-sm vibrancy-secondary-label">Restrict access to specific IP addresses</p>
                    </div>
                    <Switch
                      checked={security.ipWhitelist}
                      onCheckedChange={(checked) => setSecurity({ ...security, ipWhitelist: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Audit Logging</p>
                      <p className="text-sm vibrancy-secondary-label">Track all user activities</p>
                    </div>
                    <Switch
                      checked={security.auditLog}
                      onCheckedChange={(checked) => setSecurity({ ...security, auditLog: checked })}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">API Keys</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg liquid-glass-thin">
                    <div className="flex items-center gap-3">
                      <Key className="h-5 w-5 text-yellow-400" />
                      <div>
                        <p className="vibrancy-label">Production API Key</p>
                        <p className="text-sm vibrancy-secondary-label font-mono">sk_prod_****...****</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <RefreshCw className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Key className="h-4 w-4 mr-2" />
                    Generate New API Key
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-6 mt-6">
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">Notification Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Email Notifications</p>
                      <p className="text-sm vibrancy-secondary-label">Receive updates via email</p>
                    </div>
                    <Switch
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Push Notifications</p>
                      <p className="text-sm vibrancy-secondary-label">Browser push notifications</p>
                    </div>
                    <Switch
                      checked={notifications.push}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Threat Alerts</p>
                      <p className="text-sm vibrancy-secondary-label">High priority security threats</p>
                    </div>
                    <Switch
                      checked={notifications.threats}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, threats: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Report Generation</p>
                      <p className="text-sm vibrancy-secondary-label">When reports are ready</p>
                    </div>
                    <Switch
                      checked={notifications.reports}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, reports: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">System Updates</p>
                      <p className="text-sm vibrancy-secondary-label">Platform maintenance and updates</p>
                    </div>
                    <Switch
                      checked={notifications.system}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, system: checked })}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="integrations" className="space-y-6 mt-6">
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">Connected Services</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg liquid-glass-thin">
                    <div className="flex items-center gap-3">
                      <Database className="h-8 w-8 text-blue-400" />
                      <div>
                        <p className="vibrancy-label">Supabase Database</p>
                        <p className="text-sm vibrancy-secondary-label">Primary data storage</p>
                      </div>
                    </div>
                    <Badge className="text-green-400 bg-green-400/10">Connected</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg liquid-glass-thin">
                    <div className="flex items-center gap-3">
                      <Globe className="h-8 w-8 text-purple-400" />
                      <div>
                        <p className="vibrancy-label">Webhook Endpoints</p>
                        <p className="text-sm vibrancy-secondary-label">External integrations</p>
                      </div>
                    </div>
                    <Badge className="text-yellow-400 bg-yellow-400/10">Pending</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">Data Export/Import</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <Download className="h-6 w-6 mb-2" />
                      Export Data
                    </Button>
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <Upload className="h-6 w-6 mb-2" />
                      Import Data
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="appearance" className="space-y-6 mt-6">
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">Interface Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="theme" className="vibrancy-label">
                      Theme
                    </Label>
                    <Select
                      value={preferences.theme}
                      onValueChange={(value) => setPreferences({ ...preferences, theme: value })}
                    >
                      <SelectTrigger className="liquid-glass-thin">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dark">Dark Mode</SelectItem>
                        <SelectItem value="light">Light Mode</SelectItem>
                        <SelectItem value="auto">System Default</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="language" className="vibrancy-label">
                      Language
                    </Label>
                    <Select
                      value={preferences.language}
                      onValueChange={(value) => setPreferences({ ...preferences, language: value })}
                    >
                      <SelectTrigger className="liquid-glass-thin">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="fr">Français</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone" className="vibrancy-label">
                      Timezone
                    </Label>
                    <Select
                      value={preferences.timezone}
                      onValueChange={(value) => setPreferences({ ...preferences, timezone: value })}
                    >
                      <SelectTrigger className="liquid-glass-thin">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Europe/Madrid">Europe/Madrid (CET)</SelectItem>
                        <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                        <SelectItem value="Asia/Tokyo">Asia/Tokyo (JST)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-6 mt-6">
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">System Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="maxFileSize" className="vibrancy-label">
                      Max File Size (MB)
                    </Label>
                    <Input id="maxFileSize" type="number" defaultValue="100" className="liquid-glass-thin" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="retentionDays" className="vibrancy-label">
                      Data Retention (days)
                    </Label>
                    <Input id="retentionDays" type="number" defaultValue="365" className="liquid-glass-thin" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="concurrentScans" className="vibrancy-label">
                      Concurrent Scans
                    </Label>
                    <Input id="concurrentScans" type="number" defaultValue="10" className="liquid-glass-thin" />
                  </div>
                </CardContent>
              </Card>

              <Card className="liquid-glass-thin border-red-500/20">
                <CardHeader>
                  <CardTitle className="text-sm text-red-400">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Reset All Settings</p>
                      <p className="text-sm vibrancy-secondary-label">Restore default configuration</p>
                    </div>
                    <Button variant="destructive" size="sm">
                      Reset
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="vibrancy-label">Delete Account</p>
                      <p className="text-sm vibrancy-secondary-label">Permanently delete your account and data</p>
                    </div>
                    <Button variant="destructive" size="sm">
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

export { SettingsComponent as Settings }
