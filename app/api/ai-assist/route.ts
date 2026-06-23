import { type NextRequest, NextResponse } from "next/server"
import { searchSebiRegistry } from "@/lib/data/sebi-registry"

const SCAM_KEYWORDS = [
  "guaranteed returns",
  "guaranteed profit",
  "100% profit",
  "risk-free",
  "risk free",
  "double your money",
  "telegram group",
  "whatsapp group",
  "secret strategy",
  "insider tip",
  "sure shot",
  "free tips",
  "3x returns",
  "5x returns",
  "10x returns",
  "fixed income",
  "daily income",
  "passive income guaranteed",
]

const SAFE_KEYWORDS = ["is", "registered", "valid", "check", "verify", "genuine", "legit", "real", "fake", "scam"]

function detectEntityQuery(message: string): { isEntityQuery: boolean; entity: string | null } {
  // Match patterns like "Is Zerodha registered?", "Check if Groww is genuine"
  const patterns = [
    /(?:is|check|verify|lookup)\s+([A-Za-z0-9\s]+?)(?:\s+(?:registered|genuine|real|fake|scam|legit|valid))?[?]/i,
    /([A-Za-z0-9\s]+?)\s+(?:registered|genuine|real|fake|scam|legit|valid)\??/i,
    /(?:about|check|look up)\s+([A-Za-z0-9\s]+)/i,
  ]

  for (const pattern of patterns) {
    const match = message.match(pattern)
    if (match && match[1]) {
      return { isEntityQuery: true, entity: match[1].trim() }
    }
  }

  // Also check for any capitalized word sequences (likely entity names)
  const capitalizedWords = message.match(/[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*/g)
  if (capitalizedWords && capitalizedWords.length > 0) {
    return { isEntityQuery: true, entity: capitalizedWords[0] }
  }

  return { isEntityQuery: false, entity: null }
}

function detectScamKeywords(message: string): string[] {
  const lower = message.toLowerCase()
  return SCAM_KEYWORDS.filter((kw) => lower.includes(kw))
}

function generateResponse(
  message: string,
): {
  reply: string
  type: "info" | "warning" | "danger" | "success"
  suggestions: string[]
} {
  const lower = message.toLowerCase()
  const scamFlags = detectScamKeywords(message)
  const { isEntityQuery, entity } = detectEntityQuery(message)

  // Scam keyword detected
  if (scamFlags.length > 0) {
    return {
      type: "danger",
      reply: `⛔ **HIGH RISK ALERT**: The message contains red-flag keywords: **${scamFlags.join(", ")}**.\n\nSEBI strictly prohibits investment advisers from guaranteeing returns. Any such claim is a major warning sign of fraud. No legitimate SEBI-registered advisor makes guaranteed return promises.\n\n**Recommendation**: Do NOT share money, bank details, or UPI credentials with anyone making such claims.`,
      suggestions: [
        "Report this to SEBI SCORES portal",
        "Verify the platform at sebi.gov.in",
        "File a complaint at cybercrime.gov.in",
      ],
    }
  }

  // Entity verification query
  if (isEntityQuery && entity) {
    const results = searchSebiRegistry(entity)
    const registered = results.filter((r) => r.status === "REGISTERED")
    const cancelled = results.filter((r) => r.status === "CANCELLED")
    const suspended = results.filter((r) => r.status === "SUSPENDED")

    if (registered.length > 0) {
      const e = registered[0]
      return {
        type: "success",
        reply: `✅ **${e.name}** (${e.firmName || ""})\n\n**SEBI Status**: REGISTERED ✔\n**Registration No**: ${e.regNumber}\n**Type**: ${e.type === "IA" ? "Investment Adviser" : e.type === "RA" ? "Research Analyst" : "Stock Broker"}\n**Valid Until**: ${e.validUpto}\n**Exchange**: ${e.exchange?.join(", ") || "N/A"}\n\nThis entity appears in the SEBI/BSE registry. Always verify independently at [sebi.gov.in](https://sebi.gov.in) before transacting.`,
        suggestions: [
          `Verify at SEBI: sebi.gov.in`,
          `Check BSE IAASB list`,
          "Confirm the website URL matches the registered entity",
        ],
      }
    } else if (cancelled.length > 0 || suspended.length > 0) {
      const e = (cancelled[0] || suspended[0])!
      return {
        type: "danger",
        reply: `❌ **${e.name}** is **${e.status}**.\n\n**Reg No**: ${e.regNumber}\n**SEBI Order Date**: ${e.sebiOrderDate || "N/A"}\n**Reason**: ${e.sebiOrderReason || "See SEBI website"}\n\n⚠️ Do NOT deal with this entity. They are no longer authorized to offer investment services.`,
        suggestions: [
          "Report any dealings to SEBI SCORES",
          "File complaint at scores.gov.in",
          "Contact SEBI helpline: 1800 266 7575",
        ],
      }
    } else {
      return {
        type: "warning",
        reply: `⚠️ **"${entity}"** was **NOT FOUND** in the SEBI/BSE registry.\n\nThis could mean:\n• They are not registered with SEBI (potential fraud risk)\n• The name is slightly different from the official registered name\n• They are a very new entity pending registration\n\n**Action**: Always verify directly at [sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes](https://sebi.gov.in) before dealing with any financial intermediary.`,
        suggestions: [
          "Verify at sebi.gov.in directly",
          "Try searching with full legal firm name",
          "Check BSE member list at bseindia.com",
          "If suspicious, report to SEBI SCORES",
        ],
      }
    }
  }

  // General SEBI/investment questions
  if (lower.includes("sebi") || lower.includes("registered") || lower.includes("complaint")) {
    return {
      type: "info",
      reply: `ℹ️ **SEBI Registry & Complaints**\n\nSEBI maintains a public registry of all registered:\n• **Investment Advisers (IA)** — Registration nos: INA...\n• **Research Analysts (RA)** — Registration nos: INH...\n• **Stock Brokers** — Registration nos: INZ...\n\nTo verify any entity: Visit [sebi.gov.in](https://sebi.gov.in) → Intermediaries/Market Infrastructure Institutions.\n\nTo file a complaint: [scores.gov.in](https://scores.gov.in) (SEBI's official grievance portal).`,
      suggestions: [
        "Search for a specific advisor name",
        "Ask about SCORES complaint process",
        "Check if a broker is registered",
      ],
    }
  }

  // Default helpful response
  return {
    type: "info",
    reply: `👋 I'm InvestGuard AI — your SEBI registry assistant.\n\nI can help you:\n• **Verify** if an investment advisor or broker is SEBI-registered\n• **Detect** scam red flags in messages you've received\n• **Guide** you to file complaints on SEBI SCORES\n\n📌 **Important**: I only provide factual registry information — NOT personalized investment advice.\n\nTry asking: *"Is Zerodha registered?"* or *"Someone promised me guaranteed 5x returns — is this safe?"*`,
    suggestions: [
      "Is Groww registered with SEBI?",
      "Someone promised guaranteed returns — red flag?",
      "How do I file a complaint on SCORES?",
      "Verify Angel One broker registration",
    ],
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message } = body

    if (!message || message.trim().length === 0) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const response = generateResponse(message.trim())

    return NextResponse.json({
      ...response,
      disclaimer:
        "This AI provides factual SEBI registry information only. It is NOT investment advice. For personal financial decisions, consult a SEBI-registered investment adviser.",
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ error: "AI service temporarily unavailable" }, { status: 500 })
  }
}
