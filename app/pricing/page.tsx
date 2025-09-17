import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, RefreshCw, Globe } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Professional LRD websites that comply with Irish planning law requirements. Pay per website with no hidden
            fees.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="relative border-green-500 shadow-xl">
            <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-600 text-white">
              Most Popular
            </Badge>
            <CardHeader className="text-center pb-8">
              <div className="mx-auto mb-4 p-3 bg-green-100 rounded-full w-fit">
                <Globe className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-slate-900">New LRD Website</CardTitle>
              <CardDescription className="text-slate-600">
                Complete website generation from your planning documents
              </CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold text-slate-900">€450</span>
                <span className="text-slate-600 ml-2">per website</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">AI-powered PDF processing</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Organized document folders (Drawings & Documents)</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Irish planning law compliance</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Professional responsive design</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Custom domain setup</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">1-year hosting included</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Email support</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-green-600 hover:bg-green-700" asChild>
                <Link href="/dashboard">Create New Website</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="relative border-slate-200">
            <CardHeader className="text-center pb-8">
              <div className="mx-auto mb-4 p-3 bg-slate-100 rounded-full w-fit">
                <RefreshCw className="h-6 w-6 text-slate-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-slate-900">Edit & Resubmit</CardTitle>
              <CardDescription className="text-slate-600">
                Update existing website with new documents or changes
              </CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold text-slate-900">€200</span>
                <span className="text-slate-600 ml-2">per revision</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Add new planning documents</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Update existing drawings</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Regenerate website content</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Maintain compliance standards</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Keep existing domain & hosting</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Priority processing</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">Email support</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-slate-900 hover:bg-slate-800" asChild>
                <Link href="/manage">Edit Existing Website</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-4">
            All websites include Irish planning law compliance and professional templates
          </p>
          <div className="flex justify-center space-x-8 text-sm text-slate-500">
            <span>✓ No setup fees</span>
            <span>✓ Secure payment processing</span>
            <span>✓ Money-back guarantee</span>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-lg p-8 shadow-sm border border-green-200">
          <h3 className="text-xl font-semibold text-slate-900 mb-4">Perfect for Planning Applications</h3>
          <p className="text-slate-600 mb-4">
            Our AI-powered system automatically organizes your planning documents into the required folder structure:
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-slate-900 mb-2">📐 Drawings Folders:</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Architects</li>
                <li>• Engineers</li>
                <li>• Landscape</li>
                <li>• Other</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-slate-900 mb-2">📄 Documents Folders:</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Architecture</li>
                <li>• Environment and Ecology</li>
                <li>• Engineering</li>
                <li>• Landscape</li>
                <li>• Planning</li>
                <li>• Part V Proposal</li>
                <li>• Other</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
