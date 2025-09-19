import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield } from "lucide-react"
import Link from "next/link"
import { UserNav } from "@/components/user-nav"
import { ScamScanner } from "@/components/scam-scanner"

export default async function ScannerPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-foreground">InvestGuard</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
              Dashboard
            </Link>
            <Link href="/scanner" className="text-foreground font-medium">
              Scanner
            </Link>
            <Link href="/reports" className="text-muted-foreground hover:text-foreground transition-colors">
              My Reports
            </Link>
            <Link href="/education" className="text-muted-foreground hover:text-foreground transition-colors">
              Learn
            </Link>
            <UserNav user={data.user} profile={profile} />
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Investment Platform Scanner</h1>
          <p className="text-muted-foreground">
            Scan any investment platform, trading app, or crypto exchange to check for scam indicators and verify
            legitimacy.
          </p>
        </div>

        {/* Scanner Component */}
        <div className="max-w-4xl mx-auto">
          <ScamScanner />
        </div>

        {/* Information Cards */}
        <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
              <CardDescription>Our multi-layered scanning process</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• SEBI registration verification</li>
                <li>• Domain and SSL certificate analysis</li>
                <li>• Community reports and ratings</li>
                <li>• Content pattern detection</li>
                <li>• Safe browsing database checks</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>What We Check</CardTitle>
              <CardDescription>Comprehensive security analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Regulatory compliance status</li>
                <li>• Website security indicators</li>
                <li>• User reviews and complaints</li>
                <li>• Suspicious content patterns</li>
                <li>• Known scam databases</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
