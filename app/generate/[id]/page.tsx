"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Building2, ArrowLeft, Download, Globe, Palette, Settings, CheckCircle, ExternalLink } from "lucide-react"
import Link from "next/link"

const templates = [
  {
    id: "modern",
    name: "Modern Professional",
    description: "Clean, contemporary design with emphasis on visual hierarchy",
    preview: "/modern-professional-website-template.jpg",
  },
  {
    id: "classic",
    name: "Classic Corporate",
    description: "Traditional layout with formal styling, ideal for established developers",
    preview: "/classic-corporate-website-template.jpg",
  },
  {
    id: "minimal",
    name: "Minimal Clean",
    description: "Minimalist approach focusing on content and compliance documentation",
    preview: "/minimal-clean-website-template.jpg",
  },
]

const colorSchemes = [
  { id: "blue", name: "Professional Blue", primary: "#2563eb", secondary: "#f1f5f9" },
  { id: "green", name: "Natural Green", primary: "#059669", secondary: "#f0fdf4" },
  { id: "amber", name: "Warm Amber", primary: "#d97706", secondary: "#fefce8" },
  { id: "slate", name: "Modern Slate", primary: "#475569", secondary: "#f8fafc" },
]

export default function GeneratePage({ params }: { params: { id: string } }) {
  const [selectedTemplate, setSelectedTemplate] = useState("modern")
  const [selectedColorScheme, setSelectedColorScheme] = useState("blue")
  const [customization, setCustomization] = useState({
    siteName: "Clongriffin Phase 2 LRD",
    domain: "clongriffin-phase2",
    contactEmail: "info@cairnhomes.ie",
    contactPhone: "+353 1 234 5678",
    companyLogo: "",
    heroImage: "",
    additionalPages: ["community-benefits", "environmental-impact"],
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationComplete, setGenerationComplete] = useState(false)

  const handleGenerate = async () => {
    setIsGenerating(true)
    // Simulate website generation
    setTimeout(() => {
      setIsGenerating(false)
      setGenerationComplete(true)
    }, 5000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href={`/project/${params.id}/extraction`}>
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Extraction
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                  <Building2 className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">LRD Website Generator</h1>
                  <p className="text-sm text-muted-foreground">Project ID: {params.id}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {generationComplete && (
                <Button variant="outline" asChild>
                  <a href={`https://${customization.domain}.lrd.ie`} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Live Site
                  </a>
                </Button>
              )}
              <Button onClick={handleGenerate} disabled={isGenerating}>
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin mr-2"></div>
                    Generating...
                  </>
                ) : generationComplete ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Regenerate
                  </>
                ) : (
                  <>
                    <Globe className="w-4 h-4 mr-2" />
                    Generate Website
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {isGenerating ? (
          // Generation Progress
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                Generating Your LRD Website
              </CardTitle>
              <CardDescription>Creating a compliant Irish planning website from your extracted data...</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Template structure created</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Planning documents organized</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating compliance pages...</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border border-muted-foreground rounded-full"></div>
                  <span className="text-muted-foreground">Deploying to domain</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : generationComplete ? (
          // Success State
          <div className="space-y-6">
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="w-6 h-6" />
                  Website Generated Successfully!
                </CardTitle>
                <CardDescription className="text-green-700">
                  Your LRD website is now live and compliant with Irish planning requirements.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Button asChild>
                    <a href={`https://${customization.domain}.lrd.ie`} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Live Website
                    </a>
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download Files
                  </Button>
                  <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Manage Settings
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Generated Website Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Website Preview</CardTitle>
                <CardDescription>Preview of your generated LRD website</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border border-border rounded-lg overflow-hidden">
                  <iframe
                    src="/lrd-preview"
                    className="w-full h-96"
                    title="Generated LRD Website Preview"
                    frameBorder="0"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          // Configuration State
          <Tabs defaultValue="template" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="template">Template</TabsTrigger>
              <TabsTrigger value="design">Design</TabsTrigger>
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="template" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5" />
                    Choose Template
                  </CardTitle>
                  <CardDescription>Select a template that best represents your development project</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    {templates.map((template) => (
                      <div
                        key={template.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          selectedTemplate === template.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setSelectedTemplate(template.id)}
                      >
                        <img
                          src={template.preview || "/placeholder.svg"}
                          alt={template.name}
                          className="w-full h-32 object-cover rounded mb-3"
                        />
                        <h3 className="font-semibold text-foreground mb-1">{template.name}</h3>
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                        {selectedTemplate === template.id && (
                          <Badge className="mt-2 bg-primary text-primary-foreground">Selected</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="design" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Color Scheme</CardTitle>
                  <CardDescription>Choose colors that match your brand identity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {colorSchemes.map((scheme) => (
                      <div
                        key={scheme.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          selectedColorScheme === scheme.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setSelectedColorScheme(scheme.id)}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex gap-1">
                            <div className="w-6 h-6 rounded" style={{ backgroundColor: scheme.primary }}></div>
                            <div className="w-6 h-6 rounded" style={{ backgroundColor: scheme.secondary }}></div>
                          </div>
                          <span className="font-medium text-foreground">{scheme.name}</span>
                        </div>
                        {selectedColorScheme === scheme.id && (
                          <Badge className="bg-primary text-primary-foreground">Selected</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="content" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Site Information</CardTitle>
                  <CardDescription>Customize the basic information for your LRD website</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="siteName">Site Name</Label>
                      <Input
                        id="siteName"
                        value={customization.siteName}
                        onChange={(e) => setCustomization((prev) => ({ ...prev, siteName: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="domain">Domain Name</Label>
                      <div className="flex">
                        <Input
                          id="domain"
                          value={customization.domain}
                          onChange={(e) => setCustomization((prev) => ({ ...prev, domain: e.target.value }))}
                          className="rounded-r-none"
                        />
                        <div className="px-3 py-2 bg-muted border border-l-0 rounded-r-md text-sm text-muted-foreground">
                          .lrd.ie
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contactEmail">Contact Email</Label>
                      <Input
                        id="contactEmail"
                        type="email"
                        value={customization.contactEmail}
                        onChange={(e) => setCustomization((prev) => ({ ...prev, contactEmail: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactPhone">Contact Phone</Label>
                      <Input
                        id="contactPhone"
                        value={customization.contactPhone}
                        onChange={(e) => setCustomization((prev) => ({ ...prev, contactPhone: e.target.value }))}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Additional Pages</CardTitle>
                  <CardDescription>Select additional pages to include in your LRD website</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      {
                        id: "community-benefits",
                        label: "Community Benefits",
                        description: "Highlight positive community impact",
                      },
                      {
                        id: "environmental-impact",
                        label: "Environmental Impact",
                        description: "Environmental assessments and mitigation",
                      },
                      {
                        id: "traffic-management",
                        label: "Traffic Management",
                        description: "Traffic impact and management plans",
                      },
                      {
                        id: "construction-updates",
                        label: "Construction Updates",
                        description: "Progress updates during construction",
                      },
                      { id: "faq", label: "Frequently Asked Questions", description: "Common questions and answers" },
                    ].map((page) => (
                      <div key={page.id} className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id={page.id}
                          checked={customization.additionalPages.includes(page.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setCustomization((prev) => ({
                                ...prev,
                                additionalPages: [...prev.additionalPages, page.id],
                              }))
                            } else {
                              setCustomization((prev) => ({
                                ...prev,
                                additionalPages: prev.additionalPages.filter((p) => p !== page.id),
                              }))
                            }
                          }}
                          className="rounded border-border"
                        />
                        <div>
                          <label htmlFor={page.id} className="text-sm font-medium text-foreground cursor-pointer">
                            {page.label}
                          </label>
                          <p className="text-xs text-muted-foreground">{page.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Compliance Settings</CardTitle>
                  <CardDescription>Configure Irish planning compliance features</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">Public Consultation Notice</p>
                        <p className="text-xs text-muted-foreground">
                          Display required public consultation information
                        </p>
                      </div>
                      <input type="checkbox" defaultChecked className="rounded border-border" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">Document Download Links</p>
                        <p className="text-xs text-muted-foreground">Provide direct links to planning documents</p>
                      </div>
                      <input type="checkbox" defaultChecked className="rounded border-border" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">Contact Information Display</p>
                        <p className="text-xs text-muted-foreground">Show developer contact details prominently</p>
                      </div>
                      <input type="checkbox" defaultChecked className="rounded border-border" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">Planning Authority Links</p>
                        <p className="text-xs text-muted-foreground">Include links to relevant planning authority</p>
                      </div>
                      <input type="checkbox" defaultChecked className="rounded border-border" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>SEO & Analytics</CardTitle>
                  <CardDescription>Optimize your website for search engines and track performance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="metaDescription">Meta Description</Label>
                    <Textarea
                      id="metaDescription"
                      placeholder="Brief description of your development project for search engines..."
                      className="min-h-20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="keywords">Keywords</Label>
                    <Input id="keywords" placeholder="residential development, Dublin, planning application..." />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}
