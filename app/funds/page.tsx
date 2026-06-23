"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SebiDisclaimer } from "@/components/sebi-disclaimer"
import {
  Search,
  Loader2,
  TrendingUp,
  TrendingDown,
  BarChart3,
  IndianRupee,
  ExternalLink,
  AlertTriangle,
} from "lucide-react"
import type { Metadata } from "next"

interface MfScheme {
  schemeCode: number
  schemeName: string
}

interface NavData {
  date: string
  nav: string
}

interface FundDetails {
  meta: {
    fund_house: string
    scheme_type: string
    scheme_category: string
    scheme_code: number
    scheme_name: string
  }
  data: NavData[]
}

function FundDetailCard({ fund, onClose }: { fund: FundDetails; onClose: () => void }) {
  const navs = fund.data.slice(0, 365)
  const latestNav = navs[0]
  const yearAgoNav = navs[navs.length - 1]
  const returns1Y =
    latestNav && yearAgoNav
      ? (((parseFloat(latestNav.nav) - parseFloat(yearAgoNav.nav)) / parseFloat(yearAgoNav.nav)) * 100).toFixed(2)
      : null

  const oneMonthNav = navs[30]
  const returns1M =
    latestNav && oneMonthNav
      ? (((parseFloat(latestNav.nav) - parseFloat(oneMonthNav.nav)) / parseFloat(oneMonthNav.nav)) * 100).toFixed(2)
      : null

  return (
    <Card className="border-2 border-blue-200">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base leading-snug">{fund.meta.scheme_name}</CardTitle>
            <CardDescription className="mt-1">{fund.meta.fund_house}</CardDescription>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge variant="outline" className="text-xs">{fund.meta.scheme_category}</Badge>
            <Badge variant="secondary" className="text-xs">{fund.meta.scheme_type}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Key stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-muted/50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-0.5">Latest NAV</p>
            <p className="font-bold text-lg">₹{latestNav ? parseFloat(latestNav.nav).toFixed(2) : "N/A"}</p>
            <p className="text-xs text-muted-foreground">{latestNav?.date}</p>
          </div>
          {returns1M && (
            <div className={`rounded-lg p-3 ${Number(returns1M) >= 0 ? "bg-emerald-50" : "bg-red-50"}`}>
              <p className="text-xs text-muted-foreground mb-0.5">1 Month Return</p>
              <p className={`font-bold text-lg flex items-center gap-1 ${Number(returns1M) >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                {Number(returns1M) >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {returns1M}%
              </p>
            </div>
          )}
          {returns1Y && (
            <div className={`rounded-lg p-3 ${Number(returns1Y) >= 0 ? "bg-emerald-50" : "bg-red-50"}`}>
              <p className="text-xs text-muted-foreground mb-0.5">1 Year Return</p>
              <p className={`font-bold text-lg flex items-center gap-1 ${Number(returns1Y) >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                {Number(returns1Y) >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {returns1Y}%
              </p>
            </div>
          )}
        </div>

        {/* Scheme code */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>Scheme Code: <span className="font-mono">{fund.meta.scheme_code}</span></span>
          <a
            href={`https://www.amfiindia.com/modules/NavHistoryReport?mf_id=${fund.meta.scheme_code}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-blue-600 hover:underline"
          >
            View on AMFI <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Recent NAV history */}
        {navs.length > 0 && (
          <div>
            <p className="text-xs font-medium mb-2">Recent NAV History</p>
            <div className="max-h-48 overflow-y-auto rounded-lg border">
              <table className="w-full text-xs">
                <thead className="bg-muted sticky top-0">
                  <tr>
                    <th className="text-left p-2 font-medium">Date</th>
                    <th className="text-right p-2 font-medium">NAV (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {navs.slice(0, 30).map((row, i) => (
                    <tr key={i} className="hover:bg-muted/50">
                      <td className="p-2 text-muted-foreground">{row.date}</td>
                      <td className="p-2 text-right font-mono">{parseFloat(row.nav).toFixed(4)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <Button variant="outline" size="sm" onClick={onClose}>Close Details</Button>
      </CardContent>
    </Card>
  )
}

export default function FundsPage() {
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const [detailLoading, setDetailLoading] = useState<number | null>(null)
  const [results, setResults] = useState<MfScheme[]>([])
  const [selectedFund, setSelectedFund] = useState<FundDetails | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [searched, setSearched] = useState(false)

  const handleSearch = async () => {
    if (query.trim().length < 2) return
    setLoading(true)
    setError(null)
    setResults([])
    setSelectedFund(null)
    setSearched(true)

    try {
      const res = await fetch(`/api/funds?q=${encodeURIComponent(query.trim())}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Search failed")
      setResults(data.funds || [])
    } catch (e) {
      setError(e instanceof Error ? e.message : "Search failed")
    } finally {
      setLoading(false)
    }
  }

  const loadFundDetails = async (schemeCode: number) => {
    setDetailLoading(schemeCode)
    setSelectedFund(null)
    try {
      const res = await fetch(`/api/funds/${schemeCode}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to load fund")
      setSelectedFund(data.fund)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load fund details")
    } finally {
      setDetailLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50/50 to-background">
      {/* Hero */}
      <section className="py-12 px-4 border-b">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-4 gap-1 bg-teal-100 text-teal-800">
            <BarChart3 className="h-3 w-3" />
            Live via AMFI / mfapi.in
          </Badge>
          <h1 className="text-4xl font-bold mb-3">
            Mutual Fund{" "}
            <span className="text-teal-600">Data Checker</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get real-time NAV data, historical performance, and scheme details for all SEBI-registered Indian mutual
            funds. Data sourced directly from AMFI.
          </p>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="container mx-auto max-w-4xl space-y-6">
          <SebiDisclaimer variant="banner" />

          {/* Search */}
          <div className="flex gap-2">
            <Input
              id="fund-search-input"
              placeholder="Search mutual fund (e.g. SBI Blue Chip, Axis Midcap, HDFC Flexi Cap)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1"
            />
            <Button id="fund-search-btn" onClick={handleSearch} disabled={loading || query.trim().length < 2}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              <span className="ml-2 hidden sm:inline">Search</span>
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {["SBI Blue Chip", "HDFC Flexi Cap", "Axis Midcap", "Parag Parikh Flexi Cap", "Mirae Asset"].map((q) => (
              <button
                key={q}
                className="px-2.5 py-1 rounded-full bg-teal-100 text-teal-700 hover:bg-teal-200 transition-colors"
                onClick={() => { setQuery(q); }}
              >
                {q}
              </button>
            ))}
          </div>

          {error && (
            <Card className="border-red-200 bg-red-50">
              <CardContent className="pt-4 flex items-center gap-2 text-red-600">
                <AlertTriangle className="h-4 w-4" />
                {error}
              </CardContent>
            </Card>
          )}

          {/* Selected fund details */}
          {selectedFund && <FundDetailCard fund={selectedFund} onClose={() => setSelectedFund(null)} />}

          {/* Results list */}
          {results.length > 0 && !selectedFund && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{results.length} schemes found — click to view details</p>
              {results.slice(0, 20).map((scheme) => (
                <div
                  key={scheme.schemeCode}
                  className="flex items-center justify-between p-3 border rounded-lg hover:border-teal-300 hover:bg-teal-50/50 cursor-pointer transition-all"
                  onClick={() => loadFundDetails(scheme.schemeCode)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{scheme.schemeName}</p>
                    <p className="text-xs text-muted-foreground font-mono">Code: {scheme.schemeCode}</p>
                  </div>
                  {detailLoading === scheme.schemeCode ? (
                    <Loader2 className="h-4 w-4 animate-spin text-teal-600 flex-shrink-0" />
                  ) : (
                    <BarChart3 className="h-4 w-4 text-teal-600 flex-shrink-0" />
                  )}
                </div>
              ))}
              {results.length > 20 && (
                <p className="text-xs text-center text-muted-foreground">
                  Showing first 20 of {results.length}. Refine your search for more specific results.
                </p>
              )}
            </div>
          )}

          {searched && results.length === 0 && !loading && !error && (
            <div className="text-center py-10 text-muted-foreground">
              <BarChart3 className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p>No schemes found for "{query}". Try different keywords.</p>
            </div>
          )}

          {!searched && (
            <div className="text-center py-10 text-muted-foreground">
              <IndianRupee className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p className="text-lg font-medium mb-1">Search Any Mutual Fund</p>
              <p className="text-sm">Real-time NAV data from AMFI — updated daily</p>
            </div>
          )}

          <div className="text-xs text-muted-foreground text-center">
            Data sourced from <a href="https://mfapi.in" target="_blank" rel="noopener noreferrer" className="text-teal-600 underline">mfapi.in</a> (AMFI public data). Past performance is not indicative of future returns. Not investment advice.
          </div>
        </div>
      </section>
    </div>
  )
}
