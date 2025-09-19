import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/server"
import { Users, AlertTriangle, CheckCircle, Database, Shield } from "lucide-react"

export async function AdminStats() {
  const supabase = await createClient()

  // Get various statistics
  const [
    { count: totalUsers },
    { count: totalScamReports },
    { count: pendingReports },
    { count: verifiedReports },
    { count: totalUserReports },
    { count: totalScans },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("scam_reports").select("*", { count: "exact", head: true }),
    supabase.from("scam_reports").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("scam_reports").select("*", { count: "exact", head: true }).eq("status", "verified"),
    supabase.from("user_reports").select("*", { count: "exact", head: true }),
    supabase.from("url_scans").select("*", { count: "exact", head: true }),
  ])

  const stats = [
    {
      title: "Total Users",
      value: totalUsers || 0,
      description: "Registered platform users",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Scam Reports",
      value: totalScamReports || 0,
      description: "Total scam reports submitted",
      icon: AlertTriangle,
      color: "text-red-600",
    },
    {
      title: "Pending Reviews",
      value: pendingReports || 0,
      description: "Reports awaiting admin review",
      icon: Shield,
      color: "text-yellow-600",
    },
    {
      title: "Verified Scams",
      value: verifiedReports || 0,
      description: "Confirmed fraudulent platforms",
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      title: "User Reports",
      value: totalUserReports || 0,
      description: "Community-submitted reports",
      icon: Users,
      color: "text-purple-600",
    },
    {
      title: "Platform Scans",
      value: totalScans || 0,
      description: "Total security scans performed",
      icon: Database,
      color: "text-indigo-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
