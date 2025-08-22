"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import { FileText, Shield, AlertTriangle, TrendingUp, Download, Eye, Users, Database, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface ReportsProps {
  className?: string
}

// Mock data for charts
const threatData = [
  { name: "Jan", high: 12, medium: 45, low: 23 },
  { name: "Feb", high: 8, medium: 52, low: 31 },
  { name: "Mar", high: 15, medium: 38, low: 28 },
  { name: "Apr", high: 6, medium: 41, low: 35 },
  { name: "May", high: 11, medium: 47, low: 29 },
  { name: "Jun", high: 9, medium: 43, low: 32 },
]

const fileTypeData = [
  { name: "PDF", value: 45, color: "#ef4444" },
  { name: "DOCX", value: 30, color: "#3b82f6" },
  { name: "XLSX", value: 15, color: "#10b981" },
  { name: "PPTX", value: 10, color: "#f59e0b" },
]

const activityData = [
  { time: "00:00", uploads: 12, scans: 8 },
  { time: "04:00", uploads: 8, scans: 5 },
  { time: "08:00", uploads: 45, scans: 32 },
  { time: "12:00", uploads: 67, scans: 48 },
  { time: "16:00", uploads: 52, scans: 38 },
  { time: "20:00", uploads: 28, scans: 22 },
]

const recentReports = [
  {
    id: 1,
    title: "Weekly Security Analysis",
    type: "Security Report",
    generated: "2024-01-15 09:30",
    status: "completed",
    files: 247,
    threats: 12,
  },
  {
    id: 2,
    title: "Monthly Compliance Audit",
    type: "Compliance Report",
    generated: "2024-01-14 16:45",
    status: "completed",
    files: 1205,
    threats: 3,
  },
  {
    id: 3,
    title: "Incident Response Summary",
    type: "Incident Report",
    generated: "2024-01-13 11:20",
    status: "processing",
    files: 89,
    threats: 8,
  },
]

export function Reports({ className }: ReportsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("7d")
  const [selectedReport, setSelectedReport] = useState("security")

  const COLORS = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b"]

  return (
    <div className={cn("space-y-6", className)}>
      <Card className="liquid-glass-regular">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="vibrancy-label golden-text-glow">Analytics & Reports</CardTitle>
              <CardDescription className="vibrancy-secondary-label">
                Comprehensive security and compliance reporting
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-32 liquid-glass-thin">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">Last 24h</SelectItem>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                </SelectContent>
              </Select>
              <Button className="golden-glow">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedReport} onValueChange={setSelectedReport} className="w-full">
            <TabsList className="grid w-full grid-cols-4 liquid-glass-thin">
              <TabsTrigger value="security" className="vibrancy-label">
                Security
              </TabsTrigger>
              <TabsTrigger value="activity" className="vibrancy-label">
                Activity
              </TabsTrigger>
              <TabsTrigger value="compliance" className="vibrancy-label">
                Compliance
              </TabsTrigger>
              <TabsTrigger value="performance" className="vibrancy-label">
                Performance
              </TabsTrigger>
            </TabsList>

            <TabsContent value="security" className="space-y-6 mt-6">
              <div className="grid gap-4 md:grid-cols-4">
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Shield className="h-8 w-8 text-red-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">23</p>
                        <p className="text-sm vibrancy-secondary-label">High Threats</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="h-8 w-8 text-yellow-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">156</p>
                        <p className="text-sm vibrancy-secondary-label">Medium Threats</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-green-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">1,247</p>
                        <p className="text-sm vibrancy-secondary-label">Files Scanned</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-8 w-8 text-blue-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">94.2%</p>
                        <p className="text-sm vibrancy-secondary-label">Clean Rate</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <Card className="liquid-glass-thin">
                  <CardHeader>
                    <CardTitle className="text-sm vibrancy-label">Threat Detection Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={threatData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="name" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgba(0, 0, 0, 0.8)",
                            border: "1px solid #374151",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar dataKey="high" stackId="a" fill="#ef4444" />
                        <Bar dataKey="medium" stackId="a" fill="#f59e0b" />
                        <Bar dataKey="low" stackId="a" fill="#10b981" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="liquid-glass-thin">
                  <CardHeader>
                    <CardTitle className="text-sm vibrancy-label">File Type Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={fileTypeData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {fileTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="activity" className="space-y-6 mt-6">
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">Daily Activity Pattern</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={activityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="time" stroke="#9ca3af" />
                      <YAxis stroke="#9ca3af" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(0, 0, 0, 0.8)",
                          border: "1px solid #374151",
                          borderRadius: "8px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="uploads"
                        stackId="1"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.6}
                      />
                      <Area
                        type="monotone"
                        dataKey="scans"
                        stackId="1"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.6}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="compliance" className="space-y-6 mt-6">
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Shield className="h-8 w-8 text-green-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">98.5%</p>
                        <p className="text-sm vibrancy-secondary-label">GDPR Compliance</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Database className="h-8 w-8 text-blue-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">96.2%</p>
                        <p className="text-sm vibrancy-secondary-label">ISO 27001</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Users className="h-8 w-8 text-purple-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">100%</p>
                        <p className="text-sm vibrancy-secondary-label">SOC 2 Type II</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6 mt-6">
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Clock className="h-8 w-8 text-cyan-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">2.3s</p>
                        <p className="text-sm vibrancy-secondary-label">Avg Analysis Time</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-8 w-8 text-green-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">99.9%</p>
                        <p className="text-sm vibrancy-secondary-label">System Uptime</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="liquid-glass-regular">
        <CardHeader>
          <CardTitle className="vibrancy-label">Recent Reports</CardTitle>
          <CardDescription className="vibrancy-secondary-label">
            Generated analysis reports and summaries
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 rounded-lg liquid-glass-thin">
                <div className="flex items-center gap-4">
                  <FileText className="h-8 w-8 text-blue-400" />
                  <div>
                    <h3 className="font-medium vibrancy-label">{report.title}</h3>
                    <p className="text-sm vibrancy-secondary-label">
                      {report.type} • {report.generated}
                    </p>
                    <div className="flex gap-4 mt-1">
                      <span className="text-xs vibrancy-secondary-label">{report.files} files</span>
                      <span className="text-xs vibrancy-secondary-label">{report.threats} threats</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={report.status === "completed" ? "default" : "secondary"}>{report.status}</Badge>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
