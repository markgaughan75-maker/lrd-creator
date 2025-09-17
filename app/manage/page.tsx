import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  Globe,
  Settings,
  BarChart3,
  Eye,
  Edit,
  Download,
  Share2,
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
} from "lucide-react"
import Link from "next/link"

export default function ManagePage() {
  const websites = [
    {
      id: 1,
      name: "Clongiffin Residential Development",
      domain: "clongriffinlrd.com",
      status: "live",
      created: "2024-02-15",
      views: 1247,
      compliance: "compliant",
      planningRef: "PL29N.312456",
    },
    {
      id: 2,
      name: "Sandyford Heights LRD",
      domain: "sandyfordheightslrd.ie",
      status: "draft",
      created: "2024-02-20",
      views: 0,
      compliance: "pending",
      planningRef: "PL29S.312789",
    },
    {
      id: 3,
      name: "Phoenix Park Residences",
      domain: "phoenixparklrd.com",
      status: "live",
      created: "2024-01-28",
      views: 892,
      compliance: "compliant",
      planningRef: "PL29C.311234",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "live":
        return <Badge className="bg-green-100 text-green-800">Live</Badge>
      case "draft":
        return <Badge className="bg-yellow-100 text-yellow-800">Draft</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getComplianceBadge = (compliance: string) => {
    switch (compliance) {
      case "compliant":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            Compliant
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            Pending Review
          </Badge>
        )
      case "issues":
        return (
          <Badge className="bg-red-100 text-red-800">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Issues Found
          </Badge>
        )
      default:
        return <Badge variant="secondary">{compliance}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Website Management</h1>
          <p className="text-slate-600">Manage your LRD websites and monitor compliance</p>
        </div>

        <Tabs defaultValue="websites" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="websites">My Websites</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          <TabsContent value="websites" className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input placeholder="Search websites..." className="pl-10 w-80" />
              </div>
              <Button className="bg-amber-600 hover:bg-amber-700" asChild>
                <Link href="/dashboard">Create New Website</Link>
              </Button>
            </div>

            <div className="grid gap-6">
              {websites.map((website) => (
                <Card key={website.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <CardTitle className="text-xl">{website.name}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <Globe className="h-4 w-4" />
                          {website.domain}
                        </CardDescription>
                        <div className="flex items-center gap-4 text-sm text-slate-600">
                          <span>Planning Ref: {website.planningRef}</span>
                          <span>Created: {website.created}</span>
                          <span>{website.views} views</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(website.status)}
                        {getComplianceBadge(website.compliance)}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4 mr-2" />
                        Settings
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Websites</CardTitle>
                  <Globe className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">+1 from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2,139</div>
                  <p className="text-xs text-muted-foreground">+12% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">100%</div>
                  <p className="text-xs text-muted-foreground">All websites compliant</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Website Performance</CardTitle>
                <CardDescription>Views and engagement over the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {websites.map((website) => (
                    <div key={website.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <div className="font-semibold">{website.name}</div>
                        <div className="text-sm text-slate-600">{website.domain}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{website.views} views</div>
                        <div className="text-sm text-slate-600">This month</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Compliance Overview
                </CardTitle>
                <CardDescription>All your websites are monitored for Irish planning law compliance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {websites.map((website) => (
                    <div key={website.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="font-semibold">{website.name}</div>
                          <div className="text-sm text-slate-600">Planning Ref: {website.planningRef}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {getComplianceBadge(website.compliance)}
                        <Button variant="outline" size="sm">
                          View Report
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Compliance Checklist</CardTitle>
                <CardDescription>Required elements for Irish LRD websites</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    "Planning application documents publicly accessible",
                    "Contact information for applicant clearly displayed",
                    "Planning reference number prominently shown",
                    "Site location and development details provided",
                    "Submission date and planning authority listed",
                    "Public consultation period information",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
