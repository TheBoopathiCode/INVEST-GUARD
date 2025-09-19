import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status") || "verified"
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    const supabase = await createClient()

    const { data: reports, error } = await supabase
      .from("scam_reports")
      .select("*")
      .eq("status", status)
      .order("created_at", { ascending: false })
      .limit(limit)

    if (error) throw error

    return NextResponse.json({
      reports: reports || [],
      count: reports?.length || 0,
    })
  } catch (error) {
    console.error("Scam reports API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { platform_name, platform_url, platform_type, description, risk_level } = body

    if (!platform_name || !description) {
      return NextResponse.json({ error: "Platform name and description are required" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: report, error } = await supabase
      .from("scam_reports")
      .insert({
        platform_name,
        platform_url,
        platform_type: platform_type || "website",
        description,
        risk_level: risk_level || "medium",
        status: "pending",
        metadata: {
          source: "api_submission",
          submitted_at: new Date().toISOString(),
        },
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(
      {
        message: "Report submitted successfully",
        report,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Submit scam report API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
