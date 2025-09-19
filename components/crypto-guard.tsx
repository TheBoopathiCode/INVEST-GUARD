'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Loader2, Shield, AlertTriangle, CheckCircle, XCircle, ExternalLink } from 'lucide-react'

interface CryptoGuardResult {
  wallet_score: number
  contract_check: string
  link_check: string
  final_status: string
  warnings: string[]
  recommendations: string[]
  detailed_analysis: {
    wallet_analysis: any
    contract_analysis: any
    link_analysis: any
  }
  trust_score: number
}

export default function CryptoGuard() {
  const [wallet, setWallet] = useState('')
  const [contract, setContract] = useState('')
  const [link, setLink] = useState('')
  const [token, setToken] = useState('')
  const [amount, setAmount] = useState('')
  const [network, setNetwork] = useState('ethereum')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CryptoGuardResult | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('/api/crypto-guard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          wallet: wallet || undefined,
          contract: contract || undefined,
          link: link || undefined,
          token: token || undefined,
          amount: amount || undefined,
          network
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze')
      }

      setResult(data.crypto_guard_result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'SAFE':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'RISKY':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'SCAM':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Shield className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'SAFE':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'RISKY':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'SCAM':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getTrustScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    if (score >= 40) return 'text-orange-600'
    return 'text-red-600'
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Shield className="h-8 w-8 text-blue-600" />
          Crypto Security Analysis
        </h1>
        <p className="text-gray-600">
          Advanced threat detection and risk assessment for cryptocurrency transactions
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Analyze Wallet, Contract, or Link</CardTitle>
          <CardDescription>
            Enter any combination of wallet address, smart contract, or suspicious link for comprehensive security analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="wallet" className="text-sm font-medium">
                  Wallet Address (optional)
                </label>
                <Input
                  id="wallet"
                  type="text"
                  placeholder="0x1234..."
                  value={wallet}
                  onChange={(e) => setWallet(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contract" className="text-sm font-medium">
                  Smart Contract (optional)
                </label>
                <Input
                  id="contract"
                  type="text"
                  placeholder="0xabcd..."
                  value={contract}
                  onChange={(e) => setContract(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="link" className="text-sm font-medium">
                Suspicious Link (optional)
              </label>
              <Input
                id="link"
                type="url"
                placeholder="https://suspicious-site.com"
                value={link}
                onChange={(e) => setLink(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label htmlFor="token" className="text-sm font-medium">
                  Token Symbol
                </label>
                <Input
                  id="token"
                  type="text"
                  placeholder="USDT, ETH, BTC..."
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="amount" className="text-sm font-medium">
                  Amount
                </label>
                <Input
                  id="amount"
                  type="text"
                  placeholder="1000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="network" className="text-sm font-medium">
                  Network
                </label>
                <select
                  id="network"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={network}
                  onChange={(e) => setNetwork(e.target.value)}
                >
                  <option value="ethereum">Ethereum</option>
                  <option value="bsc">BSC</option>
                  <option value="polygon">Polygon</option>
                  <option value="arbitrum">Arbitrum</option>
                </select>
              </div>
            </div>

            <Button type="submit" disabled={loading || (!wallet && !contract && !link)} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Shield className="mr-2 h-4 w-4" />
                  Perform Security Analysis
                </>
              )}
            </Button>
          </form>

          {error && (
            <Alert className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                {getStatusIcon(result.final_status)}
                Analysis Results
              </CardTitle>
              <Badge className={`${getStatusColor(result.final_status)} font-semibold`}>
                {result.final_status}
              </Badge>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                Trust Score: <span className={`font-semibold ${getTrustScoreColor(result.trust_score)}`}>
                  {result.trust_score}/100
                </span>
              </div>
              {result.wallet_score > 0 && (
                <div className="text-sm text-gray-600">
                  Wallet Score: <span className={`font-semibold ${getTrustScoreColor(result.wallet_score)}`}>
                    {result.wallet_score}/100
                  </span>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="warnings">Warnings</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Wallet Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {result.wallet_score > 0 ? `${result.wallet_score}/100` : 'N/A'}
                      </div>
                      <p className="text-xs text-gray-600">
                        {result.wallet_score > 0 ? 'Wallet reputation score' : 'No wallet analyzed'}
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Contract Check</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {result.contract_check}
                      </div>
                      <p className="text-xs text-gray-600">
                        {result.contract_check === 'UNKNOWN' ? 'No contract analyzed' : 'Contract safety level'}
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Link Check</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {result.link_check}
                      </div>
                      <p className="text-xs text-gray-600">
                        {result.link_check === 'SAFE' && !result.detailed_analysis.link_analysis ? 'No link analyzed' : 'Link safety status'}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold">Recommendations</h3>
                  {result.recommendations.map((rec, index) => (
                    <Alert key={index}>
                      <AlertDescription>{rec}</AlertDescription>
                    </Alert>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="warnings" className="space-y-4">
                {result.warnings.length > 0 ? (
                  result.warnings.map((warning, index) => (
                    <Alert key={index}>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>{warning}</AlertDescription>
                    </Alert>
                  ))
                ) : (
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>No warnings detected</AlertDescription>
                  </Alert>
                )}
              </TabsContent>

              <TabsContent value="details" className="space-y-4">
                {result.detailed_analysis.wallet_analysis && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Wallet Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <pre className="text-sm bg-gray-100 p-3 rounded overflow-auto">
                        {JSON.stringify(result.detailed_analysis.wallet_analysis, null, 2)}
                      </pre>
                    </CardContent>
                  </Card>
                )}

                {result.detailed_analysis.contract_analysis && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Contract Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <pre className="text-sm bg-gray-100 p-3 rounded overflow-auto">
                        {JSON.stringify(result.detailed_analysis.contract_analysis, null, 2)}
                      </pre>
                    </CardContent>
                  </Card>
                )}

                {result.detailed_analysis.link_analysis && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Link Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <pre className="text-sm bg-gray-100 p-3 rounded overflow-auto">
                        {JSON.stringify(result.detailed_analysis.link_analysis, null, 2)}
                      </pre>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
