import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Search, AlertTriangle, TrendingUp, Users, BookOpen, Database, BarChart3, Flame, FileText, Bot } from "lucide-react"
import Link from "next/link"
import { UserNav } from "@/components/user-nav"

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  // Get recent scans
  const { data: recentScans } = await supabase
    .from("url_scans")
    .select("*")
    .order("scanned_at", { ascending: false })
    .limit(5)

  // Get user's reports
  const { data: userReports, count: reportCount } = await supabase
    .from("user_reports")
    .select("*", { count: "exact" })
    .eq("user_id", data.user.id)
    .order("created_at", { ascending: false })
    .limit(3)

  // Get recent alerts
  const { data: alerts } = await supabase
    .from("alerts")
    .select("*")
    .eq("user_id", data.user.id)
    .eq("is_read", false)
    .order("created_at", { ascending: false })
    .limit(3)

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
            <Link href="/dashboard" className="text-foreground font-medium">
              Dashboard
            </Link>
            <Link href="/scanner" className="text-muted-foreground hover:text-foreground transition-colors">
              Scanner
            </Link>
            <Link href="/reports" className="text-muted-foreground hover:text-foreground transition-colors">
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
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {profile?.display_name || data.user.email?.split("@")[0]}!
          </h1>
          <p className="text-muted-foreground">
            Your investment security dashboard. Stay protected from scams and fraudulent platforms.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="border-2 border-blue-200 bg-blue-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <Search className="h-5 w-5" />
                Quick Scan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-blue-600 mb-3">Scan a platform for scam indicators</p>
              <Button asChild className="w-full">
                <Link href="/scanner">Start Scanning</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-orange-200 bg-orange-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-orange-700">
                <AlertTriangle className="h-5 w-5" />
                Report Scam
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-orange-600 mb-3">Report a suspicious platform</p>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/reports/new">Submit Report</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 bg-green-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-green-700">
                <BookOpen className="h-5 w-5" />
                Learn More
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-green-600 mb-3">Educational resources and tips</p>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/education">Browse Resources</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* SEBI Feature Modules */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            SEBI Verification Tools
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Link href="/verify">
              <Card className="hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer">
                <CardContent className="pt-4 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg"><Database className="h-4 w-4 text-blue-700" /></div>
                    <div>
                      <p className="font-semibold text-sm">Verify Advisor</p>
                      <p className="text-xs text-muted-foreground">SEBI IA/RA Registry</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/funds">
              <Card className="hover:border-teal-300 hover:shadow-sm transition-all cursor-pointer">
                <CardContent className="pt-4 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-teal-100 p-2 rounded-lg"><BarChart3 className="h-4 w-4 text-teal-700" /></div>
                    <div>
                      <p className="font-semibold text-sm">Fund Checker</p>
                      <p className="text-xs text-muted-foreground">Live NAV from AMFI</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/ipo">
              <Card className="hover:border-orange-300 hover:shadow-sm transition-all cursor-pointer">
                <CardContent className="pt-4 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 p-2 rounded-lg"><Flame className="h-4 w-4 text-orange-700" /></div>
                    <div>
                      <p className="font-semibold text-sm">IPO Siren</p>
                      <p className="text-xs text-muted-foreground">Live subscriptions</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/grievance">
              <Card className="hover:border-emerald-300 hover:shadow-sm transition-all cursor-pointer">
                <CardContent className="pt-4 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-100 p-2 rounded-lg"><FileText className="h-4 w-4 text-emerald-700" /></div>
                    <div>
                      <p className="font-semibold text-sm">Grievance</p>
                      <p className="text-xs text-muted-foreground">SCORES 2.0 Guide</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/ai-assist" className="sm:col-span-2 lg:col-span-4">
              <Card className="hover:border-purple-300 hover:shadow-sm transition-all cursor-pointer bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
                <CardContent className="pt-4 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-100 p-2 rounded-lg"><Bot className="h-5 w-5 text-purple-700" /></div>
                    <div>
                      <p className="font-semibold">AI Scam Detection Assistant</p>
                      <p className="text-sm text-muted-foreground">Ask: "Is [name] registered with SEBI?" — Get instant factual verification</p>
                    </div>
                    <Badge variant="secondary" className="ml-auto text-xs">Try Now</Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="space-y-6">
            {/* Recent Scans */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Recent Scans
                </CardTitle>
                <CardDescription>Latest platform security checks</CardDescription>
              </CardHeader>
              <CardContent>
                {recentScans && recentScans.length > 0 ? (
                  <div className="space-y-3">
                    {recentScans.map((scan) => (
                      <div key={scan.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{scan.url}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(scan.scanned_at).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge
                          variant={
                            scan.risk_score >= 80
                              ? "destructive"
                              : scan.risk_score >= 60
                                ? "secondary"
                                : scan.risk_score >= 30
                                  ? "outline"
                                  : "default"
                          }
                        >
                          Risk: {scan.risk_score}/100
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-4">
                    No recent scans. Start scanning platforms to see results here.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* User Reports */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  My Reports ({reportCount || 0})
                </CardTitle>
                <CardDescription>Your submitted scam reports</CardDescription>
              </CardHeader>
              <CardContent>
                {userReports && userReports.length > 0 ? (
                  <div className="space-y-3">
                    {userReports.map((report) => (
                      <div key={report.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{report.platform_name}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(report.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant={report.report_type === "scam" ? "destructive" : "default"}>
                          {report.report_type}
                        </Badge>
                      </div>
                    ))}
                    <Button asChild variant="outline" className="w-full bg-transparent">
                      <Link href="/reports">View All Reports</Link>
                    </Button>
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-4">
                    No reports yet.{" "}
                    <Link href="/reports/new" className="text-blue-600 hover:underline">
                      Submit your first report
                    </Link>
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Alerts & Notifications */}
          <div className="space-y-6">
            {/* Security Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Security Alerts
                </CardTitle>
                <CardDescription>Important notifications about new threats</CardDescription>
              </CardHeader>
              <CardContent>
                {alerts && alerts.length > 0 ? (
                  <div className="space-y-3">
                    {alerts.map((alert) => (
                      <div key={alert.id} className="p-3 border-l-4 border-red-500 bg-red-50 rounded-r-lg">
                        <p className="font-medium text-sm text-red-800">{alert.title}</p>
                        <p className="text-xs text-red-600 mt-1">{alert.message}</p>
                        <p className="text-xs text-red-500 mt-2">{new Date(alert.created_at).toLocaleDateString()}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-4">No new alerts. You&apos;re all caught up!</p>
                )}
              </CardContent>
            </Card>

            {/* Account Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Account Overview</CardTitle>
                <CardDescription>Your InvestGuard activity summary</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Member since</span>
                    <span className="text-sm font-medium">{new Date(data.user.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Reports submitted</span>
                    <span className="text-sm font-medium">{reportCount || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Preferred language</span>
                    <span className="text-sm font-medium">{profile?.preferred_language || "English"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Account status</span>
                    <Badge variant="default">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
