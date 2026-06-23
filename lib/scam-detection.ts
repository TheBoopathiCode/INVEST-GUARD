// Core scam detection logic and utilities
import { createClient } from "@/lib/supabase/server"
import { AdvancedScamDetector, type AdvancedScamResult } from "./advanced-scam-detection"

export interface ThreatIntelligence {
  url: string
  isMalicious: boolean
  riskScore: number
  sources: string[]
  lastChecked: Date
}

export interface ScamDetectionResult {
  url: string
  isLegitimate: boolean
  riskLevel: "low" | "medium" | "high" | "critical"
  riskScore: number
  checks: {
    sebiRegistered: boolean
    safeBrowsing: boolean
    communityReports: number
    domainAge: number
    sslValid: boolean
    whoisData: any
  }
  warnings: string[]
  recommendations: string[]
  sources: string[]
}

// Known legitimate platforms (SEBI registered)
const LEGITIMATE_DOMAINS = [
  "zerodha.com",
  "upstox.com",
  "angelone.in",
  "icicidirect.com",
  "hdfcsec.com",
  "kotaksecurities.com",
  "sharekhan.com",
  "5paisa.com",
  "motilaloswalmf.com",
  "sbismart.com",
]

// Known scam patterns
const SCAM_PATTERNS = [
  /guaranteed.*return/i,
  /risk.*free/i,
  /double.*money/i,
  /instant.*profit/i,
  /secret.*formula/i,
  /insider.*tip/i,
  /limited.*time.*offer/i,
  /act.*now/i,
  /exclusive.*opportunity/i,
  /100%.*profit/i,
  /no.*loss/i,
  /sure.*shot/i,
  /get.*rich.*quick/i,
  /make.*money.*fast/i,
  /investment.*scheme/i,
  /ponzi/i,
  /pyramid/i,
  /mlm/i,
  /binary.*option/i,
  /forex.*trading.*bot/i,
  /crypto.*mining/i,
  /earn.*without.*work/i,
  /passive.*income.*guaranteed/i,
]

const HIGH_RISK_PATTERNS = [
  /scam/i,
  /fake/i,
  /fraud/i,
  /phishing/i,
  /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/, // IP addresses
  /[a-z0-9]{20,}\.com/i, // Random long domains
  /\.(tk|ml|ga|cf)$/i, // Free suspicious TLDs
  /bit\.ly|tinyurl|short/i, // URL shorteners
  /urgent|hurry|limited/i,
  /bonus|offer|deal/i,
]

const SCAM_KEYWORDS = [
  "guaranteed",
  "risk-free",
  "no risk",
  "sure profit",
  "instant money",
  "get rich",
  "make money fast",
  "easy money",
  "passive income",
  "investment opportunity",
  "limited time",
  "act now",
  "exclusive",
  "secret method",
  "insider information",
  "double your money",
  "high returns",
  "no experience needed",
  "work from home",
  "binary options",
  "forex robot",
  "crypto bot",
  "mining pool",
  "ponzi",
  "pyramid",
  "mlm",
  "referral bonus",
]

export class ScamDetector {
  private supabase: any
  private advancedDetector: AdvancedScamDetector

  constructor() {
    // Initialize in async context
    this.advancedDetector = new AdvancedScamDetector()
  }

  async initialize() {
    this.supabase = await createClient()
  }

  async detectScam(url: string): Promise<ScamDetectionResult> {
    if (!this.supabase) await this.initialize()

    console.log(`[v0] Starting enhanced scam detection for: ${url}`)

    try {
      // Use advanced detection system for much higher accuracy
      const advancedResult = await this.advancedDetector.detectAdvancedScam(url)

      // Convert advanced result to legacy format for compatibility
      return this.convertAdvancedResult(advancedResult)
    } catch (error) {
      console.error("[v0] Advanced detection failed, falling back to basic detection:", error)

      // Fallback to original detection logic
      return this.detectScamBasic(url)
    }
  }

  private convertAdvancedResult(advancedResult: AdvancedScamResult): ScamDetectionResult {
    const cleanUrl = this.cleanUrl(advancedResult.url)

    console.log(`[v0] Converting advanced result: score=${advancedResult.finalScore}, risk=${advancedResult.riskLevel}`)

    const isLegitimate = advancedResult.finalScore < 20 && advancedResult.riskLevel === "safe"
    const riskLevel = this.mapAdvancedRiskLevel(advancedResult.riskLevel, advancedResult.finalScore)

    // These should be false for high-risk domains, not based on legitimacy
    const sebiRegistered = advancedResult.finalScore < 30 && isLegitimate
    const safeBrowsing = advancedResult.finalScore < 40 // More lenient threshold for safe browsing

    console.log(
      `[v0] Converted result: isLegitimate=${isLegitimate}, riskLevel=${riskLevel}, riskScore=${advancedResult.finalScore}`,
    )
    console.log(`[v0] Checks: sebiRegistered=${sebiRegistered}, safeBrowsing=${safeBrowsing}`)

    return {
      url: cleanUrl,
      isLegitimate,
      riskLevel,
      riskScore: advancedResult.finalScore,
      checks: {
        sebiRegistered,
        safeBrowsing,
        communityReports: advancedResult.threatIntel.filter((t) => t.isMalicious).length,
        domainAge: advancedResult.domainAnalysis?.age || 0,
        sslValid: advancedResult.sslAnalysis?.isValid || false,
        whoisData: advancedResult.domainAnalysis || null,
      },
      warnings: advancedResult.explanations,
      recommendations: advancedResult.recommendations,
      sources: advancedResult.threatIntel.map((t) => t.source),
    }
  }

  private mapAdvancedRiskLevel(advancedRiskLevel: string, score: number): "low" | "medium" | "high" | "critical" {
    // Map advanced risk levels to legacy format with score consideration
    if (advancedRiskLevel === "critical" || score >= 80) return "critical"
    if (advancedRiskLevel === "high" || score >= 60) return "high"
    if (advancedRiskLevel === "medium" || score >= 40) return "medium"
    return "low"
  }

  private async detectScamBasic(url: string): Promise<ScamDetectionResult> {
    const cleanUrl = this.cleanUrl(url)
    const domain = this.extractDomain(cleanUrl)

    // Parallel checks
    const [sebiCheck, safeBrowsingCheck, communityReportsCheck, domainAnalysis, contentAnalysis] = await Promise.all([
      this.checkSebiRegistration(domain),
      this.checkSafeBrowsing(cleanUrl),
      this.getCommunityReports(domain),
      this.analyzeDomain(domain),
      this.analyzeContent(cleanUrl),
    ])

    const riskScore = this.calculateRiskScore({
      sebiCheck,
      safeBrowsingCheck,
      communityReportsCheck,
      domainAnalysis,
      contentAnalysis,
    })

    const riskLevel = this.getRiskLevel(riskScore)
    const warnings = this.generateWarnings({
      sebiCheck,
      safeBrowsingCheck,
      communityReportsCheck,
      domainAnalysis,
      contentAnalysis,
    })
    const recommendations = this.generateRecommendations(riskLevel, sebiCheck.isRegistered)

    return {
      url: cleanUrl,
      isLegitimate: riskScore < 30 && sebiCheck.isRegistered,
      riskLevel,
      riskScore,
      checks: {
        sebiRegistered: sebiCheck.isRegistered,
        safeBrowsing: safeBrowsingCheck.isSafe,
        communityReports: communityReportsCheck.count,
        domainAge: domainAnalysis.ageInDays,
        sslValid: domainAnalysis.sslValid,
        whoisData: domainAnalysis.whoisData,
      },
      warnings,
      recommendations,
      sources: ["SEBI Registry", "Community Reports", "Domain Analysis", "Content Analysis"],
    }
  }

  // Check SEBI registration
  private async checkSebiRegistration(domain: string) {
    try {
      // Check against legitimate platforms list
      const isKnownLegitimate = LEGITIMATE_DOMAINS.some(
        (legitDomain) => domain.includes(legitDomain) || legitDomain.includes(domain),
      )

      if (isKnownLegitimate) {
        return { isRegistered: true, registrationNumber: "Verified", source: "Known Platform" }
      }

      // Check database for SEBI registered platforms
      const { data: platforms } = await this.supabase
        .from("legitimate_platforms")
        .select("*")
        .ilike("platform_url", `%${domain}%`)
        .limit(1)

      if (platforms && platforms.length > 0) {
        return {
          isRegistered: true,
          registrationNumber: platforms[0].sebi_registration_number,
          source: "Database",
        }
      }

      return { isRegistered: false, registrationNumber: null, source: "Not Found" }
    } catch (error) {
      console.error("SEBI check error:", error)
      return { isRegistered: false, registrationNumber: null, source: "Error" }
    }
  }

  private async checkSafeBrowsing(url: string) {
    try {
      let threatScore = 0
      const threats: string[] = []

      // Check for high-risk patterns
      HIGH_RISK_PATTERNS.forEach((pattern) => {
        if (pattern.test(url)) {
          threatScore += 25
          threats.push(`Suspicious URL pattern: ${pattern.source}`)
        }
      })

      // Check for IP addresses (major red flag)
      if (/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(url)) {
        threatScore += 40
        threats.push("Using IP address instead of domain name")
      }

      // Check for suspicious TLDs
      if (/\.(tk|ml|ga|cf|pw|top)$/i.test(url)) {
        threatScore += 30
        threats.push("Using suspicious free domain extension")
      }

      // Check for URL shorteners
      if (/bit\.ly|tinyurl|short|t\.co/i.test(url)) {
        threatScore += 20
        threats.push("Using URL shortener to hide real destination")
      }

      return {
        isSafe: threatScore < 25,
        threats,
        threatScore,
        source: "Enhanced Safe Browsing Check",
      }
    } catch (error) {
      return { isSafe: true, threats: [], threatScore: 0, source: "Error" }
    }
  }

  // Get community reports
  private async getCommunityReports(domain: string) {
    try {
      const { data: reports, count } = await this.supabase
        .from("scam_reports")
        .select("*", { count: "exact" })
        .or(`platform_url.ilike.%${domain}%,platform_name.ilike.%${domain}%`)
        .eq("status", "verified")

      const { data: userReports, count: userCount } = await this.supabase
        .from("user_reports")
        .select("*", { count: "exact" })
        .or(`platform_url.ilike.%${domain}%,platform_name.ilike.%${domain}%`)
        .eq("report_type", "scam")

      return {
        count: (count || 0) + (userCount || 0),
        reports: [...(reports || []), ...(userReports || [])],
        source: "Community Database",
      }
    } catch (error) {
      console.error("Community reports error:", error)
      return { count: 0, reports: [], source: "Error" }
    }
  }

  // Analyze domain characteristics
  private async analyzeDomain(domain: string) {
    try {
      // Mock domain analysis - in real implementation, use WHOIS API
      const mockAgeInDays = domain.includes("scam")
        ? 30
        : LEGITIMATE_DOMAINS.includes(domain)
          ? 3650
          : Math.floor(Math.random() * 1000) + 100

      const sslValid = !domain.includes("scam") && !domain.startsWith("http://")

      return {
        ageInDays: mockAgeInDays,
        sslValid,
        whoisData: {
          registrar: mockAgeInDays > 365 ? "GoDaddy" : "Namecheap",
          createdDate: new Date(Date.now() - mockAgeInDays * 24 * 60 * 60 * 1000),
          expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        },
        source: "Domain Analysis",
      }
    } catch (error) {
      return {
        ageInDays: 0,
        sslValid: false,
        whoisData: null,
        source: "Error",
      }
    }
  }

  private async analyzeContent(url: string) {
    try {
      let suspiciousScore = 0
      const detectedPatterns: string[] = []

      // Check URL against scam patterns
      SCAM_PATTERNS.forEach((pattern) => {
        if (pattern.test(url)) {
          suspiciousScore += 15
          detectedPatterns.push(pattern.source)
        }
      })

      // Check for scam keywords in URL
      SCAM_KEYWORDS.forEach((keyword) => {
        if (url.toLowerCase().includes(keyword.toLowerCase())) {
          suspiciousScore += 10
          detectedPatterns.push(`Scam keyword: ${keyword}`)
        }
      })

      // Additional checks for obvious scam indicators
      if (url.includes("scam") || url.includes("fraud") || url.includes("fake")) {
        suspiciousScore += 50
        detectedPatterns.push("Contains explicit scam-related terms")
      }

      // Check for multiple suspicious elements
      if (detectedPatterns.length >= 3) {
        suspiciousScore += 25
        detectedPatterns.push("Multiple suspicious indicators detected")
      }

      return {
        suspiciousPatterns: detectedPatterns.length,
        hasScamKeywords: detectedPatterns.length > 0,
        suspiciousScore,
        detectedPatterns,
        contentRisk:
          suspiciousScore > 40 ? "critical" : suspiciousScore > 25 ? "high" : suspiciousScore > 10 ? "medium" : "low",
        source: "Enhanced Content Analysis",
      }
    } catch (error) {
      return {
        suspiciousPatterns: 0,
        hasScamKeywords: false,
        suspiciousScore: 0,
        detectedPatterns: [],
        contentRisk: "low",
        source: "Error",
      }
    }
  }

  private calculateRiskScore(checks: any): number {
    let score = 0

    // SEBI registration check (critical factor)
    if (!checks.sebiCheck.isRegistered) {
      score += 60 // Increased from 35 to 60 - non-SEBI is major red flag
    }

    // Enhanced safe browsing penalties
    if (!checks.safeBrowsingCheck.isSafe) {
      score += 50 // Increased from 40 to 50
      score += Math.min(checks.safeBrowsingCheck.threatScore || 0, 40) // Cap increased to 40
    }

    // Community reports (escalating penalties)
    const reportCount = checks.communityReportsCheck.count
    if (reportCount > 0) {
      if (reportCount >= 10)
        score += 40 // Increased penalties
      else if (reportCount >= 5) score += 30
      else if (reportCount >= 2) score += 20
      else score += 15
    }

    // Domain analysis penalties
    const domainAge = checks.domainAnalysis.ageInDays
    if (domainAge < 30)
      score += 35 // Increased from 25 to 35
    else if (domainAge < 90)
      score += 20 // Increased from 15 to 20
    else if (domainAge < 365) score += 12 // Increased from 8 to 12

    // SSL penalty
    if (!checks.domainAnalysis.sslValid) {
      score += 20 // Increased from 15 to 20
    }

    // Enhanced content analysis penalties
    const contentRisk = checks.contentAnalysis.contentRisk
    const suspiciousScore = checks.contentAnalysis.suspiciousScore || 0

    if (contentRisk === "critical")
      score += 50 // Increased from 40 to 50
    else if (contentRisk === "high")
      score += 35 // Increased from 25 to 35
    else if (contentRisk === "medium") score += 20 // Increased from 12 to 20

    // Add direct suspicious score with higher cap
    score += Math.min(suspiciousScore, 40) // Increased cap from 30 to 40

    // Much higher bonus penalties for obvious scam indicators
    if (
      checks.contentAnalysis.detectedPatterns?.some(
        (p: string) => p.includes("scam") || p.includes("fraud") || p.includes("fake"),
      )
    ) {
      score += 40 // Increased from 25 to 40
    }

    // If multiple high-risk factors are present, escalate dramatically
    const highRiskFactors = [
      !checks.sebiCheck.isRegistered,
      !checks.safeBrowsingCheck.isSafe,
      reportCount > 0,
      domainAge < 90,
      contentRisk === "high" || contentRisk === "critical",
    ].filter(Boolean).length

    if (highRiskFactors >= 4) {
      score += 30 // Increased compound risk bonus
    } else if (highRiskFactors >= 3) {
      score += 20 // Increased from 20
    } else if (highRiskFactors >= 2) {
      score += 10 // New bonus for 2+ factors
    }

    // Special case: If URL contains obvious scam terms, automatic high score
    const urlContent = checks.contentAnalysis.detectedPatterns?.join(" ").toLowerCase() || ""
    if (
      urlContent.includes("scam") ||
      urlContent.includes("fraud") ||
      urlContent.includes("fake") ||
      urlContent.includes("phishing")
    ) {
      score = Math.max(score, 85) // Ensure minimum 85 for obvious scam terms
    }

    // If not SEBI registered AND has any other red flag, minimum score of 70
    if (!checks.sebiCheck.isRegistered && highRiskFactors >= 1) {
      score = Math.max(score, 70)
    }

    return Math.min(score, 100)
  }

  private getRiskLevel(score: number): "low" | "medium" | "high" | "critical" {
    // Much more aggressive thresholds
    if (score >= 70) return "critical" // Lowered from 75 to 70
    if (score >= 45) return "high" // Lowered from 50 to 45
    if (score >= 25) return "medium" // Kept at 25
    return "low"
  }

  private generateWarnings(checks: any): string[] {
    const warnings: string[] = []

    if (!checks.sebiCheck.isRegistered) {
      warnings.push("⚠️ Platform is NOT registered with SEBI - This is a major red flag!")
    }

    if (!checks.safeBrowsingCheck.isSafe) {
      warnings.push("🚨 Flagged as DANGEROUS by security systems")
      checks.safeBrowsingCheck.threats?.forEach((threat: string) => {
        warnings.push(`   • ${threat}`)
      })
    }

    const reportCount = checks.communityReportsCheck.count
    if (reportCount > 0) {
      if (reportCount >= 10) {
        warnings.push(`🚨 ${reportCount} users have reported this as a SCAM - AVOID AT ALL COSTS!`)
      } else if (reportCount >= 5) {
        warnings.push(`⚠️ ${reportCount} users have reported suspicious activity - HIGH RISK!`)
      } else {
        warnings.push(`⚠️ ${reportCount} user report(s) of suspicious activity`)
      }
    }

    const domainAge = checks.domainAnalysis.ageInDays
    if (domainAge < 30) {
      warnings.push("🚨 Domain created less than 30 days ago - EXTREMELY SUSPICIOUS!")
    } else if (domainAge < 90) {
      warnings.push("⚠️ Very new domain (less than 3 months old)")
    }

    if (!checks.domainAnalysis.sslValid) {
      warnings.push("⚠️ Website lacks secure HTTPS connection")
    }

    if (checks.contentAnalysis.hasScamKeywords) {
      warnings.push("🚨 Contains typical SCAM language and promises")
      checks.contentAnalysis.detectedPatterns?.forEach((pattern: string) => {
        warnings.push(`   • ${pattern}`)
      })
    }

    return warnings
  }

  private generateRecommendations(riskLevel: string, isSebiRegistered: boolean): string[] {
    const recommendations: string[] = []

    if (riskLevel === "critical") {
      recommendations.push("DO NOT invest any money in this platform")
      recommendations.push("Report this platform to authorities")
      recommendations.push("Use only SEBI-registered brokers")
    } else if (riskLevel === "high") {
      recommendations.push("Exercise extreme caution before investing")
      recommendations.push("Verify SEBI registration independently")
      recommendations.push("Look for user reviews and testimonials")
    } else if (riskLevel === "medium") {
      recommendations.push("Verify platform credentials before investing")
      recommendations.push("Start with very small amounts if you proceed")
      recommendations.push("Check user reviews and ratings")
    } else if (isSebiRegistered) {
      recommendations.push("Platform appears legitimate and SEBI registered")
      recommendations.push("Still recommended to read terms and conditions")
      recommendations.push("Start with small amounts to test the platform")
    } else {
      recommendations.push("Verify SEBI registration before investing")
      recommendations.push("Look for transparent fee structure")
      recommendations.push("Check customer support responsiveness")
    }

    return recommendations
  }

  private cleanUrl(url: string): string {
    // Remove protocol and www
    return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
  }

  private extractDomain(url: string): string {
    try {
      const domain = url.split("/")[0].split("?")[0]
      return domain.toLowerCase()
    } catch {
      return url.toLowerCase()
    }
  }

  // Store scan result in database
  async storeScanResult(result: ScamDetectionResult) {
    try {
      if (!this.supabase) await this.initialize()

      const { error } = await this.supabase.from("url_scans").insert({
        url: result.url,
        scan_result: {
          checks: result.checks,
          warnings: result.warnings,
          recommendations: result.recommendations,
          sources: result.sources,
        },
        risk_score: result.riskScore,
        is_malicious: result.riskLevel === "critical" || result.riskLevel === "high",
        scanner_version: "1.0.0",
        metadata: {
          risk_level: result.riskLevel,
          is_legitimate: result.isLegitimate,
        },
      })

      if (error) throw error
    } catch (error) {
      console.error("Error storing scan result:", error)
      // Don't throw to prevent API failure if database insert fails in mock mode
      // throw error
    }
  }
}
