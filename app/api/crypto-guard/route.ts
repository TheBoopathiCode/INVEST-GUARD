import { NextRequest, NextResponse } from 'next/server'

export interface CryptoGuardRequest {
  wallet?: string
  token?: string
  contract?: string
  link?: string
  amount?: string
  network?: string
}

export interface CryptoGuardResult {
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
    simulation_result?: any
  }
  trust_score: number
}

export async function POST(request: NextRequest) {
  try {
    const body: CryptoGuardRequest = await request.json()
    const { wallet, token, contract, link, amount, network = 'ethereum' } = body

    if (!wallet && !contract && !link) {
      return NextResponse.json(
        { error: 'At least one of wallet, contract, or link must be provided' },
        { status: 400 }
      )
    }

    console.log(`[CryptoGuard] Analyzing: ${JSON.stringify(body)}`)

    // Generate unique token for n8n webhook
    const crcToken = generateCRCToken(body)
    
    // Call n8n webhook for enhanced analysis
    const n8nResult = await callN8nWebhook({
      ...body,
      crc_token: crcToken,
      timestamp: Date.now()
    })

    // Perform local analysis as fallback/backup
    const [walletAnalysis, contractAnalysis, linkAnalysis] = await Promise.all([
      wallet ? analyzeWallet(wallet, network) : Promise.resolve(null),
      contract ? analyzeContract(contract, network) : Promise.resolve(null),
      link ? analyzeLink(link) : Promise.resolve(null),
    ])

    // Merge n8n results with local analysis
    const enhancedResult = mergeN8nWithLocalAnalysis({
      n8nResult,
      walletAnalysis,
      contractAnalysis,
      linkAnalysis,
      request: body
    })

    // Store result in database for tracking
    await storeCryptoGuardResult(body, enhancedResult)

    return NextResponse.json({
      success: true,
      crypto_guard_result: enhancedResult,
      n8n_webhook_used: !!n8nResult,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('CryptoGuard API error:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

// Wallet Analysis Function
async function analyzeWallet(wallet: string, network: string) {
  try {
    // Get wallet transaction history
    const txHistory = await getWalletTransactionHistory(wallet, network)
    
    // Analyze wallet patterns
    const patterns = analyzeWalletPatterns(txHistory)
    
    // Check wallet reputation
    const reputation = await checkWalletReputation(wallet)
    
    // Calculate wallet score
    const walletScore = calculateWalletScore(patterns, reputation, txHistory)
    
    return {
      address: wallet,
      score: walletScore,
      patterns,
      reputation,
      transaction_count: txHistory.length,
      first_seen: txHistory[0]?.timestamp,
      last_activity: txHistory[txHistory.length - 1]?.timestamp,
      risk_indicators: patterns.risk_indicators
    }
  } catch (error) {
    console.error('Wallet analysis error:', error)
    return {
      address: wallet,
      score: 0,
      error: 'Failed to analyze wallet',
      patterns: null,
      reputation: null
    }
  }
}

// Contract Analysis Function
async function analyzeContract(contract: string, network: string) {
  try {
    // Get contract source code and verification status
    const contractData = await getContractData(contract, network)
    
    // Analyze contract code for scam patterns
    const codeAnalysis = analyzeContractCode(contractData.source_code)
    
    // Check contract reputation
    const reputation = await checkContractReputation(contract)
    
    // Simulate transaction (if possible)
    const simulation = await simulateContractTransaction(contract, network)
    
    return {
      address: contract,
      verified: contractData.verified,
      code_analysis: codeAnalysis,
      reputation,
      simulation,
      risk_level: codeAnalysis.risk_level,
      scam_indicators: codeAnalysis.scam_indicators
    }
  } catch (error) {
    console.error('Contract analysis error:', error)
    return {
      address: contract,
      score: 0,
      error: 'Failed to analyze contract',
      verified: false
    }
  }
}

// Link Analysis Function
async function analyzeLink(link: string) {
  try {
    // Check against phishing databases
    const phishingCheck = await checkPhishingDatabases(link)
    
    // Analyze URL patterns
    const urlAnalysis = analyzeUrlPatterns(link)
    
    // AI-powered content analysis (if accessible)
    const contentAnalysis = await analyzeLinkContent(link)
    
    return {
      url: link,
      phishing_check: phishingCheck,
      url_analysis: urlAnalysis,
      content_analysis: contentAnalysis,
      risk_level: Math.max(phishingCheck.risk, urlAnalysis.risk, contentAnalysis.risk),
      threats_detected: [
        ...phishingCheck.threats,
        ...urlAnalysis.threats,
        ...contentAnalysis.threats
      ]
    }
  } catch (error) {
    console.error('Link analysis error:', error)
    return {
      url: link,
      error: 'Failed to analyze link',
      risk_level: 50 // Default medium risk if analysis fails
    }
  }
}

// Helper Functions
async function getWalletTransactionHistory(wallet: string, network: string) {
  // Mock implementation - replace with actual blockchain API calls
  const mockTxs = [
    { timestamp: Date.now() - 86400000, type: 'receive', amount: '1000', token: 'USDT' },
    { timestamp: Date.now() - 172800000, type: 'send', amount: '500', token: 'USDT' }
  ]
  return mockTxs
}

function analyzeWalletPatterns(txHistory: any[]) {
  const patterns = {
    is_new_wallet: txHistory.length < 10,
    has_outgoing_txs: txHistory.some(tx => tx.type === 'send'),
    has_incoming_txs: txHistory.some(tx => tx.type === 'receive'),
    avg_tx_frequency: txHistory.length / 30, // per day
    risk_indicators: []
  }

  // Check for rug pull patterns
  if (patterns.has_incoming_txs && !patterns.has_outgoing_txs) {
    patterns.risk_indicators.push('Only receives funds, never sends (possible rug pull)')
  }

  if (patterns.is_new_wallet) {
    patterns.risk_indicators.push('Very new wallet with limited transaction history')
  }

  return patterns
}

async function checkWalletReputation(wallet: string) {
  // Mock implementation - replace with actual reputation API calls
  return {
    trust_score: 70,
    reports: 0,
    verified: false,
    source: 'Mock Reputation Check'
  }
}

function calculateWalletScore(patterns: any, reputation: any, txHistory: any[]) {
  let score = 100

  // Deduct points for risk indicators
  score -= patterns.risk_indicators.length * 20
  score -= reputation.reports * 10
  score -= patterns.is_new_wallet ? 30 : 0

  return Math.max(0, Math.min(100, score))
}

async function getContractData(contract: string, network: string) {
  // Mock implementation - replace with actual contract API calls
  return {
    address: contract,
    verified: false,
    source_code: '// Mock contract code',
    creator: '0x0000000000000000000000000000000000000000'
  }
}

function analyzeContractCode(sourceCode: string) {
  const scamIndicators = []
  let riskLevel = 'low'

  // Check for common scam patterns
  if (sourceCode.includes('transferOwnership') && !sourceCode.includes('onlyOwner')) {
    scamIndicators.push('Unprotected ownership transfer')
    riskLevel = 'high'
  }

  if (sourceCode.includes('selfdestruct')) {
    scamIndicators.push('Contains selfdestruct function')
    riskLevel = 'critical'
  }

  if (sourceCode.includes('hidden') || sourceCode.includes('backdoor')) {
    scamIndicators.push('Suspicious code patterns detected')
    riskLevel = 'critical'
  }

  return {
    risk_level: riskLevel,
    scam_indicators: scamIndicators,
    code_quality: scamIndicators.length === 0 ? 'good' : 'suspicious'
  }
}

async function checkContractReputation(contract: string) {
  // Mock implementation
  return {
    reports: 0,
    verified: false,
    trust_score: 50
  }
}

async function simulateContractTransaction(contract: string, network: string) {
  // Mock implementation - replace with actual simulation API calls
  return {
    success: true,
    gas_used: '21000',
    result: 'Transaction simulation successful',
    warnings: []
  }
}

async function checkPhishingDatabases(link: string) {
  // Mock implementation - replace with actual phishing database API calls
  const suspiciousDomains = ['fake-exchange.com', 'scam-trading.com', 'phishing-site.org']
  const isPhishing = suspiciousDomains.some(domain => link.includes(domain))
  
  return {
    is_phishing: isPhishing,
    risk: isPhishing ? 90 : 10,
    threats: isPhishing ? ['Known phishing domain'] : [],
    source: 'Mock Phishing Database'
  }
}

function analyzeUrlPatterns(link: string) {
  const threats = []
  let risk = 0

  // Check for suspicious patterns
  if (link.includes('bit.ly') || link.includes('tinyurl')) {
    threats.push('URL shortener detected')
    risk += 30
  }

  if (link.includes('crypto') && /\d{3,}/.test(link)) {
    threats.push('Crypto keyword with numbers (suspicious pattern)')
    risk += 40
  }

  if (link.includes('investment') && /\d{3,}/.test(link)) {
    threats.push('Investment keyword with numbers (scam pattern)')
    risk += 50
  }

  return {
    risk: Math.min(100, risk),
    threats,
    patterns_detected: threats.length
  }
}

async function analyzeLinkContent(link: string) {
  // Mock implementation - replace with actual AI content analysis
  return {
    risk: 20,
    threats: [],
    content_type: 'unknown',
    scam_indicators: 0
  }
}

function calculateCryptoGuardResult(analysis: any): CryptoGuardResult {
  const { walletAnalysis, contractAnalysis, linkAnalysis } = analysis
  
  let warnings = []
  let recommendations = []
  let finalStatus = 'SAFE'
  let trustScore = 100

  // Process wallet analysis
  if (walletAnalysis) {
    const walletScore = walletAnalysis.score || 0
    if (walletScore < 30) {
      warnings.push('High-risk wallet detected')
      finalStatus = 'SCAM'
      trustScore -= 40
    } else if (walletScore < 60) {
      warnings.push('Suspicious wallet patterns detected')
      finalStatus = finalStatus === 'SAFE' ? 'RISKY' : finalStatus
      trustScore -= 20
    }
  }

  // Process contract analysis
  if (contractAnalysis) {
    if (contractAnalysis.risk_level === 'critical') {
      warnings.push('Critical contract vulnerabilities detected')
      finalStatus = 'SCAM'
      trustScore -= 50
    } else if (contractAnalysis.risk_level === 'high') {
      warnings.push('High-risk contract detected')
      finalStatus = finalStatus === 'SAFE' ? 'RISKY' : finalStatus
      trustScore -= 30
    }
  }

  // Process link analysis
  if (linkAnalysis) {
    if (linkAnalysis.risk_level > 70) {
      warnings.push('Phishing link detected')
      finalStatus = 'SCAM'
      trustScore -= 40
    } else if (linkAnalysis.risk_level > 40) {
      warnings.push('Suspicious link detected')
      finalStatus = finalStatus === 'SAFE' ? 'RISKY' : finalStatus
      trustScore -= 20
    }
  }

  // Generate recommendations
  if (finalStatus === 'SCAM') {
    recommendations.push('DO NOT proceed with this transaction')
    recommendations.push('This appears to be a scam - avoid completely')
  } else if (finalStatus === 'RISKY') {
    recommendations.push('Exercise extreme caution')
    recommendations.push('Consider using a test transaction first')
    recommendations.push('Conduct additional research before proceeding')
  } else {
    recommendations.push('Appears safe, but always verify independently')
    recommendations.push('Consider using smaller amounts for first transactions')
  }

  return {
    wallet_score: walletAnalysis?.score || 0,
    contract_check: contractAnalysis?.risk_level?.toUpperCase() || 'UNKNOWN',
    link_check: linkAnalysis?.risk_level > 70 ? 'PHISHING' : linkAnalysis?.risk_level > 40 ? 'SUSPICIOUS' : 'SAFE',
    final_status: finalStatus,
    warnings,
    recommendations,
    detailed_analysis: {
      wallet_analysis: walletAnalysis,
      contract_analysis: contractAnalysis,
      link_analysis: linkAnalysis
    },
    trust_score: Math.max(0, Math.min(100, trustScore))
  }
}

// n8n Webhook Integration Functions
function generateCRCToken(data: any): string {
  // Generate a unique token for n8n webhook validation
  const timestamp = Date.now().toString()
  const randomString = Math.random().toString(36).substring(2, 15)
  return `${timestamp}_${randomString}_${JSON.stringify(data).length}`
}

async function callN8nWebhook(data: any): Promise<any> {
  try {
    // Use the webhook URL from your n8n configuration
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL || 'https://your-n8n-instance.com/webhook/crypto-guard'
    
    const response = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'InvestGuard-CryptoGuard/1.0'
      },
      body: JSON.stringify({
        query: data,
        crc_token: data.crc_token,
        timestamp: data.timestamp
      })
    })

    if (!response.ok) {
      throw new Error(`n8n webhook failed: ${response.status}`)
    }

    const result = await response.json()
    console.log('n8n webhook response:', result)
    return result
  } catch (error) {
    console.error('n8n webhook error:', error)
    return null // Return null if webhook fails, we'll use local analysis
  }
}

function mergeN8nWithLocalAnalysis(analysis: any): CryptoGuardResult {
  const { n8nResult, walletAnalysis, contractAnalysis, linkAnalysis, request } = analysis
  
  // Start with local analysis as base
  let result = calculateCryptoGuardResult({
    walletAnalysis,
    contractAnalysis,
    linkAnalysis,
    request
  })

  // Enhance with n8n results if available
  if (n8nResult) {
    // Merge n8n analysis results
    if (n8nResult.wallet_analysis) {
      result.detailed_analysis.wallet_analysis = {
        ...result.detailed_analysis.wallet_analysis,
        ...n8nResult.wallet_analysis,
        n8n_enhanced: true
      }
    }

    if (n8nResult.contract_analysis) {
      result.detailed_analysis.contract_analysis = {
        ...result.detailed_analysis.contract_analysis,
        ...n8nResult.contract_analysis,
        n8n_enhanced: true
      }
    }

    if (n8nResult.link_analysis) {
      result.detailed_analysis.link_analysis = {
        ...result.detailed_analysis.link_analysis,
        ...n8nResult.link_analysis,
        n8n_enhanced: true
      }
    }

    // Update scores if n8n provides better analysis
    if (n8nResult.trust_score !== undefined) {
      result.trust_score = Math.min(result.trust_score, n8nResult.trust_score)
    }

    // Add n8n-specific warnings
    if (n8nResult.warnings) {
      result.warnings = [...result.warnings, ...n8nResult.warnings]
    }

    // Add n8n-specific recommendations
    if (n8nResult.recommendations) {
      result.recommendations = [...result.recommendations, ...n8nResult.recommendations]
    }

    // Update final status based on n8n analysis
    if (n8nResult.final_status && n8nResult.final_status !== 'SAFE') {
      result.final_status = n8nResult.final_status
    }
  }

  return result
}

async function storeCryptoGuardResult(request: CryptoGuardRequest, result: CryptoGuardResult) {
  try {
    // Store in your database (Supabase, etc.)
    console.log('Storing crypto guard result:', { request, result })
    
    // You can also call the Airtable webhook from your n8n configuration
    if (process.env.N8N_AIRTABLE_WEBHOOK_URL) {
      await fetch(process.env.N8N_AIRTABLE_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: {
            url: request.link || `${request.wallet}_${request.contract}`,
            analysis_result: result.final_status,
            trust_score: result.trust_score,
            timestamp: new Date().toISOString()
          }
        })
      })
    }
  } catch (error) {
    console.error('Error storing crypto guard result:', error)
  }
}
