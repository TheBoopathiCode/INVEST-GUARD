import { notFound } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Clock, User, Share2 } from "lucide-react"
import Link from "next/link"

const guides = {
  1: {
    title: "How to Spot Fake Trading Apps",
    description: "Learn the warning signs of fraudulent investment platforms",
    category: "Trading",
    readTime: "5 min",
    difficulty: "Beginner",
    author: "InvestGuard Team",
    lastUpdated: "2024-01-15",
    content: `
# How to Spot Fake Trading Apps

Investment scams through fake trading apps have become increasingly sophisticated. Here's how to protect yourself:

## Key Warning Signs

### 1. Unverified App Stores
- Apps not available on Google Play Store or Apple App Store
- Downloaded from unknown websites or third-party stores
- APK files shared through messaging apps

### 2. Unrealistic Promises
- Guaranteed returns of 20%+ per month
- "Risk-free" investment opportunities
- Claims of exclusive access to special markets

### 3. Poor App Quality
- Spelling mistakes and grammatical errors
- Unprofessional design and user interface
- Frequent crashes or technical issues

### 4. Suspicious Registration Process
- No KYC (Know Your Customer) verification
- Requests for banking passwords or PINs
- Immediate access without proper documentation

## Verification Steps

### Before Installing Any Trading App:

1. **Check SEBI Registration**
   - Visit SEBI's official website
   - Search for the broker in the registered intermediaries list
   - Verify the registration number and validity

2. **Research the Company**
   - Look for physical office addresses
   - Check company registration details
   - Read reviews from multiple sources

3. **Test with Small Amounts**
   - Start with minimal investment
   - Test withdrawal process
   - Monitor for any red flags

## Red Flags During Usage

- Difficulty in withdrawing funds
- Pressure to invest more money
- Fake profit displays
- Requests for additional fees for withdrawals

## What to Do If You Suspect a Scam

1. Stop all transactions immediately
2. Document all communications and transactions
3. Report to local cybercrime authorities
4. File a complaint with SEBI
5. Warn others in your network

Remember: If something seems too good to be true, it probably is. Always verify before you invest.
    `,
  },
  2: {
    title: "SEBI Registration Verification",
    description: "Step-by-step guide to verify if a broker is SEBI registered",
    category: "Verification",
    readTime: "3 min",
    difficulty: "Beginner",
    author: "InvestGuard Team",
    lastUpdated: "2024-01-10",
    content: `
# SEBI Registration Verification Guide

Before investing with any broker or advisor, always verify their SEBI registration. Here's how:

## Step-by-Step Verification Process

### 1. Visit SEBI's Official Website
- Go to www.sebi.gov.in
- Navigate to "Intermediaries" section
- Click on "Search Database"

### 2. Search Methods
You can search using:
- Registration number
- Name of the intermediary
- PAN number
- Location

### 3. Verify Details
Check the following information:
- Registration validity period
- Type of registration (broker, advisor, etc.)
- Current status (active/suspended)
- Registered address

### 4. Cross-Check Information
- Compare website details with SEBI records
- Verify contact information
- Check for any regulatory actions

## Types of SEBI Registrations

### Stock Brokers
- Can facilitate buying/selling of securities
- Must have valid registration certificate
- Subject to SEBI regulations

### Investment Advisors
- Provide investment advice for a fee
- Must disclose conflicts of interest
- Cannot guarantee returns

### Portfolio Managers
- Manage client portfolios
- Higher minimum investment requirements
- Stricter regulatory oversight

## Warning Signs of Fake Registration

- Registration number doesn't exist in SEBI database
- Expired registration certificates
- Mismatched company names or addresses
- Claims of "SEBI approval" without proper registration

## Additional Verification Tips

1. **Check Multiple Sources**
   - NSE/BSE member lists
   - Depositories participant lists
   - Industry association memberships

2. **Verify Physical Presence**
   - Visit registered office if possible
   - Check for proper business setup
   - Verify contact details

3. **Ask for Documentation**
   - Request registration certificates
   - Ask for compliance officer details
   - Get written terms and conditions

Remember: SEBI registration is mandatory for all legitimate investment intermediaries in India.
    `,
  },
  3: {
    title: "Cryptocurrency Scam Prevention",
    description: "Protect yourself from crypto investment frauds",
    category: "Cryptocurrency",
    readTime: "7 min",
    difficulty: "Intermediate",
    author: "InvestGuard Team",
    lastUpdated: "2024-01-20",
    content: `
# Cryptocurrency Scam Prevention Guide

Cryptocurrency scams are on the rise in India. Here's how to protect yourself:

## Common Crypto Scam Types

### 1. Fake Exchanges
- Mimic legitimate exchanges like Binance or Coinbase
- Offer unrealistic trading bonuses
- Disappear with user funds

### 2. Ponzi Schemes
- Promise guaranteed returns
- Use new investor money to pay earlier investors
- Eventually collapse when new investments stop

### 3. Fake ICOs/Token Sales
- Create fake cryptocurrency projects
- Collect investments for non-existent tokens
- Disappear after fundraising

### 4. Social Media Scams
- Fake celebrity endorsements
- "Get rich quick" schemes
- Fake giveaways and airdrops

## How to Identify Legitimate Crypto Platforms

### 1. Regulatory Compliance
- Check if the exchange is registered with local authorities
- Look for compliance with international standards
- Verify KYC/AML procedures

### 2. Security Measures
- Two-factor authentication (2FA)
- Cold storage for funds
- Regular security audits
- Insurance coverage

### 3. Transparency
- Clear fee structure
- Regular financial reports
- Open source code (where applicable)
- Active community and development

## Red Flags to Avoid

### Immediate Red Flags:
- Guaranteed profits or returns
- Pressure to invest quickly
- Requests for private keys or passwords
- Unregistered or unlicensed operations

### Technical Red Flags:
- Poor website security (no HTTPS)
- Fake team members or advisors
- Plagiarized whitepapers
- No clear use case for the token

## Best Practices for Crypto Safety

### 1. Research Thoroughly
- Read whitepapers carefully
- Check team backgrounds
- Look for independent reviews
- Verify partnerships and endorsements

### 2. Use Reputable Exchanges
- Stick to well-known, regulated exchanges
- Check trading volumes and liquidity
- Read user reviews and experiences
- Verify customer support responsiveness

### 3. Secure Your Investments
- Use hardware wallets for large amounts
- Never share private keys
- Enable all security features
- Keep software updated

### 4. Start Small
- Begin with small investments
- Test withdrawal processes
- Gradually increase exposure
- Diversify across platforms

## What to Do If You're Scammed

1. **Immediate Actions**
   - Stop all transactions
   - Change all passwords
   - Document everything
   - Contact your bank

2. **Report the Scam**
   - File police complaint
   - Report to cybercrime authorities
   - Contact relevant regulatory bodies
   - Warn others on social media

3. **Recovery Attempts**
   - Contact the platform (if still operational)
   - Seek legal advice
   - Join victim groups for collective action
   - Monitor blockchain for fund movements

## Legal Status in India

- Cryptocurrency trading is legal but unregulated
- No specific investor protection laws
- Banks cannot provide services to crypto businesses
- Tax implications apply to crypto gains

Stay informed about changing regulations and always prioritize security over potential profits.
    `,
  },
}

interface GuidePageProps {
  params: {
    id: string
  }
}

export default function GuidePage({ params }: GuidePageProps) {
  const guide = guides[params.id as keyof typeof guides]

  if (!guide) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <Link href="/education">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Education
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader className="pb-6">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="secondary">{guide.category}</Badge>
              <Badge variant="outline">{guide.difficulty}</Badge>
            </div>
            <CardTitle className="text-3xl font-bold mb-2">{guide.title}</CardTitle>
            <CardDescription className="text-lg">{guide.description}</CardDescription>

            <div className="flex items-center gap-6 text-sm text-gray-500 mt-4">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {guide.readTime}
              </div>
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {guide.author}
              </div>
              <div>Updated: {new Date(guide.lastUpdated).toLocaleDateString()}</div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="flex justify-end mb-6">
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share Guide
              </Button>
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-wrap">{guide.content}</div>
            </div>
          </CardContent>
        </Card>

        {/* Related Guides */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Related Guides</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {Object.entries(guides)
              .filter(([id]) => id !== params.id)
              .slice(0, 2)
              .map(([id, relatedGuide]) => (
                <Card key={id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{relatedGuide.category}</Badge>
                      <span className="text-sm text-gray-500">{relatedGuide.readTime}</span>
                    </div>
                    <CardTitle className="text-lg">{relatedGuide.title}</CardTitle>
                    <CardDescription>{relatedGuide.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={`/education/guides/${id}`}>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Read Guide
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
