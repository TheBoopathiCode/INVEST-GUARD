"use client"

import { AlertTriangle, Info } from "lucide-react"

interface SebiDisclaimerProps {
  variant?: "banner" | "compact" | "detailed"
  className?: string
}

export function SebiDisclaimer({ variant = "compact", className = "" }: SebiDisclaimerProps) {
  if (variant === "banner") {
    return (
      <div className={`bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 ${className}`}>
        <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <span className="font-semibold text-amber-800">SEBI Disclaimer: </span>
          <span className="text-amber-700">
            This platform is a non-advisory public information service. All data shown is sourced from publicly
            available SEBI/BSE/NSE registries. This does not constitute investment advice. Always verify at{" "}
            <a href="https://sebi.gov.in" target="_blank" rel="noopener noreferrer" className="underline font-medium">
              sebi.gov.in
            </a>{" "}
            and consult a SEBI-registered financial advisor before making investment decisions.
          </span>
        </div>
      </div>
    )
  }

  if (variant === "detailed") {
    return (
      <div className={`bg-slate-50 border border-slate-200 rounded-xl p-5 ${className}`}>
        <div className="flex items-center gap-2 mb-3">
          <Info className="h-5 w-5 text-slate-600" />
          <span className="font-semibold text-slate-800">Regulatory Disclaimer</span>
        </div>
        <ul className="text-sm text-slate-600 space-y-1.5">
          <li>• This platform is a <strong>non-advisory information service</strong> and is exempt from SEBI Investment Adviser Regulations under the "publicly available information" category.</li>
          <li>• We do <strong>not</strong> provide personalized investment recommendations, risk profiling, or portfolio advice.</li>
          <li>• All data is sourced from <strong>publicly available SEBI, BSE, NSE, and AMFI registries</strong>.</li>
          <li>• For official verification, always visit <a href="https://sebi.gov.in" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">sebi.gov.in</a> or <a href="https://bseindia.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">bseindia.com</a>.</li>
          <li>• To file a complaint, use <a href="https://scores.gov.in" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">SEBI SCORES portal</a>.</li>
        </ul>
      </div>
    )
  }

  // compact
  return (
    <p className={`text-xs text-muted-foreground flex items-center gap-1 ${className}`}>
      <Info className="h-3 w-3 flex-shrink-0" />
      Public data from SEBI/BSE registries. Not investment advice.{" "}
      <a href="https://sebi.gov.in" target="_blank" rel="noopener noreferrer" className="underline">
        Verify at sebi.gov.in
      </a>
    </p>
  )
}
