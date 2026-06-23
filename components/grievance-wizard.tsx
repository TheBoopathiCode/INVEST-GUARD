"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  FileText,
  ExternalLink,
  ChevronRight,
  CheckCircle,
  Clock,
  Shield,
  Phone,
  AlertTriangle,
  BookOpen,
  Gavel,
} from "lucide-react"

const SCORES_STEPS = [
  {
    step: 1,
    title: "Register on SCORES 2.0",
    description: "Visit scores.gov.in and create an account with your PAN details. SCORES 2.0 offers enhanced tracking and faster resolution.",
    action: "Register at SCORES",
    link: "https://scores.gov.in",
  },
  {
    step: 2,
    title: "Gather Evidence",
    description: "Collect all relevant documents: trade confirmations, account statements, screenshots of communications, contract notes, and any promotional materials.",
    action: null,
    link: null,
  },
  {
    step: 3,
    title: "Choose Complaint Category",
    description: "Select the correct category: Broker Issues, Investment Adviser Misconduct, Mutual Fund Disputes, IPO Problems, etc.",
    action: null,
    link: null,
  },
  {
    step: 4,
    title: "File Complaint",
    description: "Submit your complaint with all evidence on SCORES. You'll get a unique complaint number. Track status in real-time on SCORES 2.0.",
    action: "File Complaint",
    link: "https://scores.gov.in/scores/Welcome.html",
  },
  {
    step: 5,
    title: "Await SEBI Response",
    description: "SEBI mandates resolution within 21 working days for first-level complaints. Escalate to SEBI if the intermediary doesn't respond.",
    action: null,
    link: null,
  },
  {
    step: 6,
    title: "Escalation Path",
    description: "If unresolved: escalate to SEBI → Securities Appellate Tribunal (SAT) → Consumer Forum. SEBI's helpline: 1800 266 7575 (toll-free).",
    action: "Check SEBI Helpline",
    link: "https://investor.sebi.gov.in",
  },
]

const INVESTOR_CHARTER_DOS = [
  "Deal only with SEBI-registered intermediaries",
  "Verify the registration with SEBI before investing",
  "Read all documents carefully before signing",
  "Insist on a copy of all signed documents",
  "Review your demat account statement regularly",
  "Check transaction confirmation slips for accuracy",
  "Report any suspected fraud immediately to SEBI SCORES",
]

const INVESTOR_CHARTER_DONTS = [
  "Don't invest based on guaranteed return promises",
  "Don't deal with unregistered or unlicensed entities",
  "Don't share your trading credentials with anyone",
  "Don't invest in schemes with vague or unlisted instruments",
  "Don't fall for high-pressure or urgency tactics",
  "Don't ignore unsolicited investment tips (SMS/Telegram/WhatsApp)",
  "Don't transfer money to personal accounts of brokers/advisers",
]

const COMPLAINT_CATEGORIES = [
  { category: "Stock Broker Issues", examples: "Non-receipt of funds, unauthorized trades, excessive brokerage", icon: "📊" },
  { category: "Investment Adviser", examples: "Unregistered advisory, guaranteed returns claims, fee disputes", icon: "🏦" },
  { category: "Mutual Fund", examples: "NAV discrepancies, redemption delays, mis-selling", icon: "📈" },
  { category: "Depository / Demat", examples: "Faulty transfers, pledge issues, account freeze", icon: "🗄️" },
  { category: "IPO Issues", examples: "Refund delays, partial allotment disputes, basis of allotment", icon: "🚀" },
  { category: "Research Analyst", examples: "Misleading research, conflict of interest, fee disputes", icon: "🔬" },
]

export function GrievanceWizard() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <div className="space-y-8">
      {/* SCORES Info Banner */}
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardContent className="pt-5">
          <div className="flex items-start gap-4">
            <div className="bg-blue-600 text-white rounded-xl p-3 flex-shrink-0">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-blue-900 text-lg">SEBI SCORES 2.0</h3>
              <p className="text-blue-700 text-sm mt-1">
                SEBI Complaint Redress System (SCORES) 2.0 is the official online platform for filing and tracking
                investor complaints against SEBI-registered entities. Enhanced with real-time tracking and faster resolution timelines.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <Button size="sm" asChild className="bg-blue-700 hover:bg-blue-800">
                  <a href="https://scores.gov.in" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                    Open SCORES 2.0
                  </a>
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <a href="https://investor.sebi.gov.in" target="_blank" rel="noopener noreferrer">
                    Investor Charter
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step-by-step Guide */}
      <div>
        <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5 text-blue-600" />
          How to File a Complaint (Step-by-Step)
        </h3>
        <div className="space-y-3">
          {SCORES_STEPS.map((step, index) => (
            <div
              key={step.step}
              className={`flex gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                currentStep === index
                  ? "border-blue-500 bg-blue-50"
                  : "border-border bg-card hover:border-blue-200"
              }`}
              onClick={() => setCurrentStep(index)}
              id={`grievance-step-${step.step}`}
            >
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  currentStep > index
                    ? "bg-emerald-500 text-white"
                    : currentStep === index
                    ? "bg-blue-600 text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {currentStep > index ? <CheckCircle className="h-4 w-4" /> : step.step}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{step.title}</p>
                <p className="text-muted-foreground text-sm mt-0.5">{step.description}</p>
                {step.link && (
                  <Button size="sm" variant="link" className="p-0 h-auto mt-1" asChild>
                    <a href={step.link} target="_blank" rel="noopener noreferrer">
                      {step.action} <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
        {currentStep < SCORES_STEPS.length - 1 && (
          <Button className="mt-4" onClick={() => setCurrentStep((s) => Math.min(s + 1, SCORES_STEPS.length - 1))}>
            Next Step <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        )}
      </div>

      {/* Complaint Categories */}
      <div>
        <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
          <Gavel className="h-5 w-5 text-blue-600" />
          Complaint Categories
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {COMPLAINT_CATEGORIES.map((cat) => (
            <Card key={cat.category} className="hover:shadow-sm transition-shadow">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{cat.icon}</span>
                  <div>
                    <p className="font-semibold text-sm">{cat.category}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{cat.examples}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Investor Charter */}
      <div>
        <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-blue-600" />
          SEBI Investor Charter — Your Rights
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="border-emerald-200 bg-emerald-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-emerald-800 flex items-center gap-2">
                <CheckCircle className="h-4 w-4" /> Do's
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {INVESTOR_CHARTER_DOS.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-emerald-700">
                    <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-red-200 bg-red-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-red-800 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" /> Don'ts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {INVESTOR_CHARTER_DONTS.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                    <span className="text-red-500 mt-0.5 flex-shrink-0">✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* FAQ */}
      <div>
        <h3 className="font-bold text-xl mb-4">Frequently Asked Questions</h3>
        <Accordion type="single" collapsible className="space-y-2">
          <AccordionItem value="q1" className="border rounded-lg px-4">
            <AccordionTrigger className="text-sm font-medium">How long does SEBI take to resolve complaints?</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">
              Under SEBI's Investor Charter, intermediaries must resolve complaints within 21 working days. If unresolved, SEBI will handle it directly within 30 days. Under SCORES 2.0, tracking is real-time and escalation is automatic.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="q2" className="border rounded-lg px-4">
            <AccordionTrigger className="text-sm font-medium">Can I get my money back if I was scammed?</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">
              SEBI can direct registered intermediaries to compensate investors. For fraud by unregistered entities, you may need to approach the cybercrime portal (cybercrime.gov.in) and local police as well. Recovery depends on case specifics.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="q3" className="border rounded-lg px-4">
            <AccordionTrigger className="text-sm font-medium">What if the entity isn't registered with SEBI?</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">
              Dealing with unregistered entities is illegal under Indian securities law. Report such entities to SEBI (scores.gov.in), the National Cybercrime Helpline (1930), and cybercrime.gov.in for fraud. SEBI has the power to freeze accounts and prosecute unregistered advisers.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="q4" className="border rounded-lg px-4">
            <AccordionTrigger className="text-sm font-medium">What is the SEBI Investor Protection Fund?</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">
              The Investor Protection Fund (IPF) compensates investors in cases where a broker becomes insolvent or defaults. It is maintained by the stock exchanges (NSE/BSE). Eligible investors can claim up to ₹25 lakhs in case of broker default.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Emergency contacts */}
      <Card className="border-orange-200 bg-orange-50">
        <CardContent className="pt-5">
          <h3 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
            <Phone className="h-4 w-4" /> Emergency Contacts
          </h3>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div className="bg-white rounded-lg p-3 border border-orange-100">
              <p className="font-semibold">SEBI Helpline</p>
              <p className="text-orange-700 font-mono">1800 266 7575</p>
              <p className="text-xs text-muted-foreground">9 AM – 6 PM, Mon–Sat</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-orange-100">
              <p className="font-semibold">Cybercrime Helpline</p>
              <p className="text-orange-700 font-mono">1930</p>
              <p className="text-xs text-muted-foreground">24×7 for financial fraud</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-orange-100">
              <p className="font-semibold">NSE Helpline</p>
              <p className="text-orange-700 font-mono">1800 266 0052</p>
              <p className="text-xs text-muted-foreground">For NSE-related complaints</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-orange-100">
              <p className="font-semibold">BSE Helpline</p>
              <p className="text-orange-700 font-mono">1800 22 7575</p>
              <p className="text-xs text-muted-foreground">For BSE-related complaints</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
