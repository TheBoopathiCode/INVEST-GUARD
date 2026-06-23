import { AiChat } from "@/components/ai-chat"
import { SebiDisclaimer } from "@/components/sebi-disclaimer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Shield, Bot, Search, AlertTriangle } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "AI-Assisted Scam Detection — SEBI Registry AI | InvestGuard",
  description:
    "Ask our AI to verify investment advisors, detect scam red flags, and get factual SEBI registry data in natural language. Not investment advice.",
  keywords: "AI scam detector India, SEBI advisor verification AI, investment fraud check, fake guru detector",
}

const CAPABILITIES = [
  {
    icon: <Search className="h-5 w-5 text-blue-600" />,
    title: "Registry Lookup",
    desc: "Ask 'Is Zerodha registered?' and get instant SEBI registry results",
  },
  {
    icon: <AlertTriangle className="h-5 w-5 text-red-600" />,
    title: "Scam Detection",
    desc: "Paste suspicious messages — AI flags keywords like 'guaranteed returns'",
  },
  {
    icon: <Shield className="h-5 w-5 text-emerald-600" />,
    title: "Guidance",
    desc: "Learn how to file SEBI SCORES complaints and protect yourself",
  },
]

export default function AiAssistPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50/50 to-background">
      {/* Hero */}
      <section className="py-12 px-4 border-b">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-4 gap-1 bg-purple-100 text-purple-800">
            <Sparkles className="h-3 w-3" />
            AI-Assisted Detection
          </Badge>
          <h1 className="text-4xl font-bold mb-3">
            AI Scam Detection{" "}
            <span className="text-purple-600">Assistant</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ask natural language questions about brokers and advisors. Get fact-based SEBI registry answers and scam
            red-flag analysis. Strictly informational — never investment advice.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
            {CAPABILITIES.map((cap) => (
              <Card key={cap.title} className="text-left">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    {cap.icon}
                    <div>
                      <p className="font-semibold text-sm">{cap.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{cap.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="container mx-auto max-w-3xl">
          <SebiDisclaimer variant="banner" className="mb-6" />

          <Card className="overflow-hidden border-2">
            <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
              <Bot className="h-5 w-5" />
              <span className="font-semibold">InvestGuard AI — SEBI Registry Assistant</span>
              <Badge variant="secondary" className="ml-auto text-xs bg-white/20 text-white border-white/30">
                Non-advisory
              </Badge>
            </div>
            <AiChat />
          </Card>

          <SebiDisclaimer variant="detailed" className="mt-6" />
        </div>
      </section>
    </div>
  )
}
