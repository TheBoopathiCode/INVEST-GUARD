import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Search, Users, BookOpen, AlertTriangle, CheckCircle, Globe, Smartphone } from "lucide-react"
import Link from "next/link"
import { ScamScanner } from "@/components/scam-scanner"
import { StatsSection } from "@/components/stats-section"
import { LanguageSelector } from "@/components/language-selector"

export default function HomePage() {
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
            <Link href="#scanner" className="text-muted-foreground hover:text-foreground transition-colors">
              Scanner
            </Link>
            <Link href="/crypto-guard" className="text-muted-foreground hover:text-foreground transition-colors">
              Crypto Analysis
            </Link>
            <Link href="#education" className="text-muted-foreground hover:text-foreground transition-colors">
              Learn
            </Link>
            <Link href="#reports" className="text-muted-foreground hover:text-foreground transition-colors">
              Reports
            </Link>
            <LanguageSelector />
            <Button asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            Protecting Indian Investors Since 2024
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Detect & Prevent <span className="text-blue-600">Investment Scams</span> Before You Lose Money
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Real-time scam detection powered by AI, community reports, and official SEBI data. Protect yourself from
            fake trading apps and fraudulent investment platforms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" asChild>
              <Link href="#scanner">Scan Platform Now</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#education">Learn to Protect Yourself</Link>
            </Button>
          </div>

          {/* Quick Stats */}
          <StatsSection />
        </div>
      </section>

      {/* Scam Scanner Section */}
      <section id="scanner" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Real-Time Scam Scanner</h2>
            <p className="text-muted-foreground text-lg">
              Enter any website URL or app name to check if it's safe to invest
            </p>
          </div>
          <ScamScanner />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How InvestGuard Protects You</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Multiple layers of protection using cutting-edge technology and community intelligence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <Search className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle>Real-Time Scanning</CardTitle>
                <CardDescription>
                  Instantly check websites and apps against threat databases and AI models
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Google Safe Browsing integration</li>
                  <li>• Machine learning risk assessment</li>
                  <li>• Live threat intelligence feeds</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <CheckCircle className="h-10 w-10 text-green-600 mb-2" />
                <CardTitle>SEBI Verification</CardTitle>
                <CardDescription>
                  Cross-check platforms against official SEBI and NSE registered brokers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Official SEBI registry lookup</li>
                  <li>• NSE/BSE member verification</li>
                  <li>• License status checking</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <Users className="h-10 w-10 text-purple-600 mb-2" />
                <CardTitle>Community Reports</CardTitle>
                <CardDescription>Crowdsourced intelligence from real users who've encountered scams</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• User-submitted scam reports</li>
                  <li>• Verified victim testimonials</li>
                  <li>• Real-time threat alerts</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <BookOpen className="h-10 w-10 text-orange-600 mb-2" />
                <CardTitle>Educational Resources</CardTitle>
                <CardDescription>
                  Learn to identify red flags and protect yourself from investment fraud
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Multi-language guides</li>
                  <li>• Video tutorials</li>
                  <li>• Senior-friendly content</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <Globe className="h-10 w-10 text-teal-600 mb-2" />
                <CardTitle>Browser Extension</CardTitle>
                <CardDescription>Get real-time warnings while browsing investment platforms</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Chrome & Firefox support</li>
                  <li>• Instant risk notifications</li>
                  <li>• Lightweight & fast</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <Smartphone className="h-10 w-10 text-indigo-600 mb-2" />
                <CardTitle>Mobile Protection</CardTitle>
                <CardDescription>Scan apps before downloading and get alerts about malicious platforms</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• App store integration</li>
                  <li>• SMS/Push notifications</li>
                  <li>• Offline threat database</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Warning Section */}
      <section className="py-16 px-4 bg-red-50 dark:bg-red-950/20">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-start gap-4 p-6 bg-card border-l-4 border-red-500 rounded-lg">
            <AlertTriangle className="h-8 w-8 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2">Recent Scam Alert</h3>
              <p className="text-muted-foreground mb-4">
                Multiple fake trading apps are targeting Indian investors with promises of 50% monthly returns. These
                apps show fake profits but prevent withdrawals. Over ₹25 crores lost in the past month.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="destructive">FakeTradePro</Badge>
                <Badge variant="destructive">CryptoScamApp</Badge>
                <Badge variant="destructive">QuickProfitInvest</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">Start Protecting Yourself Today</h2>
          <p className="text-blue-100 text-lg mb-8">
            Join thousands of investors who use InvestGuard to verify platforms before investing
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/sign-up">Create Free Account</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
              asChild
            >
              <Link href="#scanner">Try Scanner Now</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-muted/30 border-t">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-6 w-6 text-blue-600" />
                <span className="text-lg font-semibold">InvestGuard</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Protecting Indian investors from online fraud through technology and community intelligence.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Features</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>
                  <Link href="#scanner" className="hover:text-foreground">
                    Scam Scanner
                  </Link>
                </li>
                <li>
                  <Link href="#education" className="hover:text-foreground">
                    Education
                  </Link>
                </li>
                <li>
                  <Link href="#reports" className="hover:text-foreground">
                    Report Scam
                  </Link>
                </li>
                <li>
                  <Link href="/browser-extension" className="hover:text-foreground">
                    Browser Extension
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Resources</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>
                  <Link href="/help" className="hover:text-foreground">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/api" className="hover:text-foreground">
                    API Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-foreground">
                    Security Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>
                  <Link href="/privacy" className="hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/disclaimer" className="hover:text-foreground">
                    Disclaimer
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 InvestGuard. All rights reserved. Not affiliated with SEBI or any government agency.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
