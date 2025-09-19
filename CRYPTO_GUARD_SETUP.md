# Crypto Security Analysis Setup Guide

## Crypto Security Analysis with n8n Integration

This guide will help you set up the Crypto Security Analysis feature with n8n webhook integration for enhanced threat detection and risk assessment.

## Prerequisites

1. **Node.js and npm installed** (if not already done)
2. **n8n instance running** (local or cloud)
3. **API keys for external services**
4. **Airtable account** (for storing results)

## Environment Variables

Add these to your `.env.local` file:

```bash
# n8n Webhook Configuration
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/crypto-guard
N8N_AIRTABLE_WEBHOOK_URL=https://your-n8n-instance.com/webhook/sh

# API Keys for External Services
ETHERSCAN_API_KEY=your_etherscan_api_key_here
GOOGLE_SAFE_BROWSING_API_KEY=your_google_safe_browsing_api_key_here

# Airtable Configuration
AIRTABLE_API_KEY=your_airtable_api_key_here
AIRTABLE_BASE_ID=your_airtable_base_id_here
```

## n8n Workflow Setup

### Step 1: Import the Workflow

1. Open your n8n instance
2. Go to **Workflows** → **Import from File**
3. Upload the file: `lib/n8n-crypto-guard-workflow.json`

### Step 2: Configure API Keys

In the imported workflow, update these nodes:

#### Wallet Analysis Node
- Replace `YOUR_ETHERSCAN_API_KEY` with your actual Etherscan API key

#### Contract Analysis Node  
- Replace `YOUR_ETHERSCAN_API_KEY` with your actual Etherscan API key

#### Link Analysis Node
- Replace `YOUR_GOOGLE_SAFE_BROWSING_API_KEY` with your actual Google Safe Browsing API key

### Step 3: Configure Airtable

#### Store in Airtable Node
- Replace `YOUR_AIRTABLE_BASE_ID` with your actual Airtable Base ID
- Create a table called "Crypto Security Results" with these fields:
  - Wallet (Single line text)
  - Contract (Single line text)
  - Link (Single line text)
  - Final Status (Single line text)
  - Trust Score (Number)
  - Warnings (Long text)
  - Timestamp (Date)

### Step 4: Activate the Workflow

1. Save the workflow
2. Click **Active** to enable it
3. Copy the webhook URL (it should be something like: `https://your-n8n-instance.com/webhook/crypto-guard`)

## Integration with InvestGuard

### Step 1: Update Environment Variables

Add the n8n webhook URL to your environment:

```bash
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/crypto-guard
```

### Step 2: Test the Integration

1. Start your Next.js development server:
   ```bash
   npm run dev
   ```

2. Navigate to: `http://localhost:3000/crypto-guard`

3. Test with sample data:
   - **Wallet**: `0x1234567890123456789012345678901234567890`
   - **Contract**: `0xabcdef1234567890abcdef1234567890abcdef12`
   - **Link**: `https://suspicious-crypto-site.com`

## Features

### What Gets Analyzed

1. **Wallet Analysis**
   - Transaction history
   - Age of wallet
   - Transaction patterns
   - Risk indicators

2. **Contract Analysis**
   - Source code verification
   - Dangerous function detection
   - Ownership transfer analysis
   - Vulnerability scanning

3. **Link Analysis**
   - Google Safe Browsing check
   - URL pattern analysis
   - Phishing detection
   - Suspicious domain detection

### Risk Levels

- **SAFE**: Low risk, appears legitimate
- **RISKY**: Some concerns, proceed with caution
- **SCAM**: High risk, avoid completely

### Scoring System

- **Trust Score**: 0-100 (100 = completely safe)
- **Wallet Score**: Based on transaction patterns
- **Contract Check**: Risk level assessment
- **Link Check**: Safety status

## Workflow Process

1. **User submits** wallet/contract/link for analysis
2. **InvestGuard API** receives the request
3. **n8n webhook** processes the data in parallel:
   - Calls Etherscan API for wallet/contract data
   - Calls Google Safe Browsing for link analysis
   - Analyzes patterns and calculates risk scores
4. **Results aggregated** and scored
5. **Data stored** in Airtable for tracking
6. **Response sent** back to user with detailed analysis

## Advanced Features

### HoneyPot Detection
- Simulates transactions with testnet tokens
- Detects if funds get stuck in contracts
- Identifies potential honeypot scams

### Community Reputation
- Stores all scam detections in Airtable
- Builds a community database of known threats
- Improves detection over time

### Real-time Notifications
- Can trigger Telegram/Discord notifications
- Alerts users immediately of detected scams
- Provides detailed analysis reports

## Troubleshooting

### Common Issues

1. **Webhook not responding**
   - Check n8n instance is running
   - Verify webhook URL is correct
   - Check workflow is active

2. **API key errors**
   - Verify all API keys are valid
   - Check rate limits on external APIs
   - Ensure proper permissions

3. **Airtable connection issues**
   - Verify Base ID and API key
   - Check table structure matches requirements
   - Ensure proper field names

### Debug Mode

Enable debug logging by setting:
```bash
DEBUG=true
```

This will show detailed logs of the analysis process.

## Performance Optimization

### Caching
- Results are cached for 24 hours
- Reduces API calls and improves speed
- Automatic cache invalidation

### Rate Limiting
- Respects API rate limits
- Implements exponential backoff
- Graceful degradation on failures

## Security Considerations

- All API keys stored securely
- Webhook endpoints protected
- Input validation and sanitization
- Rate limiting on endpoints

## Support

If you encounter issues:

1. Check the logs for error messages
2. Verify all environment variables
3. Test individual n8n workflow nodes
4. Check API key permissions and limits

---

**Setup Complete!** Your Crypto Security Analysis feature is now ready to protect users from cryptocurrency scams with advanced threat detection and risk assessment.
