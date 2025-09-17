"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Building2,
  MapPin,
  FileText,
  Phone,
  Mail,
  Download,
  Calendar,
  Users,
  Car,
  TreePine,
  Zap,
  Shield,
  Heart,
  Leaf,
} from "lucide-react"

export default function LRDPreviewPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-slate-800 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">Clongriffin Phase 2 LRD</h1>
                <p className="text-slate-200">Large Residential Development</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-200">Planning Reference</p>
              <p className="font-semibold">F23A/0456</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with Tabs */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="home" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="home">Home</TabsTrigger>
            <TabsTrigger value="documents">Planning Documents</TabsTrigger>
            <TabsTrigger value="drawings">Drawings</TabsTrigger>
            <TabsTrigger value="community">Community Benefits</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          {/* Home Tab */}
          <TabsContent value="home" className="space-y-12">
            {/* Hero Section */}
            <section className="py-8 bg-slate-50 rounded-lg">
              <div className="px-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <Badge className="mb-4 bg-green-100 text-green-800">Planning Application Submitted</Badge>
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">
                      Modern Residential Development in Clongriffin
                    </h2>
                    <p className="text-slate-600 mb-6">
                      A large-scale residential development comprising 245 residential units including apartments,
                      duplexes, and houses with associated amenities and infrastructure in Dublin 13. This development
                      prioritizes sustainable living with energy-efficient homes, extensive green spaces, and community
                      facilities.
                    </p>
                    <div className="flex items-center gap-4 text-sm text-slate-600 mb-6">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        Clongriffin, Dublin 13
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Application: Aug 2023
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-green-600" />
                        <span>A3 BER Rating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TreePine className="w-4 h-4 text-green-600" />
                        <span>30% Green Space</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-green-600" />
                        <span>Solar Ready</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-green-600" />
                        <span>Community Hub</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <img
                      src="/modern-residential-development-aerial-view-with-gr.jpg"
                      alt="Development visualization"
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Key Information */}
            <section>
              <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Development Overview</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="text-center">
                    <Users className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                    <CardTitle className="text-2xl">245</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-600">Total Residential Units</p>
                    <p className="text-xs text-slate-500 mt-1">Mixed housing types</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="text-center">
                    <Building2 className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                    <CardTitle className="text-2xl">12.4</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-600">Hectares Site Area</p>
                    <p className="text-xs text-slate-500 mt-1">Prime location</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="text-center">
                    <Car className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                    <CardTitle className="text-2xl">335</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-600">Total Parking Spaces</p>
                    <p className="text-xs text-slate-500 mt-1">Including EV charging</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="text-center">
                    <Shield className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                    <CardTitle className="text-2xl">A3</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-600">Minimum BER Rating</p>
                    <p className="text-xs text-slate-500 mt-1">Energy efficient</p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          {/* Planning Documents Tab */}
          <TabsContent value="documents" className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Planning Application Documents</h3>
              <p className="text-slate-600 mb-8">
                All planning documents submitted as part of the Large Residential Development application to Dublin City
                Council.
              </p>

              <div className="grid gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-slate-800 mb-4">Core Application Documents</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      {
                        name: "Planning Application Form",
                        size: "2.4 MB",
                        type: "PDF",
                        category: "Application",
                        desc: "Official planning application form with all required details",
                      },
                      {
                        name: "Planning Statement",
                        size: "1.8 MB",
                        type: "PDF",
                        category: "Planning",
                        desc: "Comprehensive planning justification and policy compliance",
                      },
                      {
                        name: "Design Statement",
                        size: "3.2 MB",
                        type: "PDF",
                        category: "Planning",
                        desc: "Detailed design rationale and architectural approach",
                      },
                      {
                        name: "Housing Quality Assessment",
                        size: "1.5 MB",
                        type: "PDF",
                        category: "Planning",
                        desc: "Assessment of housing standards and quality metrics",
                      },
                    ].map((doc, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <FileText className="w-5 h-5 text-slate-600 mt-1" />
                              <div>
                                <p className="font-medium text-slate-900">{doc.name}</p>
                                <p className="text-sm text-slate-600 mb-1">{doc.desc}</p>
                                <p className="text-xs text-slate-500">
                                  {doc.category} • {doc.type} • {doc.size}
                                </p>
                              </div>
                            </div>
                            <Button size="sm" variant="outline">
                              <Download className="w-4 h-4 mr-1" />
                              Download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-slate-800 mb-4">Environmental & Technical Reports</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      {
                        name: "Environmental Impact Assessment",
                        size: "8.7 MB",
                        type: "PDF",
                        category: "Environment",
                        desc: "Comprehensive environmental impact analysis",
                      },
                      {
                        name: "Traffic Impact Assessment",
                        size: "3.2 MB",
                        type: "PDF",
                        category: "Engineering",
                        desc: "Traffic generation and impact on local road network",
                      },
                      {
                        name: "Flood Risk Assessment",
                        size: "2.1 MB",
                        type: "PDF",
                        category: "Engineering",
                        desc: "Surface water and flood risk evaluation",
                      },
                      {
                        name: "Ecological Impact Assessment",
                        size: "4.3 MB",
                        type: "PDF",
                        category: "Environment",
                        desc: "Flora, fauna and biodiversity assessment",
                      },
                      {
                        name: "Noise Impact Assessment",
                        size: "1.9 MB",
                        type: "PDF",
                        category: "Environment",
                        desc: "Construction and operational noise analysis",
                      },
                      {
                        name: "Waste Management Plan",
                        size: "1.2 MB",
                        type: "PDF",
                        category: "Environment",
                        desc: "Construction and operational waste strategy",
                      },
                    ].map((doc, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <FileText className="w-5 h-5 text-slate-600 mt-1" />
                              <div>
                                <p className="font-medium text-slate-900">{doc.name}</p>
                                <p className="text-sm text-slate-600 mb-1">{doc.desc}</p>
                                <p className="text-xs text-slate-500">
                                  {doc.category} • {doc.type} • {doc.size}
                                </p>
                              </div>
                            </div>
                            <Button size="sm" variant="outline">
                              <Download className="w-4 h-4 mr-1" />
                              Download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Drawings Tab */}
          <TabsContent value="drawings" className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Technical Drawings</h3>
              <p className="text-slate-600 mb-8">
                Comprehensive architectural, engineering, and landscape drawings for the development.
              </p>

              <div className="grid gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-slate-800 mb-4">Architectural Drawings</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      {
                        name: "Site Location Plan",
                        size: "0.9 MB",
                        scale: "1:2500",
                        desc: "Overall site location and context",
                      },
                      {
                        name: "Site Layout Plan",
                        size: "2.1 MB",
                        scale: "1:500",
                        desc: "Detailed site layout with all buildings",
                      },
                      {
                        name: "Ground Floor Plans",
                        size: "4.2 MB",
                        scale: "1:100",
                        desc: "All ground floor layouts and arrangements",
                      },
                      {
                        name: "Upper Floor Plans",
                        size: "3.8 MB",
                        scale: "1:100",
                        desc: "First and second floor plans",
                      },
                      {
                        name: "Building Elevations",
                        size: "5.1 MB",
                        scale: "1:100",
                        desc: "All building elevations and facades",
                      },
                      {
                        name: "Building Sections",
                        size: "3.4 MB",
                        scale: "1:100",
                        desc: "Cross-sections through buildings",
                      },
                    ].map((doc, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <FileText className="w-5 h-5 text-slate-600 mt-1" />
                              <div>
                                <p className="font-medium text-slate-900">{doc.name}</p>
                                <p className="text-sm text-slate-600 mb-1">{doc.desc}</p>
                                <p className="text-xs text-slate-500">
                                  Scale {doc.scale} • PDF • {doc.size}
                                </p>
                              </div>
                            </div>
                            <Button size="sm" variant="outline">
                              <Download className="w-4 h-4 mr-1" />
                              Download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-slate-800 mb-4">Engineering Drawings</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      {
                        name: "Site Services Layout",
                        size: "2.8 MB",
                        scale: "1:500",
                        desc: "Water, sewer, and utility connections",
                      },
                      {
                        name: "Road & Pavement Details",
                        size: "3.1 MB",
                        scale: "1:200",
                        desc: "Internal road construction details",
                      },
                      {
                        name: "Drainage Layout",
                        size: "2.4 MB",
                        scale: "1:500",
                        desc: "Surface water and foul drainage systems",
                      },
                      {
                        name: "Structural Details",
                        size: "4.7 MB",
                        scale: "Various",
                        desc: "Foundation and structural elements",
                      },
                    ].map((doc, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <FileText className="w-5 h-5 text-slate-600 mt-1" />
                              <div>
                                <p className="font-medium text-slate-900">{doc.name}</p>
                                <p className="text-sm text-slate-600 mb-1">{doc.desc}</p>
                                <p className="text-xs text-slate-500">
                                  Scale {doc.scale} • PDF • {doc.size}
                                </p>
                              </div>
                            </div>
                            <Button size="sm" variant="outline">
                              <Download className="w-4 h-4 mr-1" />
                              Download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-slate-800 mb-4">Landscape Drawings</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      {
                        name: "Landscape Masterplan",
                        size: "3.6 MB",
                        scale: "1:500",
                        desc: "Overall landscape design and layout",
                      },
                      {
                        name: "Planting Plans",
                        size: "2.9 MB",
                        scale: "1:200",
                        desc: "Detailed planting schedules and locations",
                      },
                      {
                        name: "Public Open Space Details",
                        size: "2.2 MB",
                        scale: "1:100",
                        desc: "Playground and amenity area designs",
                      },
                      {
                        name: "Boundary Treatment Details",
                        size: "1.8 MB",
                        scale: "1:50",
                        desc: "Fencing, walls, and boundary features",
                      },
                    ].map((doc, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <FileText className="w-5 h-5 text-slate-600 mt-1" />
                              <div>
                                <p className="font-medium text-slate-900">{doc.name}</p>
                                <p className="text-sm text-slate-600 mb-1">{doc.desc}</p>
                                <p className="text-xs text-slate-500">
                                  Scale {doc.scale} • PDF • {doc.size}
                                </p>
                              </div>
                            </div>
                            <Button size="sm" variant="outline">
                              <Download className="w-4 h-4 mr-1" />
                              Download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Community Benefits Tab */}
          <TabsContent value="community" className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Community Benefits & Amenities</h3>
              <p className="text-slate-600 mb-8">
                This development provides significant benefits to the local community through amenities, infrastructure
                improvements, and sustainable design.
              </p>

              <div className="grid gap-8">
                {/* Green Spaces & Recreation */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <TreePine className="w-8 h-8 text-green-600" />
                      <div>
                        <CardTitle className="text-xl">Green Spaces & Recreation</CardTitle>
                        <p className="text-slate-600">Over 30% of site dedicated to green infrastructure</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Public Open Spaces</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li>• Central park with walking trails (2.1 hectares)</li>
                          <li>• Children's playground with modern equipment</li>
                          <li>• Multi-use games area (MUGA)</li>
                          <li>• Outdoor fitness equipment</li>
                          <li>• Community garden spaces</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Biodiversity Features</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li>• Native tree planting (200+ new trees)</li>
                          <li>• Wildflower meadows and pollinator gardens</li>
                          <li>• Sustainable drainage systems (SuDS)</li>
                          <li>• Bird and bat boxes throughout site</li>
                          <li>• Green corridors connecting habitats</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Community Facilities */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Users className="w-8 h-8 text-blue-600" />
                      <div>
                        <CardTitle className="text-xl">Community Hub & Facilities</CardTitle>
                        <p className="text-slate-600">Dedicated spaces for community activities and services</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Community Center (450m²)</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li>• Multi-purpose hall for events</li>
                          <li>• Meeting rooms for local groups</li>
                          <li>• Café and social spaces</li>
                          <li>• IT suite with high-speed internet</li>
                          <li>• Childcare facilities</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Additional Amenities</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li>• Fitness center and wellness facilities</li>
                          <li>• Co-working spaces for residents</li>
                          <li>• Parcel collection point</li>
                          <li>• Bike storage and repair station</li>
                          <li>• Electric vehicle charging hub</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Sustainable Living */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Leaf className="w-8 h-8 text-green-600" />
                      <div>
                        <CardTitle className="text-xl">Sustainable Living Features</CardTitle>
                        <p className="text-slate-600">Energy-efficient homes and sustainable infrastructure</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Energy Efficiency</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li>• A3 BER rating minimum</li>
                          <li>• Solar panel ready roofs</li>
                          <li>• Heat pump systems</li>
                          <li>• Triple glazed windows</li>
                          <li>• LED lighting throughout</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Water Management</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li>• Rainwater harvesting</li>
                          <li>• Permeable paving</li>
                          <li>• Bioretention areas</li>
                          <li>• Water-efficient fixtures</li>
                          <li>• Smart irrigation systems</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Transport & Mobility</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li>• EV charging points (50+ spaces)</li>
                          <li>• Cycle lanes and paths</li>
                          <li>• Car sharing spaces</li>
                          <li>• Bus stop improvements</li>
                          <li>• Pedestrian priority design</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Local Infrastructure */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Building2 className="w-8 h-8 text-slate-600" />
                      <div>
                        <CardTitle className="text-xl">Infrastructure Improvements</CardTitle>
                        <p className="text-slate-600">Enhancements to local infrastructure and services</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Transportation</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li>• New pedestrian crossings</li>
                          <li>• Improved bus stop facilities</li>
                          <li>• Traffic calming measures</li>
                          <li>• Cycle lane connections</li>
                          <li>• Enhanced street lighting</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Utilities & Services</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li>• Upgraded water mains</li>
                          <li>• Enhanced broadband infrastructure</li>
                          <li>• New electrical substations</li>
                          <li>• Improved waste collection</li>
                          <li>• Emergency services access</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact" className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Contact Information</h3>
              <p className="text-slate-600 mb-8">
                For inquiries about this development, planning application, or to request additional information.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Developer Contact */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Building2 className="w-6 h-6 text-slate-600" />
                      <CardTitle>Developer</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Cairn Homes Properties Ltd</h4>
                      <div className="space-y-2 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>2-4 Ely Place, Dublin 2, D02 TN84</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          <span>+353 1 696 4600</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          <span>info@cairnhomes.ie</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-slate-800 mb-1">Project Manager</h5>
                      <p className="text-sm text-slate-600">Sarah O'Connor</p>
                      <p className="text-sm text-slate-600">sarah.oconnor@cairnhomes.ie</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Planning Authority */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <FileText className="w-6 h-6 text-slate-600" />
                      <CardTitle>Planning Authority</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Dublin City Council</h4>
                      <div className="space-y-2 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>Civic Offices, Wood Quay, Dublin 8</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          <span>+353 1 222 2222</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          <span>planning@dublincity.ie</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-slate-800 mb-1">Planning Reference</h5>
                      <p className="text-sm text-slate-600 font-mono">F23A/0456</p>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      View on Planning Portal
                    </Button>
                  </CardContent>
                </Card>

                {/* Professional Team */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Users className="w-6 h-6 text-slate-600" />
                      <CardTitle>Professional Team</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <h5 className="font-medium text-slate-800">Architect</h5>
                        <p className="text-sm text-slate-600">O'Mahony Pike Architects</p>
                        <p className="text-sm text-slate-600">info@omp.ie</p>
                      </div>
                      <div>
                        <h5 className="font-medium text-slate-800">Planning Consultant</h5>
                        <p className="text-sm text-slate-600">John Spain Associates</p>
                        <p className="text-sm text-slate-600">info@johnspainassociates.com</p>
                      </div>
                      <div>
                        <h5 className="font-medium text-slate-800">Civil Engineer</h5>
                        <p className="text-sm text-slate-600">DBFL Consulting Engineers</p>
                        <p className="text-sm text-slate-600">info@dbfl.ie</p>
                      </div>
                      <div>
                        <h5 className="font-medium text-slate-800">Landscape Architect</h5>
                        <p className="text-sm text-slate-600">Mitchell + Associates</p>
                        <p className="text-sm text-slate-600">info@mitchell-associates.ie</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Public Consultation */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Heart className="w-6 h-6 text-slate-600" />
                      <CardTitle>Public Consultation</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Community Engagement</h4>
                      <p className="text-sm text-slate-600 mb-3">
                        We welcome feedback from the local community. Public consultation sessions were held in July
                        2023.
                      </p>
                      <div className="space-y-2 text-sm text-slate-600">
                        <div>
                          <span className="font-medium">Next Information Session:</span>
                          <p>TBA - Check planning portal for updates</p>
                        </div>
                        <div>
                          <span className="font-medium">Submission Deadline:</span>
                          <p>Check Dublin City Council website</p>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      Submit Feedback
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <Building2 className="w-6 h-6" />
              <span className="font-semibold">Clongriffin Phase 2 LRD</span>
            </div>
            <div className="text-sm text-slate-400">
              © 2024 Cairn Homes Properties Ltd. All rights reserved. | Planning Ref: F23A/0456
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
