"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, FileText, User, Upload, ArrowRight } from "lucide-react"
import { ClientInfoForm } from "./client-info-form"
import { PDFUploadZone } from "./pdf-upload-zone"
import Link from "next/link"

interface ClientInfo {
  projectName: string
  projectType: string
  projectDescription: string
  siteAddress: string
  county: string
  planningAuthority: string
  developerName: string
  companyName: string
  contactPerson: string
  email: string
  phone: string
  website: string
  preferredDomain: string
  domainOption: "subdomain" | "custom"
  customDomain?: string
  targetAudience: string
  keyMessages: string
  specialRequirements: string
}

type WorkflowStep = "client-info" | "document-upload" | "processing"

export function ProjectCreationWorkflow() {
  const [currentStep, setCurrentStep] = useState<WorkflowStep>("client-info")
  const [clientInfo, setClientInfo] = useState<ClientInfo | null>(null)
  const [projectId, setProjectId] = useState<string | null>(null)

  const handleClientInfoComplete = (info: ClientInfo) => {
    setClientInfo(info)
    // In real app, this would create the project in the database
    const newProjectId = `project-${Date.now()}`
    setProjectId(newProjectId)
    setCurrentStep("document-upload")
  }

  const handleDocumentUploadComplete = () => {
    setCurrentStep("processing")
  }

  const getStepStatus = (step: WorkflowStep) => {
    const steps: WorkflowStep[] = ["client-info", "document-upload", "processing"]
    const currentIndex = steps.indexOf(currentStep)
    const stepIndex = steps.indexOf(step)

    if (stepIndex < currentIndex) return "completed"
    if (stepIndex === currentIndex) return "active"
    return "pending"
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Progress Header */}
      <Card>
        <CardHeader>
          <CardTitle>Create New LRD Website</CardTitle>
          <CardDescription>Follow these steps to create your compliant Irish planning website</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                  getStepStatus("client-info") === "completed"
                    ? "bg-green-100 text-green-800"
                    : getStepStatus("client-info") === "active"
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {getStepStatus("client-info") === "completed" ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">Client Information</span>
              </div>

              <ArrowRight className="w-4 h-4 text-muted-foreground" />

              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                  getStepStatus("document-upload") === "completed"
                    ? "bg-green-100 text-green-800"
                    : getStepStatus("document-upload") === "active"
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {getStepStatus("document-upload") === "completed" ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">Document Upload</span>
              </div>

              <ArrowRight className="w-4 h-4 text-muted-foreground" />

              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                  getStepStatus("processing") === "completed"
                    ? "bg-green-100 text-green-800"
                    : getStepStatus("processing") === "active"
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {getStepStatus("processing") === "completed" ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <FileText className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">AI Processing</span>
              </div>
            </div>

            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              €450 per website
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      {currentStep === "client-info" && <ClientInfoForm onComplete={handleClientInfoComplete} />}

      {currentStep === "document-upload" && clientInfo && (
        <div className="space-y-6">
          {/* Client Info Summary */}
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <CheckCircle className="w-5 h-5" />
                Client Information Complete
              </CardTitle>
              <CardDescription className="text-green-700">
                Project: {clientInfo.projectName} | Domain: {clientInfo.preferredDomain}
                {clientInfo.domainOption === "subdomain" ? ".lrd.ie" : ""}
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Document Upload */}
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Upload Planning Documents</h2>
              <p className="text-muted-foreground">
                Upload your planning application PDFs, drawings, and supporting documents.
              </p>
            </div>

            <PDFUploadZone initialProjectName={clientInfo.projectName} onComplete={handleDocumentUploadComplete} />
          </div>
        </div>
      )}

      {currentStep === "processing" && clientInfo && projectId && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              Processing Your Project
            </CardTitle>
            <CardDescription>Creating your LRD website from the uploaded documents...</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span>Document Analysis</span>
                <span className="font-medium">85%</span>
              </div>
              <Progress value={85} />
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Client information processed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Documents organized into folders</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <span>AI extracting planning information...</span>
              </div>
            </div>

            <div className="pt-4 border-t border-border text-center">
              <p className="text-sm text-muted-foreground mb-4">
                This usually takes 2-3 minutes. You'll be redirected automatically when complete.
              </p>
              <Link href={`/project/${projectId}/extraction`}>
                <Button variant="outline">View Processing Details</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
