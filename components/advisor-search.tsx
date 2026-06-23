"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Building2,
  Calendar,
  Globe,
  Phone,
  Mail,
  Shield,
  ExternalLink,
  Loader2,
} from "lucide-react"
import { SebiDisclaimer } from "@/components/sebi-disclaimer"

interface VerifyResult {
  query: string
  results: any[]
  totalFound: number
  source: string
  scrapedAt: string
  dataDisclaimer: string
  domainTrust?: {
    trustLevel: "HIGH" | "MEDIUM" | "LOW" | "UNKNOWN"
    label: string
    reason: string
    rbiCompliant: boolean
  }
}

const STATUS_CONFIG = {
  REGISTERED: {
    color: "bg-emerald-100 text-emerald-800 border-emerald-200",
    badge: "default" as const,
    icon: <CheckCircle className="h-4 w-4 text-emerald-600" />,
  },
  CANCELLED: {
    color: "bg-red-100 text-red-800 border-red-200",
    badge: "destructive" as const,
    icon: <XCircle className="h-4 w-4 text-red-600" />,
  },
  SUSPENDED: {
    color: "bg-orange-100 text-orange-800 border-orange-200",
    badge: "secondary" as const,
    icon: <AlertTriangle className="h-4 w-4 text-orange-600" />,
  },
}

const TYPE_LABELS: Record<string, string> = {
  IA: "Investment Adviser",
  RA: "Research Analyst",
  BROKER: "Stock Broker",
  AP: "Authorised Person",
  AMC: "Asset Management Company",
  PORTFOLIO_MANAGER: "Portfolio Manager",
}

const TRUST_COLORS = {
  HIGH: "bg-emerald-100 text-emerald-800 border-emerald-300",
  MEDIUM: "bg-yellow-100 text-yellow-800 border-yellow-300",
  LOW: "bg-red-100 text-red-800 border-red-300",
  UNKNOWN: "bg-gray-100 text-gray-700 border-gray-300",
}

export function AdvisorSearch() {
  const [query, setQuery] = useState("")
  const [domain, setDomain] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<VerifyResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("entity")

  const handleSearch = async () => {
    if (activeTab === "entity" && query.trim().length < 2) return
    if (activeTab === "domain" && domain.trim().length < 3) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const params = new URLSearchParams()
      if (activeTab === "entity" && query.trim()) params.set("q", query.trim())
      if (activeTab === "domain" && domain.trim()) params.set("domain", domain.trim())
      if (activeTab === "both") {
        if (query.trim()) params.set("q", query.trim())
        if (domain.trim()) params.set("domain", domain.trim())
      }

      const res = await fetch(`/api/verify?${params.toString()}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Search failed")
      setResult(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Search failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <SebiDisclaimer variant="banner" />

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="entity" id="tab-entity-search">Entity Search</TabsTrigger>
          <TabsTrigger value="domain" id="tab-domain-check">Domain Trust Check</TabsTrigger>
        </TabsList>

        <TabsContent value="entity" className="space-y-4">
          <div className="flex gap-2">
            <Input
              id="advisor-search-input"
              placeholder="Search by name, firm, or SEBI reg. no. (e.g. INH000000412)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1"
            />
            <Button id="advisor-search-btn" onClick={handleSearch} disabled={loading || query.trim().length < 2}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              <span className="ml-2 hidden sm:inline">Search SEBI</span>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Try: <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setQuery("Zerodha")}>Zerodha</span>,{" "}
            <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setQuery("Groww")}>Groww</span>,{" "}
            <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setQuery("INA000015547")}>INA000015547</span>
          </p>
        </TabsContent>

        <TabsContent value="domain" className="space-y-4">
          <div className="flex gap-2">
            <Input
              id="domain-check-input"
              placeholder="Enter domain (e.g. zerodha.com, sbi.bank.in)"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1"
            />
            <Button id="domain-check-btn" onClick={handleSearch} disabled={loading || domain.trim().length < 3}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Globe className="h-4 w-4" />}
              <span className="ml-2 hidden sm:inline">Check Domain</span>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Try: <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setDomain("sbi.bank.in")}>sbi.bank.in</span>,{" "}
            <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setDomain("zerodha.com")}>zerodha.com</span>,{" "}
            <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setDomain("fakeinvest.tk")}>fakeinvest.tk</span>
          </p>
        </TabsContent>
      </Tabs>

      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-4 flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-4 w-4" />
            <span>{error}</span>
          </CardContent>
        </Card>
      )}

      {/* Domain Trust Result */}
      {result?.domainTrust && (
        <Card className={`border-2 ${TRUST_COLORS[result.domainTrust.trustLevel]}`}>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Globe className="h-4 w-4" />
              Domain Trust Analysis: <span className="font-mono">{domain}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge className={TRUST_COLORS[result.domainTrust.trustLevel]}>
                {result.domainTrust.trustLevel} TRUST
              </Badge>
              <span className="font-medium text-sm">{result.domainTrust.label}</span>
            </div>
            <p className="text-sm">{result.domainTrust.reason}</p>
            {result.domainTrust.rbiCompliant && (
              <div className="flex items-center gap-1 text-emerald-700 text-xs">
                <CheckCircle className="h-3 w-3" />
                RBI .bank.in / .fin.in Compliant
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Entity Results */}
      {result && result.results.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">
              Found {result.totalFound} result{result.totalFound !== 1 ? "s" : ""}
            </h3>
            <Badge variant="outline" className="text-xs">
              Source: {result.source}
            </Badge>
          </div>
          {result.results.map((entity: any) => {
            const statusCfg = STATUS_CONFIG[entity.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.REGISTERED
            return (
              <Card key={entity.id} className={`border-2 ${statusCfg.color}`}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {statusCfg.icon}
                        {entity.name}
                      </CardTitle>
                      {entity.firmName && entity.firmName !== entity.name && (
                        <CardDescription className="mt-1">{entity.firmName}</CardDescription>
                      )}
                    </div>
                    <div className="flex flex-col gap-1 items-end flex-shrink-0">
                      <Badge variant={statusCfg.badge}>{entity.status}</Badge>
                      <Badge variant="outline" className="text-xs">
                        {TYPE_LABELS[entity.type] || entity.type}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1.5">
                      <Shield className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                      <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">{entity.regNumber}</span>
                    </div>
                    {entity.exchange && (
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {entity.exchange.map((ex: string) => (
                          <span key={ex} className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">{ex}</span>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs">Registered: {entity.registrationDate}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs">Valid upto: {entity.validUpto}</span>
                    </div>
                    {entity.city && (
                      <div className="flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-xs">{entity.city}, {entity.state}</span>
                      </div>
                    )}
                    {entity.website && (
                      <div className="flex items-center gap-1.5">
                        <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                        <a href={entity.website} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                          {entity.website.replace("https://", "")}
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      </div>
                    )}
                  </div>
                  {entity.sebiOrderReason && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm">
                      <p className="font-semibold text-red-700 mb-1">SEBI Action</p>
                      <p className="text-red-600 text-xs">{entity.sebiOrderReason}</p>
                      {entity.sebiOrderDate && (
                        <p className="text-red-500 text-xs mt-1">Order Date: {entity.sebiOrderDate}</p>
                      )}
                    </div>
                  )}
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={`https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Verify on SEBI.gov.in
                    </a>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {result && result.results.length === 0 && result.totalFound === 0 && (
        <Card className="border-2 border-red-200 bg-red-50">
          <CardContent className="pt-6 text-center">
            <XCircle className="h-10 w-10 text-red-500 mx-auto mb-3" />
            <h3 className="font-semibold text-red-800 mb-1">Not Found in SEBI Registry</h3>
            <p className="text-red-600 text-sm mb-4">
              No registered entity found matching <strong>"{result.query}"</strong>. This is a potential red flag.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button variant="outline" size="sm" asChild>
                <a href="https://sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3 w-3 mr-1" /> Search on SEBI.gov.in
                </a>
              </Button>
              <Button variant="destructive" size="sm" asChild>
                <a href="https://scores.gov.in" target="_blank" rel="noopener noreferrer">
                  Report on SCORES
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <SebiDisclaimer variant="compact" />
    </div>
  )
}
