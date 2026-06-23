import { AdvisorSearch } from "@/components/advisor-search"
import { SebiDisclaimer } from "@/components/sebi-disclaimer"
import { Badge } from "@/components/ui/badge"
import { Shield, Search, CheckCircle, Database } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Verify Advisor & Broker — SEBI Registry Lookup | InvestGuard",
  description:
    "Check if an investment adviser, research analyst, or stock broker is registered with SEBI. Search the official BSE IAASB/RAASB registry instantly.",
  keywords: "SEBI registered advisor, verify broker, BSE IAASB, investment adviser check, research analyst verification India",
}

export default function VerifyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/50 to-background">
      {/* Hero */}
      <section className="py-12 px-4 border-b">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-4 gap-1">
            <Database className="h-3 w-3" />
            BSE IAASB / SEBI Registry
          </Badge>
          <h1 className="text-4xl font-bold mb-3">
            Verify Advisor & Broker{" "}
            <span className="text-blue-600">Registration</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Instantly check if an investment adviser, research analyst, or stock broker is legitimately registered
            with SEBI. Protect yourself from fake gurus and unregistered fraudsters.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>SEBI IA/RA Registry</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>BSE IAASB/RAASB Data</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>RBI Domain Trust Check</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-blue-500" />
              <span>Non-advisory · Public Data</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-10 px-4">
        <div className="container mx-auto max-w-4xl">
          <AdvisorSearch />
        </div>
      </section>

      {/* Info section */}
      <section className="py-10 px-4 bg-muted/30 border-t">
        <div className="container mx-auto max-w-4xl">
          <SebiDisclaimer variant="detailed" />

          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-card border rounded-xl p-4">
              <h3 className="font-semibold mb-2 text-sm">Investment Advisers (IA)</h3>
              <p className="text-xs text-muted-foreground">
                Registered under SEBI (IA) Regulations 2013. Registration nos begin with <strong>INA</strong>. Must provide advice based on risk profiling.
              </p>
            </div>
            <div className="bg-card border rounded-xl p-4">
              <h3 className="font-semibold mb-2 text-sm">Research Analysts (RA)</h3>
              <p className="text-xs text-muted-foreground">
                Registered under SEBI (RA) Regulations 2014. Registration nos begin with <strong>INH</strong>. Publish research reports on securities.
              </p>
            </div>
            <div className="bg-card border rounded-xl p-4">
              <h3 className="font-semibold mb-2 text-sm">Stock Brokers</h3>
              <p className="text-xs text-muted-foreground">
                Registered under SEBI (Brokers) Regulations, authorised by NSE/BSE. Registration nos begin with <strong>INZ</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
