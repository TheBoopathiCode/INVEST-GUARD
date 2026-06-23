import { createServerClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const supabase = await createServerClient()

    const { data: redFlags, error } = await supabase
      .from("scam_red_flags")
      .select("*")
      .order("severity", { ascending: false })

    if (error) {
      console.error("Error fetching red flags:", error)
      return NextResponse.json({ error: "Failed to fetch red flags" }, { status: 500 })
    }

    return NextResponse.json({ redFlags })
  } catch (error) {
    console.error("Error in red flags API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
