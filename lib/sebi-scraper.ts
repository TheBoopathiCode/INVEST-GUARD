/**
 * SEBI Scraper — Fetches public data from SEBI & BSE portals.
 *
 * SEBI publishes intermediary data on:
 *   - https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes
 *   - https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRegisteredFII=yes
 *   - BSE IAASB: https://www.bseindia.com/markets/PublicIssues/IASBList.aspx
 *
 * Since SEBI's intermediary search is form-POST based, this scraper:
 *   1. Attempts to fetch the SEBI intermediary page
 *   2. Falls back to BSE's public member XML/CSV if available
 *   3. Falls back to curated registry data as final fallback
 *
 * All data is publicly available; no authentication required.
 * SEBI explicitly publishes intermediary data for investor protection.
 */

import { SEBI_IA_RA_REGISTRY, searchSebiRegistry, type SebiEntity } from "@/lib/data/sebi-registry"

export interface ScraperResult {
  success: boolean
  source: "SEBI_LIVE" | "BSE_LIVE" | "MFAPI_LIVE" | "LOCAL_REGISTRY" | "ERROR"
  data: SebiEntity[]
  scrapedAt: string
  errors?: string[]
}

export interface SebiIntermediarySearchParams {
  query: string
  type?: "IA" | "RA" | "BROKER" | "ALL"
}

/**
 * Primary SEBI Scraper — Attempts to GET SEBI's intermediaries search page.
 * SEBI's search is session-based, so we target the direct XML endpoint
 * that some public pages expose.
 */
async function scrapeSebiDirect(query: string): Promise<SebiEntity[] | null> {
  try {
    // SEBI's intermediary registered search (public GET endpoint)
    const sebiUrl = `https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes&strOrgName=${encodeURIComponent(query)}&actId=14`

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)

    const response = await fetch(sebiUrl, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; InvestGuard/1.0; +https://investguard.in/about) India Investor Protection Platform",
        Accept: "text/html,application/xhtml+xml",
        Referer: "https://www.sebi.gov.in/",
      },
    })

    clearTimeout(timeout)

    if (!response.ok) return null

    const html = await response.text()

    // Parse table rows from SEBI's intermediary list
    // SEBI returns a table with columns: Name, Registration No, Address, Status, etc.
    const entities: SebiEntity[] = []
    const rowRegex =
      /<tr[^>]*>(?:\s*<td[^>]*>(.*?)<\/td>){1,}\s*<\/tr>/gis
    const tdRegex = /<td[^>]*>(.*?)<\/td>/gis
    const cleanHtml = (str: string) => str.replace(/<[^>]+>/g, "").trim()

    // Try to find registration entries in HTML
    const registrationPattern =
      /INA\d{12}|INH\d{12}|INZ\d{12}|INA\d{9}|INH\d{9}/g
    const foundRegNos = html.match(registrationPattern)

    if (foundRegNos && foundRegNos.length > 0) {
      // We found real registration numbers — map them to local data if possible
      const matched: SebiEntity[] = []
      for (const regNo of foundRegNos) {
        const localEntity = SEBI_IA_RA_REGISTRY.find(
          (e) => e.regNumber.includes(regNo),
        )
        if (localEntity) {
          matched.push(localEntity)
        } else {
          // Create a stub entity from scraped data
          matched.push({
            id: `scraped_${regNo}`,
            name: query,
            regNumber: regNo,
            type: regNo.startsWith("INA")
              ? "IA"
              : regNo.startsWith("INH")
                ? "RA"
                : "BROKER",
            status: "REGISTERED",
            registrationDate: "N/A",
            validUpto: "N/A (verify at sebi.gov.in)",
            address: "See SEBI website for full details",
            city: "",
            state: "",
          })
        }
      }
      return matched
    }

    return null
  } catch (e) {
    return null
  }
}

/**
 * BSE IAASB Scraper — Fetches BSE's Investment Adviser regulatory list.
 * BSE publishes the IA/RA list as a public resource.
 */
async function scrapeBseIaasb(query: string): Promise<SebiEntity[] | null> {
  try {
    // BSE's member listing page (public)
    const bseUrl = `https://www.bseindia.com/markets/getmemberdetails.aspx?key=${encodeURIComponent(query)}`

    const controller = new AbortController()
    setTimeout(() => controller.abort(), 8000)

    const response = await fetch(bseUrl, {
      signal: controller.signal,
      headers: {
        "User-Agent": "InvestGuardBot/1.0",
        Accept: "application/json, text/html",
      },
    })

    if (!response.ok) return null

    const text = await response.text()

    // Try JSON response first
    try {
      const json = JSON.parse(text)
      if (json && json.Table) {
        return json.Table.map((row: Record<string, string>) => ({
          id: `bse_${row.MEM_CODE || Math.random()}`,
          name: row.MEMBER_NAME || row.MEM_NAME || query,
          firmName: row.MEMBER_NAME,
          regNumber: row.MEM_CODE || row.SEBI_REG_NO || "N/A",
          type: "BROKER" as const,
          status: "REGISTERED" as const,
          registrationDate: row.DATE_OF_ADM || "N/A",
          validUpto: "Active (verify at bseindia.com)",
          address: row.ADDRESS || "N/A",
          city: row.CITY || "",
          state: row.STATE || "",
        }))
      }
    } catch {
      // Not JSON
    }

    return null
  } catch {
    return null
  }
}

/**
 * Main SEBI search function — tries live sources, falls back to local registry.
 */
export async function searchSebi(
  params: SebiIntermediarySearchParams,
): Promise<ScraperResult> {
  const { query } = params
  const errors: string[] = []

  // 1. Try SEBI direct scrape
  try {
    const sebiResults = await scrapeSebiDirect(query)
    if (sebiResults && sebiResults.length > 0) {
      return {
        success: true,
        source: "SEBI_LIVE",
        data: sebiResults,
        scrapedAt: new Date().toISOString(),
      }
    }
  } catch (e) {
    errors.push(`SEBI direct: ${e instanceof Error ? e.message : "failed"}`)
  }

  // 2. Try BSE IAASB scrape
  try {
    const bseResults = await scrapeBseIaasb(query)
    if (bseResults && bseResults.length > 0) {
      return {
        success: true,
        source: "BSE_LIVE",
        data: bseResults,
        scrapedAt: new Date().toISOString(),
      }
    }
  } catch (e) {
    errors.push(`BSE IAASB: ${e instanceof Error ? e.message : "failed"}`)
  }

  // 3. Fallback to local curated registry
  const localResults = searchSebiRegistry(query)
  return {
    success: localResults.length > 0,
    source: "LOCAL_REGISTRY",
    data: localResults,
    scrapedAt: new Date().toISOString(),
    errors: errors.length > 0 ? errors : undefined,
  }
}

/**
 * Check domain trust level based on RBI's new domain regulations.
 * RBI Circular: Banks must use .bank.in, NBFCs must use .fin.in
 * Reference: https://circleid.com/posts/india-launches-new-domains-to-deter-financial-fraud
 */
export function checkDomainTrust(domain: string): {
  trustLevel: "HIGH" | "MEDIUM" | "LOW" | "UNKNOWN"
  label: string
  reason: string
  rbiCompliant: boolean
} {
  const d = domain.toLowerCase().replace(/^https?:\/\//, "").split("/")[0]

  if (d.endsWith(".bank.in")) {
    return {
      trustLevel: "HIGH",
      label: "RBI-Verified Bank Domain",
      reason: "This domain uses the official .bank.in TLD, reserved exclusively for RBI-regulated banks. High trust.",
      rbiCompliant: true,
    }
  }

  if (d.endsWith(".fin.in")) {
    return {
      trustLevel: "HIGH",
      label: "RBI-Verified Fin Domain",
      reason: "This domain uses the official .fin.in TLD, reserved for RBI-regulated financial institutions. High trust.",
      rbiCompliant: true,
    }
  }

  if (d.endsWith(".gov.in") || d.endsWith(".sebi.gov.in") || d.endsWith(".rbi.org.in")) {
    return {
      trustLevel: "HIGH",
      label: "Government Domain",
      reason: "Official Indian government domain. Verified and trusted.",
      rbiCompliant: true,
    }
  }

  if (d.endsWith(".co.in") || d.endsWith(".in")) {
    return {
      trustLevel: "MEDIUM",
      label: "Indian Domain",
      reason: "Indian ccTLD domain. Verify SEBI/RBI registration before transacting.",
      rbiCompliant: false,
    }
  }

  if (d.endsWith(".com") || d.endsWith(".net") || d.endsWith(".org")) {
    return {
      trustLevel: "LOW",
      label: "Generic Domain",
      reason:
        "Generic domain. RBI requires regulated financial entities to use .bank.in or .fin.in. Until migration, cross-verify SEBI registration.",
      rbiCompliant: false,
    }
  }

  return {
    trustLevel: "UNKNOWN",
    label: "Unknown Domain",
    reason: "Unrecognized domain extension. Exercise extreme caution.",
    rbiCompliant: false,
  }
}

/**
 * Scrape live MF NAV data from MFAPI.in (free public API, no key required).
 * Source: https://mfapi.in
 */
export async function searchMutualFunds(query: string) {
  try {
    const response = await fetch(`https://api.mfapi.in/mf/search?q=${encodeURIComponent(query)}`, {
      next: { revalidate: 300 }, // cache 5 minutes
    })
    if (!response.ok) throw new Error("MFAPI unavailable")
    const data = await response.json()
    return { success: true, data, source: "MFAPI_LIVE" }
  } catch (e) {
    return { success: false, data: [], source: "ERROR", error: String(e) }
  }
}

export async function getMutualFundDetails(schemeCode: string) {
  try {
    const response = await fetch(`https://api.mfapi.in/mf/${schemeCode}`, {
      next: { revalidate: 300 },
    })
    if (!response.ok) throw new Error("Scheme not found")
    const data = await response.json()
    return { success: true, data }
  } catch (e) {
    return { success: false, data: null, error: String(e) }
  }
}
