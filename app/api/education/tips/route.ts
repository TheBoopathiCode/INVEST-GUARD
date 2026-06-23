import { createServerClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const supabase = await createServerClient()

    const { data: tips, error } = await supabase
      .from("safety_tips")
      .select("*")
      .order("importance", { ascending: false })

    if (error) {
      console.error("Error fetching tips:", error)
      return NextResponse.json({ error: "Failed to fetch tips" }, { status: 500 })
    }

    return NextResponse.json({ tips })
  } catch (error) {
    console.error("Error in tips API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
