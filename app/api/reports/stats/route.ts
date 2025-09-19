import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user report statistics
    const { data: userReports } = await supabase.from("user_reports").select("report_type").eq("user_id", user.id)

    // Get community statistics
    const { data: scamReports, count: scamCount } = await supabase
      .from("scam_reports")
      .select("*", { count: "exact" })
      .eq("status", "verified")

    const { data: urlScans, count: scanCount } = await supabase.from("url_scans").select("*", { count: "exact" })

    // Calculate user stats
    const userStats = {
      total: userReports?.length || 0,
      scam: userReports?.filter((r) => r.report_type === "scam").length || 0,
      suspicious: userReports?.filter((r) => r.report_type === "suspicious").length || 0,
      legitimate: userReports?.filter((r) => r.report_type === "legitimate").length || 0,
    }

    // Calculate community stats
    const communityStats = {
      totalScamReports: scamCount || 0,
      totalScans: scanCount || 0,
      recentScans:
        urlScans?.filter((scan) => new Date(scan.scanned_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length ||
        0,
    }

    return NextResponse.json({
      user: userStats,
      community: communityStats,
    })
  } catch (error) {
    console.error("Report stats API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
