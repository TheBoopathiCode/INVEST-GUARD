"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Shield, AlertTriangle, Upload, X, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewReportPage() {
  const [formData, setFormData] = useState({
    platform_name: "",
    platform_url: "",
    report_type: "",
    description: "",
    rating: "",
    evidence_urls: [] as string[],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleEvidenceAdd = (url: string) => {
    if (url && !formData.evidence_urls.includes(url)) {
      setFormData((prev) => ({
        ...prev,
        evidence_urls: [...prev.evidence_urls, url],
      }))
    }
  }

  const handleEvidenceRemove = (url: string) => {
    setFormData((prev) => ({
      ...prev,
      evidence_urls: prev.evidence_urls.filter((u) => u !== url),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const supabase = createClient()

      // Get current user
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        throw new Error("You must be logged in to submit a report")
      }

      // Submit report
      const { error: submitError } = await supabase.from("user_reports").insert({
        user_id: user.id,
        platform_name: formData.platform_name,
        platform_url: formData.platform_url || null,
        report_type: formData.report_type,
        description: formData.description,
        rating: formData.rating ? Number.parseInt(formData.rating) : null,
        evidence_urls: formData.evidence_urls.length > 0 ? formData.evidence_urls : null,
        metadata: {
          submitted_via: "web_form",
          user_agent: navigator.userAgent,
        },
      })

      if (submitError) throw submitError

      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit report")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <CardTitle className="text-xl">Report Submitted Successfully</CardTitle>
            <CardDescription>Thank you for helping protect the investment community</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center mb-6">
              Your report has been submitted and will be reviewed by our team. We&apos;ll notify you of any updates.
            </p>
            <div className="flex gap-2">
              <Button asChild className="flex-1">
                <Link href="/reports">View My Reports</Link>
              </Button>
              <Button asChild variant="outline" className="flex-1 bg-transparent">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button asChild variant="ghost" size="sm">
            <Link href="/reports">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Reports
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-blue-600" />
            <span className="text-lg font-semibold">Submit New Report</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              Report a Platform
            </CardTitle>
            <CardDescription>
              Help protect other investors by reporting suspicious or fraudulent platforms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Platform Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Platform Information</h3>

                <div className="grid gap-2">
                  <Label htmlFor="platform_name">Platform Name *</Label>
                  <Input
                    id="platform_name"
                    placeholder="e.g., FakeTradeApp, ScamBroker"
                    required
                    value={formData.platform_name}
                    onChange={(e) => handleInputChange("platform_name", e.target.value)}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="platform_url">Platform URL (optional)</Label>
                  <Input
                    id="platform_url"
                    type="url"
                    placeholder="https://example.com"
                    value={formData.platform_url}
                    onChange={(e) => handleInputChange("platform_url", e.target.value)}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="report_type">Report Type *</Label>
                  <Select
                    value={formData.report_type}
                    onValueChange={(value) => handleInputChange("report_type", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="scam">🚨 Scam - Fraudulent platform</SelectItem>
                      <SelectItem value="suspicious">⚠️ Suspicious - Potential red flags</SelectItem>
                      <SelectItem value="legitimate">✅ Legitimate - Verified safe platform</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Report Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Report Details</h3>

                <div className="grid gap-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your experience, what happened, red flags you noticed, etc."
                    rows={4}
                    required
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Be specific about what happened, amounts involved, and any suspicious behavior
                  </p>
                </div>

                {formData.report_type && (
                  <div className="grid gap-2">
                    <Label htmlFor="rating">
                      {formData.report_type === "scam"
                        ? "Severity Rating"
                        : formData.report_type === "suspicious"
                          ? "Suspicion Level"
                          : "Trust Rating"}{" "}
                      (1-5)
                    </Label>
                    <Select value={formData.rating} onValueChange={(value) => handleInputChange("rating", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select rating" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 - {formData.report_type === "legitimate" ? "Poor" : "Low"}</SelectItem>
                        <SelectItem value="2">
                          2 - {formData.report_type === "legitimate" ? "Fair" : "Moderate"}
                        </SelectItem>
                        <SelectItem value="3">
                          3 - {formData.report_type === "legitimate" ? "Good" : "Concerning"}
                        </SelectItem>
                        <SelectItem value="4">
                          4 - {formData.report_type === "legitimate" ? "Very Good" : "High"}
                        </SelectItem>
                        <SelectItem value="5">
                          5 - {formData.report_type === "legitimate" ? "Excellent" : "Critical"}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              {/* Evidence */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Evidence (Optional)</h3>
                <p className="text-sm text-muted-foreground">
                  Add URLs to screenshots, documents, or other evidence that supports your report
                </p>

                <div className="flex gap-2">
                  <Input
                    placeholder="https://example.com/screenshot.jpg"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        handleEvidenceAdd((e.target as HTMLInputElement).value)
                        ;(e.target as HTMLInputElement).value = ""
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={(e) => {
                      const input = e.currentTarget.previousElementSibling as HTMLInputElement
                      handleEvidenceAdd(input.value)
                      input.value = ""
                    }}
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>

                {formData.evidence_urls.length > 0 && (
                  <div className="space-y-2">
                    <Label>Evidence Files:</Label>
                    <div className="flex flex-wrap gap-2">
                      {formData.evidence_urls.map((url, index) => (
                        <Badge key={index} variant="outline" className="pr-1">
                          <span className="truncate max-w-[200px]">{url}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-4 w-4 p-0 ml-1"
                            onClick={() => handleEvidenceRemove(url)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Error Display */}
              {error && (
                <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                  <AlertTriangle className="h-4 w-4" />
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <div className="flex gap-2 pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting || !formData.platform_name || !formData.report_type || !formData.description}
                >
                  {isSubmitting ? "Submitting..." : "Submit Report"}
                </Button>
                <Button asChild type="button" variant="outline">
                  <Link href="/reports">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Guidelines */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Reporting Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• Be honest and accurate in your reports</li>
              <li>• Provide as much detail as possible</li>
              <li>• Include evidence when available (screenshots, URLs, etc.)</li>
              <li>• Don&apos;t submit false or malicious reports</li>
              <li>• Reports are reviewed by our team before publication</li>
              <li>• Your identity is kept confidential</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
