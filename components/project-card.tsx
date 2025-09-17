"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Building2, Calendar, FileText, Eye, Settings, ExternalLink, MapPin, Copy } from "lucide-react"
import Link from "next/link"

interface Project {
  id: string
  name: string
  status: "uploaded" | "processing" | "completed" | "error"
  progress: number
  documentsCount: number
  websiteUrl: string | null
  createdAt: string
  location: string
}

interface ProjectCardProps {
  project: Project
  onClone?: (projectId: string) => void
}

export function ProjectCard({ project, onClone }: ProjectCardProps) {
  const getStatusColor = (status: Project["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "uploaded":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "error":
        return "bg-red-100 text-red-800 border-red-200"
    }
  }

  const getStatusLabel = (status: Project["status"]) => {
    switch (status) {
      case "completed":
        return "Live"
      case "processing":
        return "Processing"
      case "uploaded":
        return "Uploaded"
      case "error":
        return "Error"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IE", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              {project.name}
            </CardTitle>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {project.location}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatDate(project.createdAt)}
              </div>
              <div className="flex items-center gap-1">
                <FileText className="w-4 h-4" />
                {project.documentsCount} documents
              </div>
            </div>
          </div>
          <Badge className={getStatusColor(project.status)}>{getStatusLabel(project.status)}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {project.status !== "completed" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {project.status === "processing" ? "AI Processing" : "Upload Progress"}
              </span>
              <span className="font-medium">{project.progress}%</span>
            </div>
            <Progress value={project.progress} />
          </div>
        )}

        <div className="flex items-center gap-2">
          {project.websiteUrl ? (
            <Button asChild className="flex-1">
              <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Website
              </a>
            </Button>
          ) : project.status === "completed" ? (
            <Link href="/lrd-preview" className="flex-1">
              <Button className="w-full">
                <Eye className="w-4 h-4 mr-2" />
                Preview Website
              </Button>
            </Link>
          ) : (
            <Button disabled className="flex-1">
              <Eye className="w-4 h-4 mr-2" />
              Website Pending
            </Button>
          )}

          <Link href={`/project/${project.id}/extraction`}>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Manage
            </Button>
          </Link>
        </div>

        {project.status === "completed" && onClone && (
          <div className="pt-2 border-t border-border">
            <Button variant="outline" className="w-full bg-transparent" onClick={() => onClone(project.id)}>
              <Copy className="w-4 h-4 mr-2" />
              Clone for Edit & Resubmit (€200)
            </Button>
            <p className="text-xs text-muted-foreground mt-1 text-center">Perfect for planning refusals or updates</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
