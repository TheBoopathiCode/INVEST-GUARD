import { NextResponse } from "next/server"
import { getAllIpos, getIposByStatus } from "@/lib/data/ipo-data"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get("status")

  const data =
    status && ["UPCOMING", "OPEN", "CLOSED", "LISTED"].includes(status.toUpperCase())
      ? getIposByStatus(status.toUpperCase() as any)
      : getAllIpos()

  return NextResponse.json({
    ipos: data,
    count: data.length,
    source: "InvestGuard IPO Database (NSE/BSE data format)",
    disclaimer:
      "IPO data is informational only. Subscription figures are indicative. Verify all details at nseindia.com or bseindia.com before applying. Not investment advice.",
    lastUpdated: new Date().toISOString(),
  })
}
