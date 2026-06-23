"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { IpoCard } from "@/components/ipo-card"
import { SebiDisclaimer } from "@/components/sebi-disclaimer"
import { Loader2, Flame, Timer, CheckCircle, TrendingUp, RefreshCw } from "lucide-react"
import type { IpoData } from "@/lib/data/ipo-data"
import type { Metadata } from "next"

export default function IpoPage() {
  const [ipos, setIpos] = useState<{ UPCOMING: IpoData[]; OPEN: IpoData[]; LISTED: IpoData[] }>({
    UPCOMING: [],
    OPEN: [],
    LISTED: [],
  })
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<string>("")

  const fetchIpos = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/ipo")
      const data = await res.json()
      const all: IpoData[] = data.ipos || []
      setIpos({
        UPCOMING: all.filter((i) => i.status === "UPCOMING"),
        OPEN: all.filter((i) => i.status === "OPEN"),
        LISTED: all.filter((i) => i.status === "LISTED"),
      })
      setLastUpdated(new Date().toLocaleTimeString("en-IN"))
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchIpos() }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/50 to-background">
      {/* Hero */}
      <section className="py-12 px-4 border-b">
        <div className="container mx-auto max-w-5xl text-center">
          <Badge variant="secondary" className="mb-4 gap-1 bg-orange-100 text-orange-800">
            <Flame className="h-3 w-3" />
            Live IPO Tracker
          </Badge>
          <h1 className="text-4xl font-bold mb-3">
            IPO Siren —{" "}
            <span className="text-orange-600">Track Every IPO</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-time IPO subscription data, GMP, upcoming issues, and listing performance. All data is factual from
            NSE/BSE public sources. No investment opinions.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
            <div className="flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-full">
              <Flame className="h-3.5 w-3.5" />
              {ipos.OPEN.length} Open Now
            </div>
            <div className="flex items-center gap-1.5 bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full">
              <Timer className="h-3.5 w-3.5" />
              {ipos.UPCOMING.length} Upcoming
            </div>
            <div className="flex items-center gap-1.5 bg-purple-100 text-purple-800 px-3 py-1.5 rounded-full">
              <TrendingUp className="h-3.5 w-3.5" />
              {ipos.LISTED.length} Recently Listed
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="container mx-auto max-w-5xl">
          <SebiDisclaimer variant="banner" className="mb-6" />

          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-muted-foreground">
              {lastUpdated && `Last updated: ${lastUpdated}`}
            </p>
            <Button variant="outline" size="sm" onClick={fetchIpos} disabled={loading}>
              <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-orange-600 mb-3" />
              <p className="text-muted-foreground">Loading IPO data...</p>
            </div>
          ) : (
            <Tabs defaultValue="open" id="ipo-tabs">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="open" id="tab-open-ipos">
                  <Flame className="h-3.5 w-3.5 mr-1.5" />
                  Open ({ipos.OPEN.length})
                </TabsTrigger>
                <TabsTrigger value="upcoming" id="tab-upcoming-ipos">
                  <Timer className="h-3.5 w-3.5 mr-1.5" />
                  Upcoming ({ipos.UPCOMING.length})
                </TabsTrigger>
                <TabsTrigger value="listed" id="tab-listed-ipos">
                  <TrendingUp className="h-3.5 w-3.5 mr-1.5" />
                  Listed ({ipos.LISTED.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="open" className="mt-6 space-y-4">
                {ipos.OPEN.length === 0 ? (
                  <p className="text-center text-muted-foreground py-10">No IPOs currently open. Check back soon.</p>
                ) : (
                  ipos.OPEN.map((ipo) => <IpoCard key={ipo.id} ipo={ipo} />)
                )}
              </TabsContent>

              <TabsContent value="upcoming" className="mt-6 space-y-4">
                {ipos.UPCOMING.length === 0 ? (
                  <p className="text-center text-muted-foreground py-10">No upcoming IPOs at this time.</p>
                ) : (
                  ipos.UPCOMING.map((ipo) => <IpoCard key={ipo.id} ipo={ipo} />)
                )}
              </TabsContent>

              <TabsContent value="listed" className="mt-6 space-y-4">
                {ipos.LISTED.length === 0 ? (
                  <p className="text-center text-muted-foreground py-10">No recently listed IPOs.</p>
                ) : (
                  ipos.LISTED.map((ipo) => <IpoCard key={ipo.id} ipo={ipo} />)
                )}
              </TabsContent>
            </Tabs>
          )}

          <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-700">
            ⚠️ <strong>Disclaimer:</strong> IPO subscription figures are indicative. GMP (Grey Market Premium) data is
            unregulated and unofficial. Apply to IPOs only through SEBI-registered channels (your bank/broker). This
            platform does not endorse any IPO. Verify all details at{" "}
            <a href="https://www.nseindia.com/market-data/all-upcoming-issues-ipo" target="_blank" rel="noopener noreferrer" className="underline">
              nseindia.com
            </a>{" "}
            or{" "}
            <a href="https://www.bseindia.com/markets/publicIssues/ipo_forthcoming.aspx" target="_blank" rel="noopener noreferrer" className="underline">
              bseindia.com
            </a>.
          </div>
        </div>
      </section>
    </div>
  )
}
