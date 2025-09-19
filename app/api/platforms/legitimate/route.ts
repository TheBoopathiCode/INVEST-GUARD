import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search")
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    const supabase = await createClient()

    let query = supabase.from("legitimate_platforms").select("*").order("created_at", { ascending: false }).limit(limit)

    if (search) {
      query = query.or(`platform_name.ilike.%${search}%,platform_url.ilike.%${search}%`)
    }

    const { data: platforms, error } = await query

    if (error) throw error

    return NextResponse.json({
      platforms: platforms || [],
      count: platforms?.length || 0,
    })
  } catch (error) {
    console.error("Legitimate platforms API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
