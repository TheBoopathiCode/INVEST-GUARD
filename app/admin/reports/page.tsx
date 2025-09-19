import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, AlertTriangle, CheckCircle, Clock, Eye } from "lucide-react"
import Link from "next/link"
import { UserNav } from "@/components/user-nav"
import { AdminReportActions } from "@/components/admin-report-actions"

export default async function AdminReportsPage({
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

  // Check if user is admin
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  if (!profile?.is_admin) {
    redirect("/dashboard")
  }

  // Get filter parameters
  const status = (params.status as string) || "all"
  const riskLevel = (params.risk as string) || "all"

  // Build query for scam reports
  let reportsQuery = supabase.from("scam_reports").select("*").order("created_at", { ascending: false })

  if (status !== "all") {
    reportsQuery = reportsQuery.eq("status", status)
  }

  if (riskLevel !== "all") {
    reportsQuery = reportsQuery.eq("risk_level", riskLevel)
  }

  const { data: reports, count: reportsCount } = await reportsQuery

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "false_positive":
        return <AlertTriangle className="h-4 w-4 text-blue-600" />
      case "resolved":
        return <CheckCircle className="h-4 w-4 text-gray-600" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "default"
      case "pending":
        return "secondary"
      case "false_positive":
        return "outline"
      case "resolved":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case "critical":
        return "destructive"
      case "high":
        return "secondary"
      case "medium":
        return "outline"
      case "low":
        return "default"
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
            <span className="text-2xl font-bold text-foreground">InvestGuard Admin</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/admin" className="text-muted-foreground hover:text-foreground transition-colors">
              Dashboard
            </Link>
            <Link href="/admin/reports" className="text-foreground font-medium">
              Reports
            </Link>
            <Link href="/admin/users" className="text-muted-foreground hover:text-foreground transition-colors">
              Users
            </Link>
            <Link href="/admin/platforms" className="text-muted-foreground hover:text-foreground transition-colors">
              Platforms
            </Link>
            <UserNav user={data.user} profile={profile} />
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Scam Reports Management</h1>
          <p className="text-muted-foreground">Review and manage community-submitted scam reports</p>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-4">
              <div className="flex gap-2">
                <Button asChild variant={status === "all" ? "default" : "outline"} size="sm">
                  <Link href="/admin/reports?status=all">All Status</Link>
                </Button>
                <Button asChild variant={status === "pending" ? "default" : "outline"} size="sm">
                  <Link href="/admin/reports?status=pending">Pending</Link>
                </Button>
                <Button asChild variant={status === "verified" ? "default" : "outline"} size="sm">
                  <Link href="/admin/reports?status=verified">Verified</Link>
                </Button>
                <Button asChild variant={status === "false_positive" ? "default" : "outline"} size="sm">
                  <Link href="/admin/reports?status=false_positive">False Positive</Link>
                </Button>
              </div>
              <div className="flex gap-2">
                <Button asChild variant={riskLevel === "critical" ? "destructive" : "outline"} size="sm">
                  <Link href={`/admin/reports?status=${status}&risk=critical`}>Critical</Link>
                </Button>
                <Button asChild variant={riskLevel === "high" ? "secondary" : "outline"} size="sm">
                  <Link href={`/admin/reports?status=${status}&risk=high`}>High Risk</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Scam Reports ({reportsCount || 0})</span>
              <div className="flex gap-2">
                <Badge variant="outline">{status === "all" ? "All Status" : status}</Badge>
                {riskLevel !== "all" && <Badge variant="outline">{riskLevel} risk</Badge>}
              </div>
            </CardTitle>
            <CardDescription>Community-submitted reports requiring admin review</CardDescription>
          </CardHeader>
          <CardContent>
            {reports && reports.length > 0 ? (
              <div className="space-y-4">
                {reports.map((report) => (
                  <div key={report.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(report.status)}
                        <div>
                          <h3 className="font-semibold">{report.platform_name}</h3>
                          {report.platform_url && (
                            <p className="text-sm text-muted-foreground">{report.platform_url}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant={getRiskColor(report.risk_level) as any}>{report.risk_level}</Badge>
                        <Badge variant={getStatusColor(report.status) as any}>{report.status}</Badge>
                      </div>
                    </div>

                    <p className="text-sm mb-3 line-clamp-2">{report.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="text-xs text-muted-foreground">
                        <span>Submitted: {new Date(report.created_at).toLocaleDateString()}</span>
                        {report.updated_at !== report.created_at && (
                          <span className="ml-4">Updated: {new Date(report.updated_at).toLocaleDateString()}</span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/admin/reports/${report.id}`}>
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Link>
                        </Button>
                        <AdminReportActions report={report} />
                      </div>
                    </div>

                    {report.metadata && Object.keys(report.metadata).length > 0 && (
                      <div className="mt-3 pt-3 border-t">
                        <div className="flex flex-wrap gap-2">
                          {report.metadata.reported_loss && (
                            <Badge variant="outline" className="text-xs">
                              Loss: {report.metadata.reported_loss}
                            </Badge>
                          )}
                          {report.metadata.victims_count && (
                            <Badge variant="outline" className="text-xs">
                              Victims: {report.metadata.victims_count}
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No reports found</h3>
                <p className="text-muted-foreground">
                  {status !== "all" || riskLevel !== "all"
                    ? "Try adjusting your filters"
                    : "No scam reports have been submitted yet"}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
