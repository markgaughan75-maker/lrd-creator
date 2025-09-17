"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Building2, User, MapPin, Globe, CheckCircle, ArrowRight } from "lucide-react"

interface ClientInfo {
  // Project Details
  projectName: string
  projectType: string
  projectDescription: string
  siteAddress: string
  county: string
  planningAuthority: string

  // Developer/Client Information
  developerName: string
  companyName: string
  contactPerson: string
  email: string
  phone: string
  website: string

  // Domain Preferences
  preferredDomain: string
  domainOption: "subdomain" | "custom"
  customDomain?: string

  // Additional Information
  targetAudience: string
  keyMessages: string
  specialRequirements: string
}

const PROJECT_TYPES = [
  "Residential Development",
  "Commercial Development",
  "Mixed-Use Development",
  "Industrial Development",
  "Infrastructure Project",
  "Renovation/Extension",
  "Other",
]

const IRISH_COUNTIES = [
  "Carlow",
  "Cavan",
  "Clare",
  "Cork",
  "Donegal",
  "Dublin",
  "Galway",
  "Kerry",
  "Kildare",
  "Kilkenny",
  "Laois",
  "Leitrim",
  "Limerick",
  "Longford",
  "Louth",
  "Mayo",
  "Meath",
  "Monaghan",
  "Offaly",
  "Roscommon",
  "Sligo",
  "Tipperary",
  "Waterford",
  "Westmeath",
  "Wexford",
  "Wicklow",
]

const PLANNING_AUTHORITIES = [
  "Dublin City Council",
  "Fingal County Council",
  "South Dublin County Council",
  "Dún Laoghaire-Rathdown County Council",
  "Cork City Council",
  "Cork County Council",
  "Galway City Council",
  "Galway County Council",
  "Limerick City and County Council",
  "Waterford City and County Council",
  "An Bord Pleanála",
]

interface ClientInfoFormProps {
  onComplete: (clientInfo: ClientInfo) => void
  initialData?: Partial<ClientInfo>
}

export function ClientInfoForm({ onComplete, initialData }: ClientInfoFormProps) {
  const [formData, setFormData] = useState<ClientInfo>({
    projectName: initialData?.projectName || "",
    projectType: initialData?.projectType || "",
    projectDescription: initialData?.projectDescription || "",
    siteAddress: initialData?.siteAddress || "",
    county: initialData?.county || "",
    planningAuthority: initialData?.planningAuthority || "",
    developerName: initialData?.developerName || "",
    companyName: initialData?.companyName || "",
    contactPerson: initialData?.contactPerson || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    website: initialData?.website || "",
    preferredDomain: initialData?.preferredDomain || "",
    domainOption: initialData?.domainOption || "subdomain",
    customDomain: initialData?.customDomain || "",
    targetAudience: initialData?.targetAudience || "",
    keyMessages: initialData?.keyMessages || "",
    specialRequirements: initialData?.specialRequirements || "",
  })

  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4

  const updateFormData = (field: keyof ClientInfo, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const generateDomainSuggestion = (projectName: string) => {
    return projectName
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, "-")
      .substring(0, 30)
  }

  const handleProjectNameChange = (value: string) => {
    updateFormData("projectName", value)
    if (value && !formData.preferredDomain) {
      updateFormData("preferredDomain", generateDomainSuggestion(value))
    }
  }

  const isStepComplete = (step: number) => {
    switch (step) {
      case 1:
        return formData.projectName && formData.projectType && formData.siteAddress && formData.county
      case 2:
        return formData.developerName && formData.contactPerson && formData.email && formData.phone
      case 3:
        return formData.preferredDomain && (formData.domainOption === "subdomain" || formData.customDomain)
      case 4:
        return true // Optional step
      default:
        return false
    }
  }

  const canProceed = isStepComplete(currentStep)
  const isFormComplete = isStepComplete(1) && isStepComplete(2) && isStepComplete(3)

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete(formData)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Client Information & Website Setup
          </CardTitle>
          <CardDescription>
            Step {currentStep} of {totalSteps}: Let's gather the information needed to build your LRD website
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div key={i} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    i + 1 < currentStep
                      ? "bg-green-500 text-white"
                      : i + 1 === currentStep
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {i + 1 < currentStep ? <CheckCircle className="w-4 h-4" /> : i + 1}
                </div>
                {i < totalSteps - 1 && (
                  <div className={`w-12 h-1 mx-2 ${i + 1 < currentStep ? "bg-green-500" : "bg-muted"}`} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              Project Information
            </CardTitle>
            <CardDescription>Tell us about your development project</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="projectName">Project Name *</Label>
              <Input
                id="projectName"
                placeholder="e.g., Clongriffin Phase 2 Development"
                value={formData.projectName}
                onChange={(e) => handleProjectNameChange(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectType">Project Type *</Label>
              <Select value={formData.projectType} onValueChange={(value) => updateFormData("projectType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select project type" />
                </SelectTrigger>
                <SelectContent>
                  {PROJECT_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectDescription">Project Description</Label>
              <Textarea
                id="projectDescription"
                placeholder="Brief description of your development project..."
                value={formData.projectDescription}
                onChange={(e) => updateFormData("projectDescription", e.target.value)}
                className="min-h-20"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="siteAddress">Site Address *</Label>
                <Input
                  id="siteAddress"
                  placeholder="Full site address"
                  value={formData.siteAddress}
                  onChange={(e) => updateFormData("siteAddress", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="county">County *</Label>
                <Select value={formData.county} onValueChange={(value) => updateFormData("county", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select county" />
                  </SelectTrigger>
                  <SelectContent>
                    {IRISH_COUNTIES.map((county) => (
                      <SelectItem key={county} value={county}>
                        {county}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="planningAuthority">Planning Authority</Label>
              <Select
                value={formData.planningAuthority}
                onValueChange={(value) => updateFormData("planningAuthority", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select planning authority" />
                </SelectTrigger>
                <SelectContent>
                  {PLANNING_AUTHORITIES.map((authority) => (
                    <SelectItem key={authority} value={authority}>
                      {authority}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Developer & Contact Information
            </CardTitle>
            <CardDescription>Who should we contact about this project?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="developerName">Developer/Company Name *</Label>
                <Input
                  id="developerName"
                  placeholder="e.g., Cairn Homes Properties Ltd"
                  value={formData.developerName}
                  onChange={(e) => updateFormData("developerName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactPerson">Contact Person *</Label>
                <Input
                  id="contactPerson"
                  placeholder="Primary contact name"
                  value={formData.contactPerson}
                  onChange={(e) => updateFormData("contactPerson", e.target.value)}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="contact@company.ie"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  placeholder="+353 1 234 5678"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Company Website</Label>
              <Input
                id="website"
                placeholder="https://www.company.ie"
                value={formData.website}
                onChange={(e) => updateFormData("website", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 3 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Domain & Website Setup
            </CardTitle>
            <CardDescription>Choose how your LRD website will be accessed</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-3">
                <Label>Domain Option</Label>
                <div className="space-y-3">
                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      formData.domainOption === "subdomain"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => updateFormData("domainOption", "subdomain")}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        checked={formData.domainOption === "subdomain"}
                        onChange={() => updateFormData("domainOption", "subdomain")}
                        className="text-primary"
                      />
                      <div>
                        <p className="font-medium text-foreground">Free LRD Subdomain</p>
                        <p className="text-sm text-muted-foreground">yourproject.lrd.ie (Included in price)</p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      formData.domainOption === "custom"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => updateFormData("domainOption", "custom")}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        checked={formData.domainOption === "custom"}
                        onChange={() => updateFormData("domainOption", "custom")}
                        className="text-primary"
                      />
                      <div>
                        <p className="font-medium text-foreground">Custom Domain</p>
                        <p className="text-sm text-muted-foreground">yourproject.ie or yourcompany.com (+€50/year)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {formData.domainOption === "subdomain" && (
                <div className="space-y-2">
                  <Label htmlFor="preferredDomain">Subdomain Name *</Label>
                  <div className="flex">
                    <Input
                      id="preferredDomain"
                      value={formData.preferredDomain}
                      onChange={(e) => updateFormData("preferredDomain", e.target.value)}
                      className="rounded-r-none"
                      placeholder="your-project-name"
                    />
                    <div className="px-3 py-2 bg-muted border border-l-0 rounded-r-md text-sm text-muted-foreground">
                      .lrd.ie
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Your website will be available at:{" "}
                    <strong>{formData.preferredDomain || "your-project"}.lrd.ie</strong>
                  </p>
                </div>
              )}

              {formData.domainOption === "custom" && (
                <div className="space-y-2">
                  <Label htmlFor="customDomain">Custom Domain *</Label>
                  <Input
                    id="customDomain"
                    value={formData.customDomain}
                    onChange={(e) => updateFormData("customDomain", e.target.value)}
                    placeholder="yourproject.ie or yourcompany.com"
                  />
                  <p className="text-xs text-muted-foreground">
                    We'll help you register and configure your custom domain (+€50/year)
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 4 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Additional Information
            </CardTitle>
            <CardDescription>Optional details to help us create a better website for you</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="targetAudience">Target Audience</Label>
              <Input
                id="targetAudience"
                placeholder="e.g., Local residents, planning authority, community groups"
                value={formData.targetAudience}
                onChange={(e) => updateFormData("targetAudience", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="keyMessages">Key Messages</Label>
              <Textarea
                id="keyMessages"
                placeholder="What are the main benefits or messages you want to communicate about this development?"
                value={formData.keyMessages}
                onChange={(e) => updateFormData("keyMessages", e.target.value)}
                className="min-h-20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialRequirements">Special Requirements</Label>
              <Textarea
                id="specialRequirements"
                placeholder="Any specific features, accessibility requirements, or other considerations?"
                value={formData.specialRequirements}
                onChange={(e) => updateFormData("specialRequirements", e.target.value)}
                className="min-h-20"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
          Back
        </Button>

        <div className="flex items-center gap-2">
          {!canProceed && currentStep < 4 && (
            <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">
              Please complete required fields
            </Badge>
          )}

          <Button onClick={handleNext} disabled={!canProceed && currentStep < 4}>
            {currentStep === totalSteps ? (
              isFormComplete ? (
                <>
                  Complete Setup
                  <CheckCircle className="w-4 h-4 ml-2" />
                </>
              ) : (
                "Skip & Complete"
              )
            ) : (
              <>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
