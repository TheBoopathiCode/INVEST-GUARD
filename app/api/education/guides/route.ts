import { createServerClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const supabase = await createServerClient()

    const { data: guides, error } = await supabase
      .from("educational_guides")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching guides:", error)
      return NextResponse.json({ error: "Failed to fetch guides" }, { status: 500 })
    }

    return NextResponse.json({ guides })
  } catch (error) {
    console.error("Error in guides API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
