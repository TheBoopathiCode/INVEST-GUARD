# InvestGuard - Advanced Investment Security Platform

InvestGuard is a comprehensive security platform designed to protect investors from financial scams, fraudulent platforms, and cryptocurrency threats. Built with Next.js 14, TypeScript, and Supabase, it provides real-time threat detection and risk assessment.

## 🛡️ Features

### Core Security Features
- **Advanced URL Scanner**: Real-time analysis of investment platforms and websites
- **Crypto Security Analysis**: Multi-dimensional cryptocurrency threat detection
- **SEBI Registration Checker**: Verification of legitimate financial platforms
- **Community Reporting System**: Crowdsourced threat intelligence
- **Real-time Alerts**: Instant notifications for suspicious activities

### Crypto Security Analysis
- **Wallet Analysis**: Transaction pattern analysis and reputation scoring
- **Smart Contract Analysis**: Source code verification and vulnerability detection
- **Link Analysis**: Phishing detection and URL pattern analysis
- **n8n Integration**: Advanced workflow automation for threat detection

### Platform Features
- **User Authentication**: Secure login with Supabase Auth
- **Dashboard**: Comprehensive overview of security status
- **Admin Panel**: Advanced analytics and user management
- **Multi-language Support**: International accessibility
- **Responsive Design**: Mobile-optimized interface

## 🚀 Technology Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, Supabase
- **Database**: Supabase PostgreSQL
- **Authentication**: Supabase Auth
- **Automation**: n8n Workflows
- **External APIs**: Etherscan, Google Safe Browsing, SEBI

## 📋 Prerequisites

- Node.js 18+ 
- npm or pnpm
- Supabase account
- n8n instance (optional, for advanced features)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/investguard.git
   cd investguard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Environment Setup**
   Create a `.env.local` file with the following variables:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   
   # Optional: n8n Integration
   N8N_WEBHOOK_URL=your_n8n_webhook_url
   N8N_AIRTABLE_WEBHOOK_URL=your_airtable_webhook_url
   
   # Optional: External API Keys
   ETHERSCAN_API_KEY=your_etherscan_api_key
   GOOGLE_SAFE_BROWSING_API_KEY=your_google_api_key
   ```

4. **Database Setup**
   - Create a Supabase project
   - Run the SQL scripts in `/scripts/supabase-setup.sql`
   - Configure Row Level Security (RLS) policies

5. **Start Development Server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

## 🗄️ Database Schema

### Core Tables
- `profiles`: User profile information
- `url_scans`: URL scanning results and history
- `community_reports`: User-submitted scam reports
- `admin_alerts`: System-generated security alerts
- `platform_verifications`: SEBI registration data

## 🔐 Security Features

### URL Scanning
- Real-time threat detection
- SEBI registration verification
- Community report integration
- Advanced pattern matching

### Crypto Analysis
- Wallet reputation scoring
- Smart contract vulnerability detection
- Phishing link identification
- Transaction pattern analysis

### Admin Features
- Comprehensive analytics dashboard
- User management system
- Threat intelligence reports
- Automated alert system

## 📊 API Endpoints

### Public Endpoints
- `GET /api/scan?url={url}` - Scan URL for threats
- `POST /api/crypto-guard` - Analyze crypto assets

### Admin Endpoints
- `GET /api/admin/stats` - Platform statistics
- `POST /api/admin/alerts` - Create security alerts
- `GET /api/admin/reports` - Get user reports

## 🔄 n8n Integration

InvestGuard includes advanced n8n workflow integration for:
- Automated threat detection
- External API integration
- Real-time notifications
- Data aggregation and analysis

See `CRYPTO_GUARD_SETUP.md` for detailed n8n configuration.

## 📱 User Interface

### Pages
- `/` - Landing page with scanner
- `/dashboard` - User dashboard
- `/crypto-guard` - Crypto security analysis
- `/reports` - User reports and history
- `/admin` - Admin panel (restricted)

### Components
- Responsive design with Tailwind CSS
- shadcn/ui component library
- Dark/light mode support
- Mobile-optimized interface

## 🧪 Testing

```bash
# Run tests
npm run test

# Run linting
npm run lint

# Type checking
npm run type-check
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Other Platforms
- Netlify
- Railway
- DigitalOcean App Platform

## 📈 Performance

- **Core Web Vitals**: Optimized for Google's performance metrics
- **SEO**: Server-side rendering with Next.js
- **Caching**: Intelligent caching strategies
- **CDN**: Global content delivery

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the `/docs` folder
- **Issues**: Open a GitHub issue
- **Security**: Report security issues privately
- **Community**: Join our Discord server

## 🙏 Acknowledgments

- Supabase for backend infrastructure
- Vercel for deployment platform
- shadcn/ui for component library
- n8n for workflow automation

## 📊 Project Status

- ✅ Core scanning functionality
- ✅ User authentication
- ✅ Admin dashboard
- ✅ Crypto security analysis
- ✅ n8n integration
- 🔄 Mobile app (planned)
- 🔄 API marketplace (planned)
- 🔄 Advanced ML detection (planned)

---

**Built with ❤️ for investor protection**
