"use client"

import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Eye, AlertTriangle, AlertCircle, Search, Filter, RefreshCw } from "lucide-react"
import { getRecentFiles, RecentFile } from "@/lib/dashboard-data"
import { FileAnalysisResult } from "@/types/analysis"
import { useAuth } from "@/lib/auth-context"
import { analysisService } from "@/lib/database"

interface MetadataTableProps {
  analysisResults: FileAnalysisResult[]
  onViewFile?: (file: FileAnalysisResult) => void
}

export function MetadataTable({ analysisResults, onViewFile }: MetadataTableProps) {
  const { user } = useAuth()
  const [dbResults, setDbResults] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [riskFilter, setRiskFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  // Cargar datos de la base de datos
  useEffect(() => {
    const loadDatabaseResults = async () => {
      if (!user) {
        setLoading(false)
        return
      }

      try {
        const { data, error } = await analysisService.getUserAnalyses(user.id)
        if (error) {
          console.error('Error loading database results:', error)
        } else if (data) {
          setDbResults(data)
        }
      } catch (error) {
        console.error('Error loading database results:', error)
      } finally {
        setLoading(false)
      }
    }

    loadDatabaseResults()
  }, [user])

  // Combinar resultados locales con los de la base de datos
  const allResults = [...analysisResults, ...dbResults.map(dbResult => ({
    ...dbResult.analysis_data,
    id: dbResult.id,
    createdAt: dbResult.created_at,
    fileName: dbResult.file_name,
    fileSize: dbResult.file_size,
    fileType: dbResult.file_type,
    mimeType: dbResult.mime_type,
    risk: dbResult.risk_level
  }))]

  // Filtrar resultados
  const filteredResults = allResults.filter(result => {
    const matchesSearch = result.fileName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.fileType?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesRisk = riskFilter === "all" || result.risk?.toLowerCase() === riskFilter.toLowerCase()
    
    const matchesType = typeFilter === "all" || result.fileType?.toLowerCase() === typeFilter.toLowerCase()
    
    return matchesSearch && matchesRisk && matchesType
  })

  const recentFiles = getRecentFiles(filteredResults)

  const getRiskBadge = (risk: string) => {
    const variants = {
      low: "secondary",
      medium: "default",
      high: "destructive",
    } as const

    return <Badge variant={variants[risk as keyof typeof variants] || "default"}>{risk}</Badge>
  }

  const getStatusBadge = (status: string) => {
    return status === "Processed" ? (
      <Badge variant="secondary" className="bg-secondary/20 text-secondary">
        {status}
      </Badge>
    ) : (
      <Badge variant="outline" className="animate-pulse">
        {status}
      </Badge>
    )
  }

  const handleViewFile = (file: RecentFile) => {
    const originalFile = allResults.find(f => f.fileName === file.filename)
    if (originalFile && onViewFile) {
      onViewFile(originalFile)
    }
  }

  const handleExportAll = () => {
    const dataStr = JSON.stringify(filteredResults, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `spect3_analysis_export_${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleRefresh = async () => {
    setLoading(true)
    if (user) {
      try {
        const { data, error } = await analysisService.getUserAnalyses(user.id)
        if (error) {
          console.error('Error refreshing data:', error)
        } else if (data) {
          setDbResults(data)
        }
      } catch (error) {
        console.error('Error refreshing data:', error)
      }
    }
    setLoading(false)
  }

  return (
    <Card className="glass">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-foreground">File Analysis Database</CardTitle>
            <CardDescription className="text-muted-foreground">
              Complete metadata extraction results from all uploaded files
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefresh}
              disabled={loading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleExportAll}
            >
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filtros */}
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search files..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={riskFilter} onValueChange={setRiskFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Risk" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risks</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="pdf">PDF</SelectItem>
              <SelectItem value="docx">DOCX</SelectItem>
              <SelectItem value="xlsx">XLSX</SelectItem>
              <SelectItem value="jpg">JPG</SelectItem>
              <SelectItem value="png">PNG</SelectItem>
              <SelectItem value="zip">ZIP</SelectItem>
              <SelectItem value="exe">EXE</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-muted/50">
              <TableHead className="text-muted-foreground">File</TableHead>
              <TableHead className="text-muted-foreground">Type</TableHead>
              <TableHead className="text-muted-foreground">Author</TableHead>
              <TableHead className="text-muted-foreground">Created</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground">Risk</TableHead>
              <TableHead className="text-muted-foreground">Issues</TableHead>
              <TableHead className="text-muted-foreground">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <div className="flex items-center justify-center gap-2">
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Loading data...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : recentFiles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  No files found. Upload some files to get started.
                </TableCell>
              </TableRow>
            ) : (
              recentFiles.map((file) => (
                <TableRow key={file.id} className="border-border hover:bg-muted/30">
                  <TableCell>
                    <div>
                      <div className="font-medium text-foreground">{file.filename}</div>
                      <div className="text-sm text-muted-foreground">{file.size}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{file.type}</TableCell>
                  <TableCell className="text-muted-foreground">{file.author}</TableCell>
                  <TableCell className="text-muted-foreground font-mono text-xs">{file.created}</TableCell>
                  <TableCell>{getStatusBadge(file.status)}</TableCell>
                  <TableCell>{getRiskBadge(file.risk)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {file.warnings > 0 && (
                        <div className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3 text-yellow-500" />
                          <span className="text-xs text-yellow-500">{file.warnings}</span>
                        </div>
                      )}
                      {file.errors > 0 && (
                        <div className="flex items-center gap-1">
                          <AlertCircle className="h-3 w-3 text-red-500" />
                          <span className="text-xs text-red-500">{file.errors}</span>
                        </div>
                      )}
                      {file.warnings === 0 && file.errors === 0 && (
                        <span className="text-xs text-green-500">Clean</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={() => handleViewFile(file)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
