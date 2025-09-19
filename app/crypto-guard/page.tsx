import CryptoGuard from '@/components/crypto-guard'

export const metadata = {
  title: 'Crypto Security Analysis | InvestGuard',
  description: 'Advanced threat detection and risk assessment for cryptocurrency transactions',
}

export default function CryptoGuardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <CryptoGuard />
    </div>
  )
}
