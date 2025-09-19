import { type NextRequest, NextResponse } from "next/server"
import { ScamDetector } from "@/lib/scam-detection"

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 })
    }

    // Validate URL format
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/
    const cleanUrl = url.replace(/^https?:\/\/(www\.)?/, "")

    if (!urlPattern.test(url) && !cleanUrl.includes(".")) {
      return NextResponse.json({ error: "Invalid URL format" }, { status: 400 })
    }

    // Initialize detector and run scan
    const detector = new ScamDetector()
    const result = await detector.detectScam(url)

    // Store result in database
    await detector.storeScanResult(result)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Scan API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const url = searchParams.get("url")

    if (!url) {
      return NextResponse.json({ error: "URL parameter is required" }, { status: 400 })
    }

    // Check if we have a recent scan result
    const detector = new ScamDetector()
    await detector.initialize()

    const { data: recentScan } = await ((await detector) as any).supabase
      .from("url_scans")
      .select("*")
      .eq("url", url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))
      .gte("scanned_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()) // Last 24 hours
      .order("scanned_at", { ascending: false })
      .limit(1)

    if (recentScan && recentScan.length > 0) {
      // Return cached result
      const scan = recentScan[0]
      return NextResponse.json({
        url: scan.url,
        isLegitimate: scan.metadata?.is_legitimate || false,
        riskLevel: scan.metadata?.risk_level || "medium",
        riskScore: scan.risk_score,
        checks: scan.scan_result?.checks || {},
        warnings: scan.scan_result?.warnings || [],
        recommendations: scan.scan_result?.recommendations || [],
        sources: scan.scan_result?.sources || [],
        cached: true,
        scannedAt: scan.scanned_at,
      })
    }

    // No recent scan found, perform new scan
    const result = await detector.detectScam(url)
    await detector.storeScanResult(result)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Scan GET API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
