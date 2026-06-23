import { type NextRequest, NextResponse } from "next/server"
import { searchSebi, checkDomainTrust } from "@/lib/sebi-scraper"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { query, type = "ALL", checkDomain } = body

    if (!query || query.trim().length < 2) {
      return NextResponse.json({ error: "Query must be at least 2 characters" }, { status: 400 })
    }

    const result = await searchSebi({ query: query.trim(), type })

    // Optionally check domain trust
    let domainTrust = null
    if (checkDomain) {
      domainTrust = checkDomainTrust(checkDomain)
    }

    return NextResponse.json({
      query: query.trim(),
      results: result.data,
      totalFound: result.data.length,
      source: result.source,
      scrapedAt: result.scrapedAt,
      dataDisclaimer:
        "This data is sourced from public SEBI/BSE registries for investor protection purposes only. Always verify at sebi.gov.in before transacting.",
      domainTrust,
    })
  } catch (error) {
    console.error("Verify API error:", error)
    return NextResponse.json({ error: "Verification service temporarily unavailable" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q") || ""
  const checkDomain = searchParams.get("domain") || ""

  if (query.length < 2 && !checkDomain) {
    return NextResponse.json({ error: "Provide q= (min 2 chars) or domain= parameter" }, { status: 400 })
  }

  let result = null
  if (query) {
    result = await searchSebi({ query: query.trim() })
  }

  let domainTrust = null
  if (checkDomain) {
    domainTrust = checkDomainTrust(checkDomain)
  }

  return NextResponse.json({
    query: query.trim(),
    results: result?.data ?? [],
    totalFound: result?.data?.length ?? 0,
    source: result?.source ?? "N/A",
    scrapedAt: new Date().toISOString(),
    domainTrust,
    dataDisclaimer:
      "Public data from SEBI/BSE registries. Not investment advice. Verify at sebi.gov.in.",
  })
}
