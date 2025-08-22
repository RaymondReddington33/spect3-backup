"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Shield, FileText, Camera, Mail, Archive, AlertTriangle, CheckCircle, Clock } from "lucide-react"

interface MetadataAnalysisProps {
  analysis: any
}

export function MetadataAnalysis({ analysis }: MetadataAnalysisProps) {
  const [activeTab, setActiveTab] = useState("overview")

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'high':
        return 'bg-red-500/20 text-red-400 border-red-500/30'
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'low':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (date: Date | string): string => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleString()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold vibrancy-label">Metadata Analysis</h1>
          <p className="vibrancy-secondary-label">Detailed analysis results for {analysis.fileName}</p>
        </div>
        <Badge className={getRiskColor(analysis.risk)}>
          {analysis.risk.toUpperCase()} RISK
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="metadata">Metadata</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="technical">Technical</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  File Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">Name:</span>
                  <span className="vibrancy-label">{analysis.fileName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">Size:</span>
                  <span className="vibrancy-label">{formatFileSize(analysis.fileSize)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">Type:</span>
                  <span className="vibrancy-label">{analysis.fileType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">MIME Type:</span>
                  <span className="vibrancy-label">{analysis.mimeType}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Security Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">Risk Level:</span>
                  <Badge className={getRiskColor(analysis.risk)}>
                    {analysis.risk.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">Encrypted:</span>
                  <span className="vibrancy-label">
                    {analysis.metadata.security?.isEncrypted ? 'Yes' : 'No'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">Password Protected:</span>
                  <span className="vibrancy-label">
                    {analysis.metadata.security?.hasPassword ? 'Yes' : 'No'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">Suspicious Patterns:</span>
                  <span className="vibrancy-label">
                    {analysis.metadata.security?.suspiciousPatterns?.length || 0}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Hash Information */}
          <Card className="liquid-glass-thin">
            <CardHeader>
              <CardTitle>Hash Values</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm vibrancy-secondary-label">MD5</label>
                  <p className="font-mono text-xs vibrancy-label break-all">{analysis.hash.md5}</p>
                </div>
                <div>
                  <label className="text-sm vibrancy-secondary-label">SHA256</label>
                  <p className="font-mono text-xs vibrancy-label break-all">{analysis.hash.sha256}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="metadata" className="space-y-4">
          {analysis.metadata.exif && (
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-4 h-4" />
                  EXIF Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {analysis.metadata.exif.camera && typeof analysis.metadata.exif.camera === 'object' && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">Camera:</span>
                    <span className="vibrancy-label">
                      {analysis.metadata.exif.camera.make && typeof analysis.metadata.exif.camera.make === 'string' ? analysis.metadata.exif.camera.make : ''}
                      {analysis.metadata.exif.camera.model && typeof analysis.metadata.exif.camera.model === 'string' ? ` ${analysis.metadata.exif.camera.model}` : ''}
                    </span>
                  </div>
                )}
                {analysis.metadata.exif.software && typeof analysis.metadata.exif.software === 'string' && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">Software:</span>
                    <span className="vibrancy-label">{analysis.metadata.exif.software}</span>
                  </div>
                )}
                {analysis.metadata.exif.gps && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">GPS:</span>
                    <span className="vibrancy-label">
                      {typeof analysis.metadata.exif.gps.latitude === 'string' || typeof analysis.metadata.exif.gps.latitude === 'number' ? analysis.metadata.exif.gps.latitude : 'N/A'}, {typeof analysis.metadata.exif.gps.longitude === 'string' || typeof analysis.metadata.exif.gps.longitude === 'number' ? analysis.metadata.exif.gps.longitude : 'N/A'}
                    </span>
                  </div>
                )}
                {analysis.metadata.exif.description && typeof analysis.metadata.exif.description === 'string' && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">Description:</span>
                    <span className="vibrancy-label">{analysis.metadata.exif.description}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {analysis.metadata.document && (
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Document Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {analysis.metadata.document.title && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">Title:</span>
                    <span className="vibrancy-label">{analysis.metadata.document.title}</span>
                  </div>
                )}
                {analysis.metadata.document.author && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">Author:</span>
                    <span className="vibrancy-label">{analysis.metadata.document.author}</span>
                  </div>
                )}
                {analysis.metadata.document.subject && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">Subject:</span>
                    <span className="vibrancy-label">{analysis.metadata.document.subject}</span>
                  </div>
                )}
                {analysis.metadata.document.pages && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">Pages:</span>
                    <span className="vibrancy-label">{analysis.metadata.document.pages}</span>
                  </div>
                )}
                {analysis.metadata.document.version && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">Version:</span>
                    <span className="vibrancy-label">{analysis.metadata.document.version}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {analysis.metadata.email && (
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {analysis.metadata.email.from && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">From:</span>
                    <span className="vibrancy-label">{analysis.metadata.email.from}</span>
                  </div>
                )}
                {analysis.metadata.email.to && analysis.metadata.email.to.length > 0 && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">To:</span>
                    <span className="vibrancy-label">{analysis.metadata.email.to.join(', ')}</span>
                  </div>
                )}
                {analysis.metadata.email.subject && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">Subject:</span>
                    <span className="vibrancy-label">{analysis.metadata.email.subject}</span>
                  </div>
                )}
                {analysis.metadata.email.date && (
                  <div className="flex justify-between">
                    <span className="vibrancy-secondary-label">Date:</span>
                    <span className="vibrancy-label">{formatDate(analysis.metadata.email.date)}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {analysis.metadata.archive && (
            <Card className="liquid-glass-thin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Archive className="w-4 h-4" />
                  Archive Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">Files:</span>
                  <span className="vibrancy-label">{analysis.metadata.archive.files?.length || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">Compressed Size:</span>
                  <span className="vibrancy-label">{formatFileSize(analysis.metadata.archive.compressedSize || 0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="vibrancy-secondary-label">Uncompressed Size:</span>
                  <span className="vibrancy-label">{formatFileSize(analysis.metadata.archive.uncompressedSize || 0)}</span>
                </div>
                {analysis.metadata.archive.files && analysis.metadata.archive.files.length > 0 && (
                  <div>
                    <label className="text-sm vibrancy-secondary-label">File List:</label>
                    <div className="mt-2 max-h-32 overflow-y-auto">
                      {analysis.metadata.archive.files.map((file: string, index: number) => (
                        <div key={index} className="text-xs vibrancy-label py-1">
                          {file}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card className="liquid-glass-thin">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Security Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold vibrancy-label">Risk Indicators</h4>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${analysis.risk === 'high' ? 'bg-red-400' : analysis.risk === 'medium' ? 'bg-yellow-400' : 'bg-green-400'}`}></div>
                      <span className="text-sm vibrancy-secondary-label">Risk Level: {analysis.risk.toUpperCase()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${analysis.metadata.security?.isEncrypted ? 'bg-yellow-400' : 'bg-green-400'}`}></div>
                      <span className="text-sm vibrancy-secondary-label">
                        Encrypted: {analysis.metadata.security?.isEncrypted ? 'Yes' : 'No'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${analysis.metadata.security?.hasPassword ? 'bg-red-400' : 'bg-green-400'}`}></div>
                      <span className="text-sm vibrancy-secondary-label">
                        Password Protected: {analysis.metadata.security?.hasPassword ? 'Yes' : 'No'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold vibrancy-label">Suspicious Patterns</h4>
                  {analysis.metadata.security?.suspiciousPatterns && analysis.metadata.security.suspiciousPatterns.length > 0 ? (
                    <div className="space-y-1">
                      {analysis.metadata.security.suspiciousPatterns.map((pattern: string, index: number) => (
                        <div key={index} className="flex items-center gap-2">
                          <AlertTriangle className="w-3 h-3 text-red-400" />
                          <span className="text-sm vibrancy-secondary-label">{pattern}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400" />
                      <span className="text-sm vibrancy-secondary-label">No suspicious patterns detected</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="technical" className="space-y-4">
          <Card className="liquid-glass-thin">
            <CardHeader>
              <CardTitle>Technical Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold vibrancy-label mb-2">Analysis Information</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="vibrancy-secondary-label">Analysis Duration:</span>
                      <span className="vibrancy-label">{analysis.analysis.duration}ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="vibrancy-secondary-label">Errors:</span>
                      <span className="vibrancy-label">{analysis.analysis.errors.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="vibrancy-secondary-label">Warnings:</span>
                      <span className="vibrancy-label">{analysis.analysis.warnings.length}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold vibrancy-label mb-2">File Properties</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="vibrancy-secondary-label">Extension:</span>
                      <span className="vibrancy-label">{analysis.fileType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="vibrancy-secondary-label">MIME Type:</span>
                      <span className="vibrancy-label">{analysis.mimeType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="vibrancy-secondary-label">Size (bytes):</span>
                      <span className="vibrancy-label">{analysis.fileSize.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {analysis.analysis.errors.length > 0 && (
                <div>
                  <h4 className="font-semibold vibrancy-label mb-2 text-red-400">Errors</h4>
                  <div className="space-y-1">
                    {analysis.analysis.errors.map((error: string, index: number) => (
                      <div key={index} className="text-sm text-red-400 bg-red-500/10 p-2 rounded">
                        {error}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {analysis.analysis.warnings.length > 0 && (
                <div>
                  <h4 className="font-semibold vibrancy-label mb-2 text-yellow-400">Warnings</h4>
                  <div className="space-y-1">
                    {analysis.analysis.warnings.map((warning: string, index: number) => (
                      <div key={index} className="text-sm text-yellow-400 bg-yellow-500/10 p-2 rounded">
                        {warning}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <Card className="liquid-glass-thin">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Timeline Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analysis.metadata.basic.created && (
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <div>
                      <div className="vibrancy-label">Created</div>
                      <div className="text-sm vibrancy-secondary-label">{formatDate(analysis.metadata.basic.created)}</div>
                    </div>
                  </div>
                )}
                
                {analysis.metadata.basic.modified && (
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <div>
                      <div className="vibrancy-label">Modified</div>
                      <div className="text-sm vibrancy-secondary-label">{formatDate(analysis.metadata.basic.modified)}</div>
                    </div>
                  </div>
                )}
                
                {analysis.metadata.basic.accessed && (
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div>
                      <div className="vibrancy-label">Accessed</div>
                      <div className="text-sm vibrancy-secondary-label">{formatDate(analysis.metadata.basic.accessed)}</div>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                  <div>
                    <div className="vibrancy-label">Analysis Completed</div>
                    <div className="text-sm vibrancy-secondary-label">{new Date().toLocaleString()}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
} 