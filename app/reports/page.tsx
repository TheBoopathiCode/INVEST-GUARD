import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Plus, Search, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"
import { UserNav } from "@/components/user-nav"
import { ReportsFilter } from "@/components/reports-filter"

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const supabase = await createClient()
  const params = await searchParams

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  // Get filter parameters
  const reportType = (params.type as string) || "all"
  const search = (params.search as string) || ""

  // Build query for user reports
  let userReportsQuery = supabase
    .from("user_reports")
    .select("*")
    .eq("user_id", data.user.id)
    .order("created_at", { ascending: false })

  if (reportType !== "all") {
    userReportsQuery = userReportsQuery.eq("report_type", reportType)
  }

  if (search) {
    userReportsQuery = userReportsQuery.or(`platform_name.ilike.%${search}%,platform_url.ilike.%${search}%`)
  }

  const { data: userReports, count: userReportsCount } = await userReportsQuery

  // Get community reports for reference
  const { data: communityReports } = await supabase
    .from("scam_reports")
    .select("*")
    .eq("status", "verified")
    .order("created_at", { ascending: false })
    .limit(5)

  const getStatusIcon = (type: string) => {
    switch (type) {
      case "scam":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "legitimate":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "suspicious":
        return <Clock className="h-4 w-4 text-yellow-600" />
      default:
        return <Shield className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (type: string) => {
    switch (type) {
      case "scam":
        return "destructive"
      case "legitimate":
        return "default"
      case "suspicious":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-foreground">InvestGuard</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
              Dashboard
            </Link>
            <Link href="/scanner" className="text-muted-foreground hover:text-foreground transition-colors">
              Scanner
            </Link>
            <Link href="/reports" className="text-foreground font-medium">
              My Reports
            </Link>
            <Link href="/education" className="text-muted-foreground hover:text-foreground transition-colors">
              Learn
            </Link>
            <UserNav user={data.user} profile={profile} />
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Reports</h1>
            <p className="text-muted-foreground">Manage your submitted reports and track their status</p>
          </div>
          <Button asChild>
            <Link href="/reports/new">
              <Plus className="h-4 w-4 mr-2" />
              New Report
            </Link>
          </Button>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <ReportsFilter />
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* User Reports */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Your Reports ({userReportsCount || 0})</span>
                  <Badge variant="outline">{reportType === "all" ? "All Types" : reportType}</Badge>
                </CardTitle>
                <CardDescription>Reports you&apos;ve submitted to help protect the community</CardDescription>
              </CardHeader>
              <CardContent>
                {userReports && userReports.length > 0 ? (
                  <div className="space-y-4">
                    {userReports.map((report) => (
                      <div key={report.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(report.report_type)}
                            <h3 className="font-semibold">{report.platform_name}</h3>
                          </div>
                          <Badge variant={getStatusColor(report.report_type) as any}>{report.report_type}</Badge>
                        </div>

                        {report.platform_url && (
                          <p className="text-sm text-muted-foreground mb-2">URL: {report.platform_url}</p>
                        )}

                        <p className="text-sm mb-3 line-clamp-2">{report.description}</p>

                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Submitted: {new Date(report.created_at).toLocaleDateString()}</span>
                          {report.rating && <span>Rating: {report.rating}/5 stars</span>}
                        </div>

                        {report.evidence_urls && report.evidence_urls.length > 0 && (
                          <div className="mt-2">
                            <Badge variant="outline" className="text-xs">
                              {report.evidence_urls.length} evidence file(s)
                            </Badge>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No reports found</h3>
                    <p className="text-muted-foreground mb-4">
                      {search || reportType !== "all"
                        ? "Try adjusting your filters or search terms"
                        : "You haven't submitted any reports yet"}
                    </p>
                    <Button asChild>
                      <Link href="/reports/new">Submit Your First Report</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Report Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Reports</span>
                    <span className="font-semibold">{userReportsCount || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Scam Reports</span>
                    <span className="font-semibold text-red-600">
                      {userReports?.filter((r) => r.report_type === "scam").length || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Legitimate Reports</span>
                    <span className="font-semibold text-green-600">
                      {userReports?.filter((r) => r.report_type === "legitimate").length || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Suspicious Reports</span>
                    <span className="font-semibold text-yellow-600">
                      {userReports?.filter((r) => r.report_type === "suspicious").length || 0}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Community Reports */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Community Reports</CardTitle>
                <CardDescription>Latest verified scam reports from other users</CardDescription>
              </CardHeader>
              <CardContent>
                {communityReports && communityReports.length > 0 ? (
                  <div className="space-y-3">
                    {communityReports.map((report) => (
                      <div key={report.id} className="border-l-4 border-red-500 pl-3 py-2">
                        <p className="font-medium text-sm">{report.platform_name}</p>
                        <p className="text-xs text-muted-foreground line-clamp-2">{report.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="destructive" className="text-xs">
                            {report.risk_level}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(report.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No recent community reports</p>
                )}
              </CardContent>
            </Card>

            {/* Help Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/help/reporting">
                      <Shield className="h-4 w-4 mr-2" />
                      Reporting Guidelines
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/help/evidence">
                      <Search className="h-4 w-4 mr-2" />
                      Evidence Collection
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/contact">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Contact Support
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
