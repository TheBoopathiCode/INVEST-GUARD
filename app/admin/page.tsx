import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, AlertTriangle, CheckCircle, TrendingUp, Database, Activity } from "lucide-react"
import Link from "next/link"
import { UserNav } from "@/components/user-nav"
import { AdminStats } from "@/components/admin-stats"

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Check if user is admin
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  if (!profile?.is_admin) {
    redirect("/dashboard")
  }

  // Get pending scam reports
  const { data: pendingReports, count: pendingCount } = await supabase
    .from("scam_reports")
    .select("*", { count: "exact" })
    .eq("status", "pending")
    .order("created_at", { ascending: false })
    .limit(5)

  // Get recent user reports
  const { data: userReports } = await supabase
    .from("user_reports")
    .select("*, profiles(display_name)")
    .order("created_at", { ascending: false })
    .limit(5)

  // Get recent admin activity
  const { data: adminActivity } = await supabase
    .from("admin_activity_log")
    .select("*, profiles(display_name)")
    .order("created_at", { ascending: false })
    .limit(5)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-foreground">InvestGuard Admin</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/admin" className="text-foreground font-medium">
              Dashboard
            </Link>
            <Link href="/admin/reports" className="text-muted-foreground hover:text-foreground transition-colors">
              Reports
            </Link>
            <Link href="/admin/users" className="text-muted-foreground hover:text-foreground transition-colors">
              Users
            </Link>
            <Link href="/admin/platforms" className="text-muted-foreground hover:text-foreground transition-colors">
              Platforms
            </Link>
            <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
              User View
            </Link>
            <UserNav user={data.user} profile={profile} />
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage scam reports, user accounts, and platform security data</p>
        </div>

        {/* Stats Overview */}
        <AdminStats />

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="border-2 border-red-200 bg-red-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-red-700">
                <AlertTriangle className="h-5 w-5" />
                Pending Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600 mb-2">{pendingCount || 0}</div>
              <Link href="/admin/reports?status=pending" className="text-sm text-red-600 hover:underline">
                Review Reports →
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-200 bg-blue-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <Users className="h-5 w-5" />
                User Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-blue-600 mb-3">Manage user accounts and permissions</div>
              <Link href="/admin/users" className="text-sm text-blue-600 hover:underline">
                Manage Users →
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 bg-green-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-green-700">
                <CheckCircle className="h-5 w-5" />
                Platforms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-green-600 mb-3">Manage legitimate and scam platforms</div>
              <Link href="/admin/platforms" className="text-sm text-green-600 hover:underline">
                Manage Platforms →
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 bg-purple-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-purple-700">
                <Database className="h-5 w-5" />
                System Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-purple-600 mb-3">Monitor system performance</div>
              <Link href="/admin/system" className="text-sm text-purple-600 hover:underline">
                View System →
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pending Reports */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Pending Scam Reports
              </CardTitle>
              <CardDescription>Reports awaiting admin review</CardDescription>
            </CardHeader>
            <CardContent>
              {pendingReports && pendingReports.length > 0 ? (
                <div className="space-y-3">
                  {pendingReports.map((report) => (
                    <div key={report.id} className="border rounded-lg p-3 hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium">{report.platform_name}</h4>
                        <Badge variant="secondary">{report.risk_level}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{report.description}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{new Date(report.created_at).toLocaleDateString()}</span>
                        <Link href={`/admin/reports/${report.id}`} className="text-blue-600 hover:underline">
                          Review →
                        </Link>
                      </div>
                    </div>
                  ))}
                  <Link
                    href="/admin/reports?status=pending"
                    className="block text-center text-sm text-blue-600 hover:underline pt-2"
                  >
                    View All Pending Reports
                  </Link>
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-4">No pending reports</p>
              )}
            </CardContent>
          </Card>

          {/* Recent User Reports */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recent User Reports
              </CardTitle>
              <CardDescription>Latest reports from community members</CardDescription>
            </CardHeader>
            <CardContent>
              {userReports && userReports.length > 0 ? (
                <div className="space-y-3">
                  {userReports.map((report) => (
                    <div key={report.id} className="border rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium">{report.platform_name}</h4>
                        <Badge
                          variant={
                            report.report_type === "scam"
                              ? "destructive"
                              : report.report_type === "legitimate"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {report.report_type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{report.description}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>By: {(report as any).profiles?.display_name || "Anonymous"}</span>
                        <span>{new Date(report.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                  <Link
                    href="/admin/user-reports"
                    className="block text-center text-sm text-blue-600 hover:underline pt-2"
                  >
                    View All User Reports
                  </Link>
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-4">No recent user reports</p>
              )}
            </CardContent>
          </Card>

          {/* Recent Admin Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Admin Activity
              </CardTitle>
              <CardDescription>Latest administrative actions</CardDescription>
            </CardHeader>
            <CardContent>
              {adminActivity && adminActivity.length > 0 ? (
                <div className="space-y-3">
                  {adminActivity.map((activity) => (
                    <div key={activity.id} className="border-l-4 border-blue-500 pl-3 py-2">
                      <p className="font-medium text-sm">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">
                        By: {(activity as any).profiles?.display_name || "Unknown"} •{" "}
                        {new Date(activity.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-4">No recent activity</p>
              )}
            </CardContent>
          </Card>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                System Status
              </CardTitle>
              <CardDescription>Platform health and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Database Status</span>
                  <Badge variant="default">Healthy</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">API Response Time</span>
                  <span className="text-sm font-medium">~150ms</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Active Users (24h)</span>
                  <span className="text-sm font-medium">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Scans Today</span>
                  <span className="text-sm font-medium">3,456</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
