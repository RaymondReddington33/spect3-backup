"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { 
  Camera, 
  FileText, 
  Mail, 
  Archive, 
  Music, 
  Video, 
  Code, 
  Database,
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  MapPin,
  User,
  Calendar,
  Hash,
  Download,
  Eye,
  Lock,
  Unlock,
  Network,
  HardDrive,
  Settings,
  BarChart3,
  Zap,
  Globe,
  Server,
  Smartphone,
  Monitor,
  Tablet
} from "lucide-react"

interface AdvancedMetadataViewProps {
  metadata: any
  onClose: () => void
}

export function AdvancedMetadataView({ metadata, onClose }: AdvancedMetadataViewProps) {
  const [activeTab, setActiveTab] = useState("overview")

  const getRiskColor = (risk?: string) => {
    if (!risk) return 'bg-gray-500 text-white'
    
    switch (risk.toLowerCase()) {
      case 'critical':
        return 'bg-red-600 text-white'
      case 'high':
        return 'bg-red-500 text-white'
      case 'medium':
        return 'bg-yellow-500 text-white'
      case 'low':
        return 'bg-green-500 text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  const getRiskIcon = (risk?: string) => {
    if (!risk) return <Shield className="w-4 h-4" />
    
    switch (risk.toLowerCase()) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="w-4 h-4" />
      case 'medium':
        return <Clock className="w-4 h-4" />
      case 'low':
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Shield className="w-4 h-4" />
    }
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (date?: Date | string): string => {
    if (!date) return 'N/A'
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return dateObj.toLocaleString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const renderExifData = () => {
    if (!metadata.exif) return <p className="text-muted-foreground">No EXIF data available</p>

    return (
      <div className="space-y-4">
        {metadata.exif.camera && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Camera className="w-4 h-4" />
                Camera Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {metadata.exif.camera.make && typeof metadata.exif.camera.make === 'string' && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Make:</span>
                  <span className="text-sm font-medium">{metadata.exif.camera.make}</span>
                </div>
              )}
              {metadata.exif.camera.model && typeof metadata.exif.camera.model === 'string' && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Model:</span>
                  <span className="text-sm font-medium">{metadata.exif.camera.model}</span>
                </div>
              )}
              {metadata.exif.camera.software && typeof metadata.exif.camera.software === 'string' && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Software:</span>
                  <span className="text-sm font-medium">{metadata.exif.camera.software}</span>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {metadata.exif.gps && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                GPS Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Latitude:</span>
                <span className="text-sm font-medium">{typeof metadata.exif.gps.latitude === 'string' || typeof metadata.exif.gps.latitude === 'number' ? metadata.exif.gps.latitude : 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Longitude:</span>
                <span className="text-sm font-medium">{typeof metadata.exif.gps.longitude === 'string' || typeof metadata.exif.gps.longitude === 'number' ? metadata.exif.gps.longitude : 'N/A'}</span>
              </div>
              {metadata.exif.gps.altitude && (typeof metadata.exif.gps.altitude === 'string' || typeof metadata.exif.gps.altitude === 'number') && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Altitude:</span>
                  <span className="text-sm font-medium">{metadata.exif.gps.altitude}m</span>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {metadata.exif.technical && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Technical Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {metadata.exif.technical.iso && (typeof metadata.exif.technical.iso === 'string' || typeof metadata.exif.technical.iso === 'number') && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">ISO:</span>
                  <span className="text-sm font-medium">{metadata.exif.technical.iso}</span>
                </div>
              )}
              {metadata.exif.technical.exposureTime && (typeof metadata.exif.technical.exposureTime === 'string' || typeof metadata.exif.technical.exposureTime === 'number') && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Exposure:</span>
                  <span className="text-sm font-medium">{metadata.exif.technical.exposureTime}s</span>
                </div>
              )}
              {metadata.exif.technical.fNumber && (typeof metadata.exif.technical.fNumber === 'string' || typeof metadata.exif.technical.fNumber === 'number') && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">F-Number:</span>
                  <span className="text-sm font-medium">f/{metadata.exif.technical.fNumber}</span>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  const renderDocumentData = () => {
    if (!metadata.document) return <p className="text-muted-foreground">No document metadata available</p>

    return (
      <div className="space-y-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Document Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {metadata.document.title && typeof metadata.document.title === 'string' && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Title:</span>
                <span className="text-sm font-medium">{metadata.document.title}</span>
              </div>
            )}
            {metadata.document.author && typeof metadata.document.author === 'string' && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Author:</span>
                <span className="text-sm font-medium">{metadata.document.author}</span>
              </div>
            )}
            {metadata.document.pages && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Pages:</span>
                <span className="text-sm font-medium">{metadata.document.pages}</span>
              </div>
            )}
            {metadata.document.wordCount && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Word Count:</span>
                <span className="text-sm font-medium">{metadata.document.wordCount.toLocaleString()}</span>
              </div>
            )}
            {metadata.document.characterCount && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Characters:</span>
                <span className="text-sm font-medium">{metadata.document.characterCount.toLocaleString()}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {metadata.document.keywords && metadata.document.keywords.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Keywords</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1">
                {metadata.document.keywords.map((keyword: string, index: number) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  const renderEmailData = () => {
    if (!metadata.email) return <p className="text-muted-foreground">No email metadata available</p>

    return (
      <div className="space-y-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {metadata.email.from && typeof metadata.email.from === 'object' && metadata.email.from.email && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">From:</span>
                <span className="text-sm font-medium">{metadata.email.from.email}</span>
              </div>
            )}
            {metadata.email.subject && typeof metadata.email.subject === 'string' && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Subject:</span>
                <span className="text-sm font-medium">{metadata.email.subject}</span>
              </div>
            )}
            {metadata.email.date && (typeof metadata.email.date === 'string' || metadata.email.date instanceof Date) && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Date:</span>
                <span className="text-sm font-medium">{formatDate(metadata.email.date)}</span>
              </div>
            )}
            {metadata.email.attachments && metadata.email.attachments.length > 0 && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Attachments:</span>
                <span className="text-sm font-medium">{metadata.email.attachments.length}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {metadata.email.to && metadata.email.to.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Recipients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {metadata.email.to.map((recipient: any, index: number) => (
                  <div key={index} className="text-sm">
                    {recipient.name && <span className="font-medium">{recipient.name}</span>}
                    {recipient.email && <span className="text-muted-foreground"> &lt;{recipient.email}&gt;</span>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  const renderArchiveData = () => {
    if (!metadata.archive) return <p className="text-muted-foreground">No archive metadata available</p>

    return (
      <div className="space-y-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Archive className="w-4 h-4" />
              Archive Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Total Files:</span>
              <span className="text-sm font-medium">{metadata.archive.totalFiles}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Total Size:</span>
              <span className="text-sm font-medium">{formatFileSize(metadata.archive.totalSize)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Compressed Size:</span>
              <span className="text-sm font-medium">{formatFileSize(metadata.archive.compressedSize)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Compression Ratio:</span>
              <span className="text-sm font-medium">{metadata.archive.compressionRatio.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Encrypted:</span>
              <span className="text-sm font-medium">
                {metadata.archive.isEncrypted ? (
                  <span className="text-red-500 flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    Yes
                  </span>
                ) : (
                  <span className="text-green-500 flex items-center gap-1">
                    <Unlock className="w-3 h-3" />
                    No
                  </span>
                )}
              </span>
            </div>
          </CardContent>
        </Card>

        {metadata.archive.files && metadata.archive.files.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Files in Archive</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {metadata.archive.files.slice(0, 10).map((file: any, index: number) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="truncate flex-1">{file.name}</span>
                    <span className="text-muted-foreground ml-2">{formatFileSize(file.size)}</span>
                  </div>
                ))}
                {metadata.archive.files.length > 10 && (
                  <div className="text-sm text-muted-foreground text-center">
                    ... and {metadata.archive.files.length - 10} more files
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  const renderSecurityData = () => {
    if (!metadata.security) return <p className="text-muted-foreground">No security data available</p>

    return (
      <div className="space-y-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Security Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Entropy:</span>
              <span className="text-sm font-medium">{metadata.security.entropy}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Encrypted:</span>
              <span className="text-sm font-medium">
                {metadata.security.isEncrypted ? (
                  <span className="text-red-500 flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    Yes
                  </span>
                ) : (
                  <span className="text-green-500 flex items-center gap-1">
                    <Unlock className="w-3 h-3" />
                    No
                  </span>
                )}
              </span>
            </div>
            {metadata.security.steganography && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Steganography:</span>
                <span className="text-sm font-medium">
                  {metadata.security.steganography.detected ? (
                    <span className="text-red-500">Detected</span>
                  ) : (
                    <span className="text-green-500">Not Detected</span>
                  )}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {metadata.security.suspiciousPatterns && metadata.security.suspiciousPatterns.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-red-500">Suspicious Patterns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {metadata.security.suspiciousPatterns.map((pattern: string, index: number) => (
                  <div key={index} className="text-sm text-red-500 flex items-center gap-2">
                    <AlertTriangle className="w-3 h-3" />
                    {pattern}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {metadata.security.network && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Network className="w-4 h-4" />
                Network Indicators
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {metadata.security.network.urls && metadata.security.network.urls.length > 0 && (
                <div>
                  <span className="text-sm text-muted-foreground">URLs: </span>
                  <span className="text-sm font-medium">{metadata.security.network.urls.length}</span>
                </div>
              )}
              {metadata.security.network.ips && metadata.security.network.ips.length > 0 && (
                <div>
                  <span className="text-sm text-muted-foreground">IPs: </span>
                  <span className="text-sm font-medium">{metadata.security.network.ips.length}</span>
                </div>
              )}
              {metadata.security.network.domains && metadata.security.network.domains.length > 0 && (
                <div>
                  <span className="text-sm text-muted-foreground">Domains: </span>
                  <span className="text-sm font-medium">{metadata.security.network.domains.length}</span>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg shadow-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold">Advanced Metadata Analysis</h2>
            <Badge className={getRiskColor(metadata.risk)}>
              {getRiskIcon(metadata.risk)}
              <span className="ml-1">{metadata.risk ? metadata.risk.toUpperCase() : 'UNKNOWN'}</span>
            </Badge>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            ×
          </Button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="exif">EXIF</TabsTrigger>
              <TabsTrigger value="document">Document</TabsTrigger>
              <TabsTrigger value="email">Email</TabsTrigger>
              <TabsTrigger value="archive">Archive</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">File Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Name:</span>
                      <span className="text-sm font-medium">{metadata.fileName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Size:</span>
                      <span className="text-sm font-medium">{formatFileSize(metadata.fileSize)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Type:</span>
                      <span className="text-sm font-medium">{metadata.fileType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">MIME:</span>
                      <span className="text-sm font-medium">{metadata.mimeType}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Hashes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {metadata.hash?.md5 && (
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">MD5:</span>
                        <span className="text-sm font-mono text-xs">{metadata.hash.md5}</span>
                      </div>
                    )}
                    {metadata.hash?.sha256 && (
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">SHA256:</span>
                        <span className="text-sm font-mono text-xs">{metadata.hash.sha256}</span>
                      </div>
                    )}
                    {metadata.hash?.crc32 && (
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">CRC32:</span>
                        <span className="text-sm font-mono text-xs">{metadata.hash.crc32}</span>
                      </div>
                    )}
                    {!metadata.hash && (
                      <p className="text-sm text-muted-foreground">No hash information available</p>
                    )}
                  </CardContent>
                </Card>
              </div>

              {metadata.analysis && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Analysis Results</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Duration:</span>
                      <span className="text-sm font-medium">{metadata.analysis.duration}ms</span>
                    </div>
                    {metadata.analysis.warnings && metadata.analysis.warnings.length > 0 && (
                      <div>
                        <span className="text-sm text-muted-foreground">Warnings: </span>
                        <span className="text-sm font-medium text-yellow-500">{metadata.analysis.warnings.length}</span>
                      </div>
                    )}
                    {metadata.analysis.errors && metadata.analysis.errors.length > 0 && (
                      <div>
                        <span className="text-sm text-muted-foreground">Errors: </span>
                        <span className="text-sm font-medium text-red-500">{metadata.analysis.errors.length}</span>
                      </div>
                    )}
                    {metadata.analysis.insights && metadata.analysis.insights.length > 0 && (
                      <div>
                        <span className="text-sm text-muted-foreground">Insights: </span>
                        <span className="text-sm font-medium text-blue-500">{metadata.analysis.insights.length}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="exif">
              {renderExifData()}
            </TabsContent>

            <TabsContent value="document">
              {renderDocumentData()}
            </TabsContent>

            <TabsContent value="email">
              {renderEmailData()}
            </TabsContent>

            <TabsContent value="archive">
              {renderArchiveData()}
            </TabsContent>

            <TabsContent value="security">
              {renderSecurityData()}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
} 