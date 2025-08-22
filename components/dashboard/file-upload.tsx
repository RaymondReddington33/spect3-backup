"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, ImageIcon, Video, Archive, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileUploadProps {
  className?: string
}

const supportedTypes = {
  mvp: [
    { type: "PDF", icon: FileText, color: "text-red-400" },
    { type: "DOC/DOCX", icon: FileText, color: "text-blue-400" },
    { type: "PPT/PPTX", icon: FileText, color: "text-orange-400" },
    { type: "XLS/XLSX", icon: FileText, color: "text-green-400" },
    { type: "JPEG/PNG", icon: ImageIcon, color: "text-purple-400" },
    { type: "MP4", icon: Video, color: "text-pink-400" },
    { type: "MP3", icon: Video, color: "text-cyan-400" },
    { type: "ZIP", icon: Archive, color: "text-yellow-400" },
  ],
  comingSoon: [
    "RTF",
    "ODT",
    "Pages",
    "TIFF",
    "RAW",
    "AVI",
    "MOV",
    "MKV",
    "WAV",
    "FLAC",
    "RAR",
    "7Z",
    "TAR",
    "GZ",
    "BZ2",
    "ISO",
    "DMG",
  ],
}

export function FileUpload({ className }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files)
      setFiles((prev) => [...prev, ...newFiles])
    }
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFiles((prev) => [...prev, ...newFiles])
    }
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setUploading(true)
    setProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setUploading(false)
          setFiles([])
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  return (
    <div className={cn("space-y-6", className)}>
      <Card className="glass">
        <CardHeader>
          <CardTitle className="text-foreground">Upload Files for Analysis</CardTitle>
          <CardDescription className="text-muted-foreground">
            Drop files here or click to browse. Metadata will be extracted automatically.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
              dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <div className="space-y-2">
              <p className="text-lg font-medium text-foreground">Drop files here to analyze</p>
              <p className="text-sm text-muted-foreground">
                or{" "}
                <label className="text-primary hover:text-primary/80 cursor-pointer underline">
                  browse files
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleFileInput}
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png,.mp4,.mp3,.zip"
                  />
                </label>
              </p>
            </div>
          </div>

          {files.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Selected Files</h4>
              {files.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeFile(index)} className="h-8 w-8 p-0">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              {uploading && (
                <div className="space-y-2">
                  <Progress value={progress} className="w-full" />
                  <p className="text-sm text-muted-foreground text-center">Processing files... {progress}%</p>
                </div>
              )}

              <Button onClick={handleUpload} disabled={uploading} className="w-full bg-primary hover:bg-primary/90">
                {uploading ? "Processing..." : `Analyze ${files.length} File${files.length > 1 ? "s" : ""}`}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="glass">
        <CardHeader>
          <CardTitle className="text-foreground">Supported File Types</CardTitle>
          <CardDescription className="text-muted-foreground">
            Current extraction capabilities and upcoming formats
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium text-foreground mb-3">Available Now</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {supportedTypes.mvp.map((type) => (
                <div key={type.type} className="flex items-center gap-2 p-2 rounded-lg bg-muted/10">
                  <type.icon className={cn("h-4 w-4", type.color)} />
                  <span className="text-sm text-foreground">{type.type}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-3">Coming Soon</h4>
            <div className="flex flex-wrap gap-2">
              {supportedTypes.comingSoon.map((type) => (
                <Badge key={type} variant="outline" className="text-muted-foreground">
                  {type}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
