import { type NextRequest, NextResponse } from "next/server"
import { getMutualFundDetails } from "@/lib/sebi-scraper"

export async function GET(request: NextRequest, { params }: { params: { schemeCode: string } }) {
  const { schemeCode } = params

  if (!schemeCode || isNaN(Number(schemeCode))) {
    return NextResponse.json({ error: "Invalid scheme code" }, { status: 400 })
  }

  const result = await getMutualFundDetails(schemeCode)

  if (!result.success) {
    return NextResponse.json({ error: "Fund not found", detail: result.error }, { status: 404 })
  }

  return NextResponse.json({
    schemeCode,
    fund: result.data,
    disclaimer:
      "NAV data sourced from AMFI via mfapi.in. Past performance is not indicative of future returns. Not investment advice.",
  })
}
