"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Building2,
  MapPin,
  FileText,
  CheckCircle,
  Clock,
  Users,
  Car,
  Leaf,
  Calendar,
  ArrowLeft,
  Download,
  Eye,
} from "lucide-react"
import Link from "next/link"

// Mock extracted data (in real app, this would come from API)
const extractedData = {
  projectInfo: {
    name: "Clongriffin Phase 2 Development",
    location: "Clongriffin, Dublin 13",
    developer: "Cairn Homes Properties Ltd",
    planningRef: "F23A/0456",
    applicationDate: "2023-08-15",
    description:
      "Large-scale residential development comprising 245 residential units including apartments, duplexes, and houses with associated amenities and infrastructure.",
  },
  siteDetails: {
    area: "12.4 hectares",
    zoning: "Z1 - Residential",
    coordinates: {
      lat: 53.3912,
      lng: -6.1534,
    },
    boundaries:
      "Bounded by Clongriffin Road to the north, existing residential development to the east and south, and open space to the west.",
  },
  development: {
    totalUnits: 245,
    unitTypes: [
      { type: "1-bed apartments", count: 85 },
      { type: "2-bed apartments", count: 95 },
      { type: "3-bed duplexes", count: 45 },
      { type: "4-bed houses", count: 20 },
    ],
    amenities: [
      "Childcare facility (60 spaces)",
      "Community center",
      "Retail units (3 no.)",
      "Public open space (2.1 hectares)",
      "Playground and recreational facilities",
    ],
    parking: {
      residential: 295,
      visitor: 25,
      commercial: 15,
    },
  },
  compliance: {
    environmentalImpact: "Environmental Impact Assessment submitted - no significant impacts identified",
    trafficAssessment: "Traffic Impact Assessment shows acceptable impact on local road network",
    drainage: "Sustainable drainage system (SuDS) proposed with attenuation ponds",
    energyRating: "All units designed to achieve A3 BER rating minimum",
    accessibility: "Full compliance with Part M of Building Regulations",
  },
  timeline: {
    applicationSubmitted: "2023-08-15",
    publicConsultation: "2023-09-01 to 2023-09-29",
    expectedDecision: "2024-02-15",
    constructionStart: "2024-06-01",
    phaseCompletions: [
      { phase: "Phase 1 (80 units)", completion: "2025-12-01" },
      { phase: "Phase 2 (85 units)", completion: "2026-08-01" },
      { phase: "Phase 3 (80 units)", completion: "2027-04-01" },
    ],
  },
  documents: [
    {
      type: "Planning Application Form",
      status: "processed",
      keyInfo: "Main application details, site description, development proposal",
    },
    {
      type: "Architectural Drawings",
      status: "processed",
      keyInfo: "Site layout, floor plans, elevations, sections for all building types",
    },
    {
      type: "Planning Statement",
      status: "processed",
      keyInfo: "Planning policy compliance, design rationale, community benefits",
    },
    {
      type: "Environmental Impact Assessment",
      status: "processed",
      keyInfo: "Environmental considerations, mitigation measures, monitoring requirements",
    },
    {
      type: "Traffic Impact Assessment",
      status: "processed",
      keyInfo: "Traffic generation, road capacity analysis, sustainable transport measures",
    },
  ],
}

export default function ExtractionPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("overview")
  const [processingComplete, setProcessingComplete] = useState(false)

  useEffect(() => {
    // Simulate processing completion
    const timer = setTimeout(() => {
      setProcessingComplete(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                  <Building2 className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">AI Extraction Results</h1>
                  <p className="text-sm text-muted-foreground">Project ID: {params.id}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-green-100 text-green-800 border-green-200">
                <CheckCircle className="w-3 h-3 mr-1" />
                Processing Complete
              </Badge>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button>
                <Eye className="w-4 h-4 mr-2" />
                Generate Website
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {!processingComplete ? (
          // Processing State
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                AI Processing Documents
              </CardTitle>
              <CardDescription>
                Our AI is analyzing your planning documents and extracting key information...
              </CardDescription>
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
                  <span>Planning Application Form processed</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Architectural drawings analyzed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <span>Environmental assessment processing...</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Traffic impact assessment pending</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          // Results State
          <div className="space-y-6">
            {/* Summary Card */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">{extractedData.projectInfo.name}</CardTitle>
                    <CardDescription className="text-base mt-2">
                      {extractedData.projectInfo.description}
                    </CardDescription>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200">Confidence: 94%</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">{extractedData.projectInfo.location}</p>
                      <p className="text-sm text-muted-foreground">Location</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">{extractedData.projectInfo.planningRef}</p>
                      <p className="text-sm text-muted-foreground">Planning Reference</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Building2 className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">{extractedData.development.totalUnits} units</p>
                      <p className="text-sm text-muted-foreground">Total Development</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="development">Development</TabsTrigger>
                <TabsTrigger value="compliance">Compliance</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="w-5 h-5" />
                        Site Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-foreground">Area</p>
                        <p className="text-sm text-muted-foreground">{extractedData.siteDetails.area}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Zoning</p>
                        <p className="text-sm text-muted-foreground">{extractedData.siteDetails.zoning}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Boundaries</p>
                        <p className="text-sm text-muted-foreground">{extractedData.siteDetails.boundaries}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Building2 className="w-5 h-5" />
                        Developer Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-foreground">Developer</p>
                        <p className="text-sm text-muted-foreground">{extractedData.projectInfo.developer}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Application Date</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(extractedData.projectInfo.applicationDate).toLocaleDateString("en-IE")}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="development" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="w-5 h-5" />
                        Unit Mix
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {extractedData.development.unitTypes.map((unit, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm text-foreground">{unit.type}</span>
                            <Badge variant="outline">{unit.count} units</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Car className="w-5 h-5" />
                        Parking Provision
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-foreground">Residential</span>
                        <Badge variant="outline">{extractedData.development.parking.residential} spaces</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-foreground">Visitor</span>
                        <Badge variant="outline">{extractedData.development.parking.visitor} spaces</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-foreground">Commercial</span>
                        <Badge variant="outline">{extractedData.development.parking.commercial} spaces</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Amenities & Facilities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-3">
                      {extractedData.development.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-foreground">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="compliance" className="space-y-6">
                <div className="grid gap-6">
                  {Object.entries(extractedData.compliance).map(([key, value]) => (
                    <Card key={key}>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 capitalize">
                          <Leaf className="w-5 h-5" />
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{value}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="timeline" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Project Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Application Submitted</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(extractedData.timeline.applicationSubmitted).toLocaleDateString("en-IE")}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Public Consultation</p>
                          <p className="text-xs text-muted-foreground">{extractedData.timeline.publicConsultation}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Expected Decision</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(extractedData.timeline.expectedDecision).toLocaleDateString("en-IE")}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <h4 className="text-sm font-medium text-foreground mb-3">Construction Phases</h4>
                      <div className="space-y-2">
                        {extractedData.timeline.phaseCompletions.map((phase, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm text-foreground">{phase.phase}</span>
                            <span className="text-xs text-muted-foreground">
                              {new Date(phase.completion).toLocaleDateString("en-IE")}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="space-y-6">
                <div className="grid gap-4">
                  {extractedData.documents.map((doc, index) => (
                    <Card key={index}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <FileText className="w-5 h-5 text-primary mt-0.5" />
                            <div>
                              <h4 className="font-medium text-foreground">{doc.type}</h4>
                              <p className="text-sm text-muted-foreground mt-1">{doc.keyInfo}</p>
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-800 border-green-200">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Processed
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  )
}
