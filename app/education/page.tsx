import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, BookOpen, Shield, Users, Video, FileText, ExternalLink } from "lucide-react"
import Link from "next/link"

const educationalContent = {
  guides: [
    {
      id: 1,
      title: "How to Spot Fake Trading Apps",
      description: "Learn the warning signs of fraudulent investment platforms",
      category: "Trading",
      readTime: "5 min",
      difficulty: "Beginner",
      content: "Complete guide on identifying fake trading applications...",
    },
    {
      id: 2,
      title: "SEBI Registration Verification",
      description: "Step-by-step guide to verify if a broker is SEBI registered",
      category: "Verification",
      readTime: "3 min",
      difficulty: "Beginner",
      content: "How to check SEBI registration status...",
    },
    {
      id: 3,
      title: "Cryptocurrency Scam Prevention",
      description: "Protect yourself from crypto investment frauds",
      category: "Cryptocurrency",
      readTime: "7 min",
      difficulty: "Intermediate",
      content: "Understanding crypto scam patterns...",
    },
  ],
  redFlags: [
    "Guaranteed high returns with no risk",
    "Pressure to invest immediately",
    "Unregistered investment advisors",
    "Apps not available on official app stores",
    "Requests for personal banking details upfront",
    "No physical address or contact information",
    "Testimonials that seem fake or generic",
    "Promises of exclusive investment opportunities",
  ],
  tips: [
    "Always verify SEBI registration before investing",
    "Never share your banking passwords or OTPs",
    "Research the company's background thoroughly",
    "Start with small amounts when trying new platforms",
    "Be wary of unsolicited investment advice",
    "Check for proper SSL certificates on websites",
    "Read terms and conditions carefully",
    "Keep records of all transactions",
  ],
}

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Investment Safety Education</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn how to protect yourself from investment scams and make informed financial decisions
          </p>
        </div>

        <Tabs defaultValue="guides" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="guides" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Guides
            </TabsTrigger>
            <TabsTrigger value="red-flags" className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Red Flags
            </TabsTrigger>
            <TabsTrigger value="tips" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Safety Tips
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              Videos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="guides" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {educationalContent.guides.map((guide) => (
                <Card key={guide.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{guide.category}</Badge>
                      <span className="text-sm text-gray-500">{guide.readTime}</span>
                    </div>
                    <CardTitle className="text-lg">{guide.title}</CardTitle>
                    <CardDescription>{guide.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{guide.difficulty}</Badge>
                      <Link href={`/education/guides/${guide.id}`}>
                        <Button variant="outline" size="sm">
                          Read Guide
                          <ExternalLink className="h-4 w-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="red-flags" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-600">
                  <AlertTriangle className="h-5 w-5" />
                  Investment Scam Warning Signs
                </CardTitle>
                <CardDescription>
                  Be alert for these common red flags that indicate potential investment fraud
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {educationalContent.redFlags.map((flag, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                      <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-800">{flag}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tips" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-600">
                  <Shield className="h-5 w-5" />
                  Investment Safety Tips
                </CardTitle>
                <CardDescription>Follow these best practices to protect yourself from investment fraud</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {educationalContent.tips.map((tip, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border border-green-200"
                    >
                      <Shield className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-800">{tip}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="videos" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">How to Verify SEBI Registration</CardTitle>
                  <CardDescription>Step-by-step video guide</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                    <Video className="h-12 w-12 text-gray-400" />
                  </div>
                  <Button className="w-full">Watch Video</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Spotting Fake Trading Apps</CardTitle>
                  <CardDescription>Real examples and analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                    <Video className="h-12 w-12 text-gray-400" />
                  </div>
                  <Button className="w-full">Watch Video</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Cryptocurrency Safety</CardTitle>
                  <CardDescription>Protecting your crypto investments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                    <Video className="h-12 w-12 text-gray-400" />
                  </div>
                  <Button className="w-full">Watch Video</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Quick Access Section */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <FileText className="h-5 w-5" />
                SEBI Verification
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Quickly verify if a broker or advisor is registered with SEBI
              </p>
              <Button variant="outline" className="w-full bg-transparent">
                Check SEBI Registration
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-700">
                <Users className="h-5 w-5" />
                Community Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">See what other users are saying about investment platforms</p>
              <Link href="/reports">
                <Button variant="outline" className="w-full bg-transparent">
                  View Reports
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-orange-50 border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-700">
                <AlertTriangle className="h-5 w-5" />
                Report Scam
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">Help protect others by reporting suspicious platforms</p>
              <Link href="/reports/new">
                <Button variant="outline" className="w-full bg-transparent">
                  Submit Report
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
