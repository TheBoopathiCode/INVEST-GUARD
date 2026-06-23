import { type NextRequest, NextResponse } from "next/server"
import { searchSebi } from "@/lib/sebi-scraper"
import { SEBI_IA_RA_REGISTRY } from "@/lib/data/sebi-registry"

/**
 * SEBI Scraper API Endpoint — Exposes the raw scraper results.
 * Useful for admin, monitoring, or data export use cases.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q") || ""
  const forceRefresh = searchParams.get("refresh") === "true"

  if (!query || query.length < 2) {
    // Return registry summary if no query
    const summary = {
      totalEntities: SEBI_IA_RA_REGISTRY.length,
      byType: {
        IA: SEBI_IA_RA_REGISTRY.filter((e) => e.type === "IA").length,
        RA: SEBI_IA_RA_REGISTRY.filter((e) => e.type === "RA").length,
        BROKER: SEBI_IA_RA_REGISTRY.filter((e) => e.type === "BROKER").length,
      },
      byStatus: {
        REGISTERED: SEBI_IA_RA_REGISTRY.filter((e) => e.status === "REGISTERED").length,
        CANCELLED: SEBI_IA_RA_REGISTRY.filter((e) => e.status === "CANCELLED").length,
        SUSPENDED: SEBI_IA_RA_REGISTRY.filter((e) => e.status === "SUSPENDED").length,
      },
      sources: [
        "SEBI Intermediaries Registry (sebi.gov.in)",
        "BSE IAASB Member List (bseindia.com)",
        "InvestGuard Curated Registry",
      ],
      lastUpdated: new Date().toISOString(),
    }
    return NextResponse.json({ success: true, summary })
  }

  const result = await searchSebi({ query })

  return NextResponse.json({
    success: result.success,
    query,
    results: result.data,
    count: result.data.length,
    source: result.source,
    scrapedAt: result.scrapedAt,
    errors: result.errors,
  })
}
