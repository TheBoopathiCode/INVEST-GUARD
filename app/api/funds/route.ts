import { type NextRequest, NextResponse } from "next/server"
import { searchMutualFunds } from "@/lib/sebi-scraper"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q") || ""

  if (!query || query.length < 2) {
    return NextResponse.json({ error: "Provide q= parameter (min 2 chars)" }, { status: 400 })
  }

  const result = await searchMutualFunds(query)

  return NextResponse.json({
    query,
    funds: result.data,
    count: result.data?.length ?? 0,
    source: result.source,
    disclaimer:
      "NAV data is sourced from AMFI via mfapi.in. This is informational only and not investment advice. Past performance is not indicative of future returns.",
  })
}
