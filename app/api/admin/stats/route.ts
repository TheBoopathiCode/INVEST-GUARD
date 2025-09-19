import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Check if user is admin
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: profile } = await supabase.from("profiles").select("is_admin").eq("id", user.id).single()

    if (!profile?.is_admin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    // Get comprehensive statistics
    const [
      { count: totalUsers },
      { count: totalScamReports },
      { count: pendingReports },
      { count: verifiedReports },
      { count: totalUserReports },
      { count: totalScans },
      { count: recentScans },
      { data: topScamPlatforms },
    ] = await Promise.all([
      supabase.from("profiles").select("*", { count: "exact", head: true }),
      supabase.from("scam_reports").select("*", { count: "exact", head: true }),
      supabase.from("scam_reports").select("*", { count: "exact", head: true }).eq("status", "pending"),
      supabase.from("scam_reports").select("*", { count: "exact", head: true }).eq("status", "verified"),
      supabase.from("user_reports").select("*", { count: "exact", head: true }),
      supabase.from("url_scans").select("*", { count: "exact", head: true }),
      supabase
        .from("url_scans")
        .select("*", { count: "exact", head: true })
        .gte("scanned_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()),
      supabase
        .from("scam_reports")
        .select("platform_name, risk_level")
        .eq("status", "verified")
        .order("created_at", { ascending: false })
        .limit(10),
    ])

    return NextResponse.json({
      users: {
        total: totalUsers || 0,
      },
      reports: {
        total: totalScamReports || 0,
        pending: pendingReports || 0,
        verified: verifiedReports || 0,
        userReports: totalUserReports || 0,
      },
      scans: {
        total: totalScans || 0,
        recent24h: recentScans || 0,
      },
      topScamPlatforms: topScamPlatforms || [],
    })
  } catch (error) {
    console.error("Admin stats API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
