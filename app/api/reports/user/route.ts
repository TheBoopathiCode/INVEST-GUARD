import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")
    const search = searchParams.get("search")
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    const supabase = await createClient()

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Build query
    let query = supabase
      .from("user_reports")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(limit)

    if (type && type !== "all") {
      query = query.eq("report_type", type)
    }

    if (search) {
      query = query.or(`platform_name.ilike.%${search}%,platform_url.ilike.%${search}%`)
    }

    const { data: reports, error, count } = await query

    if (error) throw error

    return NextResponse.json({
      reports: reports || [],
      count: count || 0,
    })
  } catch (error) {
    console.error("User reports API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { platform_name, platform_url, report_type, description, rating, evidence_urls } = body

    if (!platform_name || !report_type || !description) {
      return NextResponse.json({ error: "Platform name, report type, and description are required" }, { status: 400 })
    }

    const supabase = await createClient()

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: report, error } = await supabase
      .from("user_reports")
      .insert({
        user_id: user.id,
        platform_name,
        platform_url,
        report_type,
        description,
        rating: rating ? Number.parseInt(rating) : null,
        evidence_urls: evidence_urls || null,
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
    console.error("Submit user report API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
