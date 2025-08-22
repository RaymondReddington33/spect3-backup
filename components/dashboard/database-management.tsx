"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Database, Search, Plus, Trash2, Edit, Play, Download, Upload, Server, Activity, HardDrive } from "lucide-react"
import { cn } from "@/lib/utils"

interface DatabaseManagementProps {
  className?: string
}

// Mock database data
const mockTables = [
  {
    name: "files",
    rows: 15247,
    size: "2.3 GB",
    lastUpdated: "2024-01-15 14:30",
    status: "active",
  },
  {
    name: "metadata",
    rows: 15247,
    size: "890 MB",
    lastUpdated: "2024-01-15 14:30",
    status: "active",
  },
  {
    name: "threats",
    rows: 3421,
    size: "156 MB",
    lastUpdated: "2024-01-15 14:25",
    status: "active",
  },
  {
    name: "users",
    rows: 127,
    size: "12 MB",
    lastUpdated: "2024-01-15 12:15",
    status: "active",
  },
  {
    name: "audit_logs",
    rows: 45892,
    size: "1.2 GB",
    lastUpdated: "2024-01-15 14:32",
    status: "active",
  },
]

const mockQueries = [
  {
    id: 1,
    name: "High Risk Files",
    query: "SELECT * FROM files WHERE threat_level = 'high' ORDER BY created_at DESC",
    lastRun: "2024-01-15 14:30",
    results: 23,
    status: "completed",
  },
  {
    id: 2,
    name: "Recent Uploads",
    query: "SELECT * FROM files WHERE created_at >= NOW() - INTERVAL '24 hours'",
    lastRun: "2024-01-15 14:15",
    results: 156,
    status: "completed",
  },
  {
    id: 3,
    name: "User Activity Summary",
    query: "SELECT user_id, COUNT(*) as uploads FROM files GROUP BY user_id",
    lastRun: "2024-01-15 13:45",
    results: 45,
    status: "completed",
  },
]

const mockConnections = [
  {
    name: "Primary Database",
    type: "PostgreSQL",
    host: "db.spect3.com",
    status: "connected",
    latency: "12ms",
    uptime: "99.9%",
  },
  {
    name: "Analytics DB",
    type: "ClickHouse",
    host: "analytics.spect3.com",
    status: "connected",
    latency: "8ms",
    uptime: "99.8%",
  },
  {
    name: "Cache Layer",
    type: "Redis",
    host: "cache.spect3.com",
    status: "connected",
    latency: "2ms",
    uptime: "100%",
  },
]

export function DatabaseManagement({ className }: DatabaseManagementProps) {
  const [selectedTable, setSelectedTable] = useState("files")
  const [queryText, setQueryText] = useState("")
  const [queryResults, setQueryResults] = useState<any[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const handleRunQuery = async () => {
    if (!queryText.trim()) return

    setIsRunning(true)
    // Simulate query execution
    setTimeout(() => {
      setQueryResults([
        { id: 1, filename: "document.pdf", threat_level: "high", created_at: "2024-01-15 14:30" },
        { id: 2, filename: "report.docx", threat_level: "medium", created_at: "2024-01-15 14:25" },
        { id: 3, filename: "data.xlsx", threat_level: "low", created_at: "2024-01-15 14:20" },
      ])
      setIsRunning(false)
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
      case "active":
      case "completed":
        return "text-green-400 bg-green-400/10"
      case "disconnected":
      case "error":
        return "text-red-400 bg-red-400/10"
      case "running":
        return "text-yellow-400 bg-yellow-400/10"
      default:
        return "text-gray-400 bg-gray-400/10"
    }
  }

  return (
    <div className={cn("space-y-6", className)}>
      <Card className="liquid-glass-regular">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="vibrancy-label golden-text-glow">Database Management</CardTitle>
              <CardDescription className="vibrancy-secondary-label">
                Monitor, query, and manage your data infrastructure
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Import
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4 liquid-glass-thin">
              <TabsTrigger value="overview" className="vibrancy-label">
                Overview
              </TabsTrigger>
              <TabsTrigger value="tables" className="vibrancy-label">
                Tables
              </TabsTrigger>
              <TabsTrigger value="queries" className="vibrancy-label">
                Queries
              </TabsTrigger>
              <TabsTrigger value="connections" className="vibrancy-label">
                Connections
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 mt-6">
              <div className="grid gap-4 md:grid-cols-4">
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Database className="h-8 w-8 text-blue-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">5</p>
                        <p className="text-sm vibrancy-secondary-label">Active Tables</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <HardDrive className="h-8 w-8 text-green-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">4.6 GB</p>
                        <p className="text-sm vibrancy-secondary-label">Total Size</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Activity className="h-8 w-8 text-purple-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">1,247</p>
                        <p className="text-sm vibrancy-secondary-label">Queries Today</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="liquid-glass-thin">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Server className="h-8 w-8 text-cyan-400" />
                      <div>
                        <p className="text-2xl font-bold vibrancy-label">99.9%</p>
                        <p className="text-sm vibrancy-secondary-label">Uptime</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">Database Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockConnections.map((conn, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg liquid-glass-thin">
                        <div className="flex items-center gap-3">
                          <Server className="h-5 w-5 text-blue-400" />
                          <div>
                            <p className="font-medium vibrancy-label">{conn.name}</p>
                            <p className="text-sm vibrancy-secondary-label">
                              {conn.type} • {conn.host}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-sm vibrancy-label">{conn.latency}</p>
                            <p className="text-xs vibrancy-secondary-label">{conn.uptime} uptime</p>
                          </div>
                          <Badge className={cn("px-2 py-1", getStatusColor(conn.status))}>{conn.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tables" className="space-y-6 mt-6">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search tables..." className="pl-10 liquid-glass-thin" />
                  </div>
                </div>
                <Button className="golden-glow">
                  <Plus className="h-4 w-4 mr-2" />
                  New Table
                </Button>
              </div>

              <Card className="liquid-glass-thin">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="vibrancy-label">Table Name</TableHead>
                      <TableHead className="vibrancy-label">Rows</TableHead>
                      <TableHead className="vibrancy-label">Size</TableHead>
                      <TableHead className="vibrancy-label">Last Updated</TableHead>
                      <TableHead className="vibrancy-label">Status</TableHead>
                      <TableHead className="vibrancy-label">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockTables.map((table, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium vibrancy-label">{table.name}</TableCell>
                        <TableCell className="vibrancy-secondary-label">{table.rows.toLocaleString()}</TableCell>
                        <TableCell className="vibrancy-secondary-label">{table.size}</TableCell>
                        <TableCell className="vibrancy-secondary-label">{table.lastUpdated}</TableCell>
                        <TableCell>
                          <Badge className={cn("px-2 py-1", getStatusColor(table.status))}>{table.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="queries" className="space-y-6 mt-6">
              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">SQL Query Editor</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Enter your SQL query here..."
                    value={queryText}
                    onChange={(e) => setQueryText(e.target.value)}
                    className="min-h-32 liquid-glass-thin font-mono"
                  />
                  <div className="flex gap-2">
                    <Button onClick={handleRunQuery} disabled={isRunning} className="golden-glow">
                      <Play className="h-4 w-4 mr-2" />
                      {isRunning ? "Running..." : "Execute Query"}
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Results
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {queryResults.length > 0 && (
                <Card className="liquid-glass-thin">
                  <CardHeader>
                    <CardTitle className="text-sm vibrancy-label">Query Results</CardTitle>
                    <CardDescription className="vibrancy-secondary-label">
                      {queryResults.length} rows returned
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          {Object.keys(queryResults[0] || {}).map((key) => (
                            <TableHead key={key} className="vibrancy-label">
                              {key}
                            </TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {queryResults.map((row, index) => (
                          <TableRow key={index}>
                            {Object.values(row).map((value: any, i) => (
                              <TableCell key={i} className="vibrancy-secondary-label">
                                {String(value)}
                              </TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              )}

              <Card className="liquid-glass-thin">
                <CardHeader>
                  <CardTitle className="text-sm vibrancy-label">Saved Queries</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockQueries.map((query) => (
                      <div
                        key={query.id}
                        className="flex items-center justify-between p-3 rounded-lg liquid-glass-thin"
                      >
                        <div>
                          <h4 className="font-medium vibrancy-label">{query.name}</h4>
                          <p className="text-sm vibrancy-secondary-label font-mono">{query.query}</p>
                          <div className="flex gap-4 mt-1">
                            <span className="text-xs vibrancy-secondary-label">Last run: {query.lastRun}</span>
                            <span className="text-xs vibrancy-secondary-label">{query.results} results</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={cn("px-2 py-1", getStatusColor(query.status))}>{query.status}</Badge>
                          <Button variant="ghost" size="sm" onClick={() => setQueryText(query.query)}>
                            <Play className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="connections" className="space-y-6 mt-6">
              <div className="grid gap-4">
                {mockConnections.map((conn, index) => (
                  <Card key={index} className="liquid-glass-thin">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-lg liquid-glass-thin">
                            <Database className="h-6 w-6 text-blue-400" />
                          </div>
                          <div>
                            <h3 className="font-medium vibrancy-label">{conn.name}</h3>
                            <p className="text-sm vibrancy-secondary-label">{conn.type}</p>
                            <p className="text-sm vibrancy-secondary-label">{conn.host}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={cn("px-3 py-1 mb-2", getStatusColor(conn.status))}>{conn.status}</Badge>
                          <div className="space-y-1">
                            <p className="text-sm vibrancy-label">Latency: {conn.latency}</p>
                            <p className="text-sm vibrancy-label">Uptime: {conn.uptime}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button className="w-full golden-glow">
                <Plus className="h-4 w-4 mr-2" />
                Add New Connection
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
