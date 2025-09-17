"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, FileText, X, CheckCircle, AlertCircle, Loader2, Plus, FolderPlus } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface UploadedFile {
  id: string
  name: string
  size: number
  status: "uploading" | "processing" | "completed" | "error"
  progress: number
  folder: string
  customFolder?: string
}

interface PDFUploadZoneProps {
  initialProjectName?: string
  onComplete?: () => void
}

const DRAWING_FOLDERS = ["architects", "engineers", "landscape", "other"]
const DOCUMENT_FOLDERS = [
  "architecture",
  "environment and ecology",
  "engineering",
  "landscape",
  "planning",
  "part V proposal",
  "other",
]

export function PDFUploadZone({ initialProjectName, onComplete }: PDFUploadZoneProps) {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [projectName, setProjectName] = useState(initialProjectName || "")
  const [customFolders, setCustomFolders] = useState<string[]>([])
  const [newFolderName, setNewFolderName] = useState("")
  const [showAddFolder, setShowAddFolder] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadedFile[] = acceptedFiles.map((file, index) => ({
      id: `${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
      status: "uploading",
      progress: 0,
      folder: "", // Will be set by user
    }))

    setFiles((prev) => [...prev, ...newFiles])

    // Simulate upload and processing
    newFiles.forEach((file) => {
      simulateFileProcessing(file.id)
    })
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    multiple: true,
  })

  const simulateFileProcessing = (fileId: string) => {
    // Simulate upload progress
    let progress = 0
    const uploadInterval = setInterval(() => {
      progress += Math.random() * 20
      if (progress >= 100) {
        progress = 100
        clearInterval(uploadInterval)

        setFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, status: "processing", progress: 0 } : f)))

        // Simulate AI processing
        setTimeout(() => {
          let processingProgress = 0
          const processingInterval = setInterval(() => {
            processingProgress += Math.random() * 15
            if (processingProgress >= 100) {
              processingProgress = 100
              clearInterval(processingInterval)

              setFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, status: "completed", progress: 100 } : f)))
            } else {
              setFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, progress: processingProgress } : f)))
            }
          }, 500)
        }, 1000)
      } else {
        setFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, progress } : f)))
      }
    }, 300)
  }

  const removeFile = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId))
  }

  const updateFileFolder = (fileId: string, folder: string, customFolder?: string) => {
    setFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, folder, customFolder } : f)))
  }

  const addCustomFolder = () => {
    if (newFolderName.trim() && !customFolders.includes(newFolderName.trim())) {
      setCustomFolders((prev) => [...prev, newFolderName.trim()])
      setNewFolderName("")
      setShowAddFolder(false)
    }
  }

  const getStatusIcon = (status: UploadedFile["status"]) => {
    switch (status) {
      case "uploading":
      case "processing":
        return <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-500" />
    }
  }

  const getFolderColor = (folder: string) => {
    if (DRAWING_FOLDERS.includes(folder)) {
      return "bg-blue-100 text-blue-800 border-blue-200"
    } else if (DOCUMENT_FOLDERS.includes(folder)) {
      return "bg-green-100 text-green-800 border-green-200"
    } else if (customFolders.includes(folder)) {
      return "bg-purple-100 text-purple-800 border-purple-200"
    }
    return "bg-gray-100 text-gray-800 border-gray-200"
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const allFilesCompleted = files.length > 0 && files.every((f) => f.status === "completed" && f.folder)

  const handleGenerateWebsite = () => {
    if (onComplete) {
      onComplete()
    }
  }

  return (
    <div className="space-y-6">
      {/* Project Name Input */}
      {!initialProjectName && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Label htmlFor="project-name">Project Name</Label>
              <Input
                id="project-name"
                type="text"
                placeholder="e.g., Clongriffin Phase 2"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upload Zone */}
      <Card>
        <CardContent className="pt-6">
          <div
            {...getRootProps()}
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
              isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/50",
            )}
          >
            <input {...getInputProps()} />
            <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            {isDragActive ? (
              <p className="text-lg text-foreground">Drop your PDF files here...</p>
            ) : (
              <div className="space-y-2">
                <p className="text-lg text-foreground">Drag & drop PDF files here</p>
                <p className="text-sm text-muted-foreground">or click to browse files</p>
                <Button variant="outline" className="mt-4 bg-transparent">
                  Choose Files
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {files.length > 0 && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Folder Management</h3>
                <Button variant="outline" size="sm" onClick={() => setShowAddFolder(!showAddFolder)}>
                  <FolderPlus className="w-4 h-4 mr-2" />
                  Add Custom Folder
                </Button>
              </div>

              {showAddFolder && (
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter folder name"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addCustomFolder()}
                  />
                  <Button onClick={addCustomFolder} size="sm">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              )}

              {customFolders.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">Custom Folders:</p>
                  <div className="flex flex-wrap gap-2">
                    {customFolders.map((folder) => (
                      <Badge key={folder} variant="outline" className="bg-purple-100 text-purple-800 border-purple-200">
                        {folder}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {files.length > 0 && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Uploaded Documents</h3>
                <Badge variant="outline">
                  {files.filter((f) => f.status === "completed" && f.folder).length} / {files.length} organized
                </Badge>
              </div>

              <div className="space-y-3">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center gap-4 p-4 border border-border rounded-lg">
                    <div className="flex-shrink-0">{getStatusIcon(file.status)}</div>

                    <FileText className="w-8 h-8 text-muted-foreground flex-shrink-0" />

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                        {file.folder && (
                          <Badge variant="outline" className={cn("text-xs", getFolderColor(file.folder))}>
                            {file.customFolder || file.folder}
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center gap-4">
                        <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>

                        {file.status !== "completed" && (
                          <div className="flex items-center gap-2 flex-1">
                            <Progress value={file.progress} className="flex-1 max-w-32" />
                            <span className="text-xs text-muted-foreground">{Math.round(file.progress)}%</span>
                          </div>
                        )}

                        <span className="text-xs text-muted-foreground capitalize">
                          {file.status === "uploading"
                            ? "Uploading..."
                            : file.status === "processing"
                              ? "AI Processing..."
                              : file.status === "completed"
                                ? "Ready"
                                : "Error"}
                        </span>
                      </div>

                      {file.status === "completed" && !file.folder && (
                        <div className="space-y-2">
                          <Label className="text-xs">Assign to folder:</Label>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <p className="text-xs font-medium text-muted-foreground mb-1">Drawings:</p>
                              <Select onValueChange={(value) => updateFileFolder(file.id, value)}>
                                <SelectTrigger className="h-8 text-xs">
                                  <SelectValue placeholder="Select..." />
                                </SelectTrigger>
                                <SelectContent>
                                  {DRAWING_FOLDERS.map((folder) => (
                                    <SelectItem key={folder} value={folder} className="text-xs">
                                      {folder}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-muted-foreground mb-1">Documents:</p>
                              <Select onValueChange={(value) => updateFileFolder(file.id, value)}>
                                <SelectTrigger className="h-8 text-xs">
                                  <SelectValue placeholder="Select..." />
                                </SelectTrigger>
                                <SelectContent>
                                  {DOCUMENT_FOLDERS.map((folder) => (
                                    <SelectItem key={folder} value={folder} className="text-xs">
                                      {folder}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          {customFolders.length > 0 && (
                            <div>
                              <p className="text-xs font-medium text-muted-foreground mb-1">Custom:</p>
                              <Select onValueChange={(value) => updateFileFolder(file.id, value, value)}>
                                <SelectTrigger className="h-8 text-xs">
                                  <SelectValue placeholder="Select custom..." />
                                </SelectTrigger>
                                <SelectContent>
                                  {customFolders.map((folder) => (
                                    <SelectItem key={folder} value={folder} className="text-xs">
                                      {folder}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <Button variant="ghost" size="sm" onClick={() => removeFile(file.id)} className="flex-shrink-0">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              {allFilesCompleted && (
                <div className="pt-4 border-t border-border">
                  {onComplete ? (
                    <Button className="w-full" size="lg" onClick={handleGenerateWebsite}>
                      Continue to AI Processing
                    </Button>
                  ) : (
                    <Link href="/project/1/extraction">
                      <Button className="w-full" size="lg">
                        Generate LRD Website
                      </Button>
                    </Link>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
