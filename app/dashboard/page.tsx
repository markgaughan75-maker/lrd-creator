"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building2, FileText, CheckCircle, Eye, Plus } from "lucide-react"
import { ProjectCreationWorkflow } from "@/components/project-creation-workflow"
import { ProjectCard } from "@/components/project-card"
import Link from "next/link"

// Mock data for demonstration
const mockProjects = [
  {
    id: "1",
    name: "Clongriffin Phase 2",
    status: "completed" as const,
    progress: 100,
    documentsCount: 12,
    websiteUrl: "https://clongriffin-phase2.lrd.ie",
    createdAt: "2024-01-15",
    location: "Dublin 13",
  },
  {
    id: "2",
    name: "Sandyford Gardens",
    status: "processing" as const,
    progress: 65,
    documentsCount: 8,
    websiteUrl: null,
    createdAt: "2024-01-20",
    location: "Dublin 18",
  },
  {
    id: "3",
    name: "Cork Docklands",
    status: "uploaded" as const,
    progress: 25,
    documentsCount: 15,
    websiteUrl: null,
    createdAt: "2024-01-22",
    location: "Cork City",
  },
]

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

  const handleCloneProject = (projectId: string) => {
    const project = mockProjects.find((p) => p.id === projectId)
    if (project) {
      // In a real app, this would create a new project with cloned data
      console.log(`Cloning project: ${project.name}`)
      // Redirect to payment flow for €200 clone fee
      window.location.href = `/clone/${projectId}/payment`
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Building2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">LRD Builder AI</h1>
                <p className="text-sm text-muted-foreground">Dashboard</p>
              </div>
            </Link>
            <div className="flex items-center gap-3">
              <Link href="/manage">
                <Button variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  View Public Site
                </Button>
              </Link>
              <Button onClick={() => setActiveTab("upload")}>
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="upload">Upload</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">+1 from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Websites</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1</div>
                  <p className="text-xs text-muted-foreground">Live and compliant</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Documents Processed</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">35</div>
                  <p className="text-xs text-muted-foreground">Across all projects</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates on your LRD projects</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Clongriffin Phase 2 website is now live</p>
                    <p className="text-xs text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Sandyford Gardens - AI processing 65% complete</p>
                    <p className="text-xs text-muted-foreground">4 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Cork Docklands - 15 documents uploaded</p>
                    <p className="text-xs text-muted-foreground">1 day ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="upload" className="space-y-6">
            <div className="max-w-4xl mx-auto">
              <ProjectCreationWorkflow />

              {/* Upload Guidelines */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Document Guidelines
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Required Documents</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Planning Application Form</li>
                        <li>• Site Location Map</li>
                        <li>• Architectural Drawings</li>
                        <li>• Planning Statement</li>
                        <li>• Environmental Impact Assessment</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Optional Documents</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Traffic Impact Assessment</li>
                        <li>• Landscape Plans</li>
                        <li>• Engineering Reports</li>
                        <li>• Community Consultation Reports</li>
                        <li>• Additional Supporting Documents</li>
                      </ul>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      <strong>File Requirements:</strong> PDF format only, maximum 50MB per file, clear and readable
                      documents for best AI processing results.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Your Projects</h2>
                <p className="text-muted-foreground">Manage your LRD website projects</p>
              </div>
              <Button onClick={() => setActiveTab("upload")}>
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </div>

            <div className="grid gap-6">
              {mockProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onClone={handleCloneProject} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
