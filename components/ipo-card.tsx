"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  IndianRupee,
  BarChart3,
  Clock,
  Building2,
  ChevronRight,
  Flame,
  Timer,
  CheckCircle,
} from "lucide-react"
import { IpoData } from "@/lib/data/ipo-data"

interface IpoCardProps {
  ipo: IpoData
  compact?: boolean
}

const STATUS_CONFIG = {
  UPCOMING: {
    color: "bg-blue-100 text-blue-800 border-blue-200",
    label: "Upcoming",
    icon: <Timer className="h-3.5 w-3.5" />,
  },
  OPEN: {
    color: "bg-emerald-100 text-emerald-800 border-emerald-200",
    label: "Open Now",
    icon: <Flame className="h-3.5 w-3.5" />,
  },
  CLOSED: {
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
    label: "Closed",
    icon: <Clock className="h-3.5 w-3.5" />,
  },
  LISTED: {
    color: "bg-purple-100 text-purple-800 border-purple-200",
    label: "Listed",
    icon: <CheckCircle className="h-3.5 w-3.5" />,
  },
}

function getSubscriptionColor(times: number): string {
  if (times >= 10) return "bg-emerald-500"
  if (times >= 3) return "bg-blue-500"
  if (times >= 1) return "bg-yellow-500"
  return "bg-red-400"
}

function SubscriptionBar({ label, times }: { label: string; times: number }) {
  const capped = Math.min(times * 3.33, 100) // cap at 30x = 100%
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-semibold">{times.toFixed(2)}x</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${getSubscriptionColor(times)}`}
          style={{ width: `${capped}%` }}
        />
      </div>
    </div>
  )
}

export function IpoCard({ ipo, compact = false }: IpoCardProps) {
  const [expanded, setExpanded] = useState(false)
  const statusCfg = STATUS_CONFIG[ipo.status]
  const listingGain =
    ipo.listingPrice && ipo.issuePrice
      ? (((ipo.listingPrice - ipo.issuePrice) / ipo.issuePrice) * 100).toFixed(2)
      : null

  return (
    <Card className="border hover:shadow-md transition-all duration-200 overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base leading-tight truncate">{ipo.companyName}</CardTitle>
            <CardDescription className="mt-0.5">{ipo.sector}</CardDescription>
          </div>
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <Badge className={`${statusCfg.color} flex items-center gap-1 text-xs`}>
              {statusCfg.icon}
              {statusCfg.label}
            </Badge>
            <Badge variant="outline" className="text-xs">{ipo.category}</Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Key metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div className="bg-muted/50 rounded-lg p-2.5">
            <p className="text-muted-foreground text-xs mb-0.5">Price Band</p>
            <p className="font-semibold text-sm">{ipo.priceband}</p>
          </div>
          <div className="bg-muted/50 rounded-lg p-2.5">
            <p className="text-muted-foreground text-xs mb-0.5">Issue Size</p>
            <p className="font-semibold text-sm">₹{ipo.issueSizeInCr.toLocaleString("en-IN")} Cr</p>
          </div>
          <div className="bg-muted/50 rounded-lg p-2.5">
            <p className="text-muted-foreground text-xs mb-0.5">Lot Size</p>
            <p className="font-semibold text-sm">{ipo.lotSize} shares</p>
          </div>
          {ipo.gmp !== undefined && (
            <div className={`rounded-lg p-2.5 ${ipo.gmp >= 0 ? "bg-emerald-50" : "bg-red-50"}`}>
              <p className="text-muted-foreground text-xs mb-0.5">GMP</p>
              <p className={`font-semibold text-sm flex items-center gap-0.5 ${ipo.gmp >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                {ipo.gmp >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                +₹{ipo.gmp}
              </p>
            </div>
          )}
        </div>

        {/* Dates */}
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            Opens: {ipo.openDate}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            Closes: {ipo.closeDate}
          </span>
          {ipo.listingDate && (
            <span className="flex items-center gap-1">
              <Building2 className="h-3 w-3" />
              Listed: {ipo.listingDate}
            </span>
          )}
        </div>

        {/* Listing performance for LISTED */}
        {ipo.status === "LISTED" && listingGain && (
          <div className={`flex items-center gap-3 p-3 rounded-lg ${Number(listingGain) >= 0 ? "bg-emerald-50 border border-emerald-200" : "bg-red-50 border border-red-200"}`}>
            {Number(listingGain) >= 0
              ? <TrendingUp className="h-5 w-5 text-emerald-600" />
              : <TrendingDown className="h-5 w-5 text-red-600" />}
            <div>
              <p className="text-xs text-muted-foreground">Listing Gain/Loss</p>
              <p className={`font-bold ${Number(listingGain) >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                {Number(listingGain) >= 0 ? "+" : ""}{listingGain}%
                <span className="text-xs font-normal ml-1 text-muted-foreground">
                  (₹{ipo.issuePrice} → ₹{ipo.listingPrice})
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Subscription bars for OPEN/CLOSED/LISTED */}
        {ipo.subscription && (
          <div className="space-y-2">
            <p className="text-xs font-medium flex items-center gap-1">
              <BarChart3 className="h-3.5 w-3.5" />
              Subscription Status
              <span className="text-muted-foreground font-normal ml-auto">{ipo.subscription.total.toFixed(2)}x total</span>
            </p>
            <SubscriptionBar label="QIB" times={ipo.subscription.qib} />
            <SubscriptionBar label="NII (HNI)" times={ipo.subscription.nii} />
            <SubscriptionBar label="Retail" times={ipo.subscription.retail} />
          </div>
        )}

        {/* Expandable details */}
        {!compact && (
          <>
            <Button variant="ghost" size="sm" onClick={() => setExpanded(!expanded)} className="w-full justify-between">
              {expanded ? "Hide Details" : "Show Details"}
              <ChevronRight className={`h-4 w-4 transition-transform ${expanded ? "rotate-90" : ""}`} />
            </Button>
            {expanded && (
              <div className="space-y-2 text-sm border-t pt-3">
                <p className="text-muted-foreground">{ipo.about}</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Registrar: </span>
                    <span>{ipo.registrar}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Exchange: </span>
                    <span>{ipo.exchange.join(", ")}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Lead Manager: </span>
                    <span>{ipo.leadManager.join(", ")}</span>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
