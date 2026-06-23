import { GrievanceWizard } from "@/components/grievance-wizard"
import { Badge } from "@/components/ui/badge"
import { Shield, FileText, Phone } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Investor Grievance Support — SEBI SCORES 2.0 | InvestGuard",
  description:
    "File complaints against SEBI-registered brokers, advisers, and funds through SCORES 2.0. Step-by-step guide, investor charter rights, and emergency contacts.",
  keywords: "SEBI SCORES complaint, investor grievance India, broker complaint, SEBI helpline, investor charter rights",
}

export default function GrievancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 to-background">
      {/* Hero */}
      <section className="py-12 px-4 border-b">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-4 gap-1 bg-emerald-100 text-emerald-800">
            <Shield className="h-3 w-3" />
            SCORES 2.0 Integration
          </Badge>
          <h1 className="text-4xl font-bold mb-3">
            Investor{" "}
            <span className="text-emerald-600">Grievance Support</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Your rights matter. File complaints against brokers, advisers, and funds through SEBI's official SCORES
            2.0 portal. We guide you through the entire process step by step.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
            <div className="flex items-center gap-1.5 bg-card border rounded-full px-3 py-1.5">
              <FileText className="h-3.5 w-3.5 text-emerald-600" />
              Step-by-Step Guide
            </div>
            <div className="flex items-center gap-1.5 bg-card border rounded-full px-3 py-1.5">
              <Shield className="h-3.5 w-3.5 text-blue-600" />
              Investor Charter Rights
            </div>
            <div className="flex items-center gap-1.5 bg-card border rounded-full px-3 py-1.5">
              <Phone className="h-3.5 w-3.5 text-orange-600" />
              Emergency Contacts
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="container mx-auto max-w-4xl">
          <GrievanceWizard />
        </div>
      </section>
    </div>
  )
}
