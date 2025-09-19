"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Shield, AlertTriangle, CheckCircle, ExternalLink, Clock } from "lucide-react"

interface ScanResult {
  url: string
  isLegitimate: boolean
  riskLevel: "low" | "medium" | "high" | "critical"
  riskScore: number
  checks: {
    sebiRegistered: boolean
    safeBrowsing: boolean
    communityReports: number
    domainAge: number
    sslValid: boolean
    whoisData: any
  }
  warnings: string[]
  recommendations: string[]
  sources: string[]
  cached?: boolean
  scannedAt?: string
}

export function ScamScanner() {
  const [url, setUrl] = useState("")
  const [isScanning, setIsScanning] = useState(false)
  const [result, setResult] = useState<ScanResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleScan = async () => {
    if (!url.trim()) return

    setIsScanning(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: url.trim() }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Scan failed")
      }

      const scanResult = await response.json()
      setResult(scanResult)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred during scanning")
    } finally {
      setIsScanning(false)
    }
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low":
        return "text-green-600 bg-green-50 border-green-200"
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "high":
        return "text-orange-600 bg-orange-50 border-orange-200"
      case "critical":
        return "text-red-600 bg-red-50 border-red-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "low":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "medium":
        return <Shield className="h-5 w-5 text-yellow-600" />
      case "high":
        return <AlertTriangle className="h-5 w-5 text-orange-600" />
      case "critical":
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      default:
        return <Shield className="h-5 w-5 text-gray-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Scanner Input */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Platform Scanner
          </CardTitle>
          <CardDescription>Enter a website URL or app name to check for scam indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="https://example.com or App Name"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleScan()}
              className="flex-1"
            />
            <Button onClick={handleScan} disabled={isScanning || !url.trim()}>
              {isScanning ? "Scanning..." : "Scan"}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Try: zerodha.com, upstox.com, or any suspicious platform URL
          </p>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="h-5 w-5" />
              <span className="font-medium">Scan Error</span>
            </div>
            <p className="text-red-600 mt-1">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Scan Results */}
      {result && (
        <Card className={`border-2 ${getRiskColor(result.riskLevel)}`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                {getRiskIcon(result.riskLevel)}
                Scan Results for {result.url}
                {result.cached && (
                  <Badge variant="outline" className="ml-2">
                    <Clock className="h-3 w-3 mr-1" />
                    Cached
                  </Badge>
                )}
              </CardTitle>
              <Badge variant={result.isLegitimate ? "default" : "destructive"}>
                {result.isLegitimate ? "Legitimate" : "Suspicious"}
              </Badge>
            </div>
            <CardDescription>
              Risk Score: {result.riskScore}/100 | Risk Level: {result.riskLevel.toUpperCase()}
              {result.scannedAt && (
                <span className="ml-2 text-xs">• Scanned: {new Date(result.scannedAt).toLocaleString()}</span>
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Security Checks */}
            <div>
              <h4 className="font-semibold mb-2">Security Checks</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-2">
                  {result.checks.sebiRegistered ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  )}
                  SEBI Registered: {result.checks.sebiRegistered ? "Yes" : "No"}
                </div>
                <div className="flex items-center gap-2">
                  {result.checks.safeBrowsing ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  )}
                  Safe Browsing: {result.checks.safeBrowsing ? "Clean" : "Flagged"}
                </div>
                <div className="flex items-center gap-2">
                  {result.checks.communityReports === 0 ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  )}
                  Community Reports: {result.checks.communityReports}
                </div>
                <div className="flex items-center gap-2">
                  {result.checks.domainAge > 365 ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                  )}
                  Domain Age: {result.checks.domainAge} days
                </div>
                <div className="flex items-center gap-2">
                  {result.checks.sslValid ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                  )}
                  SSL Certificate: {result.checks.sslValid ? "Valid" : "Invalid"}
                </div>
              </div>
            </div>

            {/* Data Sources */}
            <div>
              <h4 className="font-semibold mb-2">Data Sources</h4>
              <div className="flex flex-wrap gap-1">
                {result.sources.map((source, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {source}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Warnings */}
            {result.warnings.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2 text-red-600">⚠️ Warnings</h4>
                <ul className="text-sm space-y-1">
                  {result.warnings.map((warning, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      {warning}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommendations */}
            <div>
              <h4 className="font-semibold mb-2">💡 Recommendations</h4>
              <ul className="text-sm space-y-1">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" asChild>
                <a
                  href={`https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  Verify SEBI Registration
                </a>
              </Button>
              {!result.isLegitimate && (
                <Button variant="destructive" size="sm">
                  Report This Platform
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
