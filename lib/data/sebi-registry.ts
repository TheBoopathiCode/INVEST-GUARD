/**
 * SEBI Registry Mock Data
 * Mirrors the BSE IAASB/RAASB format for Investment Advisers (IA) and Research Analysts (RA).
 * Replace with live scraper results from lib/sebi-scraper.ts in production.
 */

export type RegistrationType = "IA" | "RA" | "BROKER" | "AP" | "AMC" | "PORTFOLIO_MANAGER"
export type RegistrationStatus = "REGISTERED" | "CANCELLED" | "SUSPENDED" | "PENDING"

export interface SebiEntity {
  id: string
  name: string
  firmName?: string
  regNumber: string
  type: RegistrationType
  status: RegistrationStatus
  registrationDate: string
  validUpto: string
  address: string
  city: string
  state: string
  email?: string
  phone?: string
  website?: string
  exchange?: string[] // NSE/BSE
  sebiOrderDate?: string // for cancelled/suspended
  sebiOrderReason?: string
}

export const SEBI_IA_RA_REGISTRY: SebiEntity[] = [
  // Investment Advisers (IA)
  {
    id: "ia001",
    name: "Zerodha Fund House",
    firmName: "Zerodha Fund House Private Limited",
    regNumber: "INA000015547",
    type: "IA",
    status: "REGISTERED",
    registrationDate: "2019-03-15",
    validUpto: "2027-03-14",
    address: "153/154, 4th Cross, J.P. Nagar 4th Phase",
    city: "Bengaluru",
    state: "Karnataka",
    email: "support@zerodha.com",
    website: "https://zerodha.com",
    exchange: ["NSE", "BSE"],
  },
  {
    id: "ia002",
    name: "Zerodha Broking Limited",
    firmName: "Zerodha Broking Limited",
    regNumber: "INZ000031633",
    type: "BROKER",
    status: "REGISTERED",
    registrationDate: "2010-06-24",
    validUpto: "2028-06-23",
    address: "153/154, 4th Cross, J.P. Nagar 4th Phase",
    city: "Bengaluru",
    state: "Karnataka",
    email: "support@zerodha.com",
    website: "https://zerodha.com",
    exchange: ["NSE", "BSE", "MCX"],
  },
  {
    id: "ia003",
    name: "Groww",
    firmName: "Groww Investment Advisers Pvt Ltd",
    regNumber: "INA000015675",
    type: "IA",
    status: "REGISTERED",
    registrationDate: "2019-08-26",
    validUpto: "2027-08-25",
    address: "Novel Tech Park, 46/4, Hosur Main Road, Kudlu Gate",
    city: "Bengaluru",
    state: "Karnataka",
    email: "support@groww.in",
    website: "https://groww.in",
    exchange: ["NSE", "BSE"],
  },
  {
    id: "ia004",
    name: "Groww Securities",
    firmName: "Groww Securities Private Limited",
    regNumber: "INZ000301838",
    type: "BROKER",
    status: "REGISTERED",
    registrationDate: "2020-01-15",
    validUpto: "2028-01-14",
    address: "Novel Tech Park, 46/4, Hosur Main Road",
    city: "Bengaluru",
    state: "Karnataka",
    website: "https://groww.in",
    exchange: ["NSE", "BSE"],
  },
  {
    id: "ia005",
    name: "Upstox (RKSV Securities)",
    firmName: "RKSV Securities India Pvt Ltd",
    regNumber: "INZ000185137",
    type: "BROKER",
    status: "REGISTERED",
    registrationDate: "2012-07-20",
    validUpto: "2027-07-19",
    address: "30th Floor, Sunshine Tower, Senapati Bapat Marg",
    city: "Mumbai",
    state: "Maharashtra",
    email: "support@upstox.com",
    website: "https://upstox.com",
    exchange: ["NSE", "BSE"],
  },
  {
    id: "ia006",
    name: "Angel One Limited",
    firmName: "Angel One Limited (formerly Angel Broking)",
    regNumber: "INZ000161534",
    type: "BROKER",
    status: "REGISTERED",
    registrationDate: "1997-05-10",
    validUpto: "2027-05-09",
    address: "G-1, Akruti Trade Centre, Road No. 7, MIDC",
    city: "Mumbai",
    state: "Maharashtra",
    website: "https://angelone.in",
    exchange: ["NSE", "BSE", "MCX", "NCDEX"],
  },
  {
    id: "ra001",
    name: "HDFC Securities",
    firmName: "HDFC Securities Limited",
    regNumber: "INH000002945",
    type: "RA",
    status: "REGISTERED",
    registrationDate: "2014-06-09",
    validUpto: "2026-06-08",
    address: "I Think Techno Campus, Building B, Alpha, Office Floor 8, Kanjurmarg (E)",
    city: "Mumbai",
    state: "Maharashtra",
    website: "https://hdfcsec.com",
    exchange: ["NSE", "BSE"],
  },
  {
    id: "ra002",
    name: "Motilal Oswal Research",
    firmName: "Motilal Oswal Financial Services Ltd",
    regNumber: "INH000000412",
    type: "RA",
    status: "REGISTERED",
    registrationDate: "2014-06-16",
    validUpto: "2026-06-15",
    address: "Motilal Oswal Tower, Rahimtullah Sayani Road, Opposite Parel ST Depot",
    city: "Mumbai",
    state: "Maharashtra",
    website: "https://motilaloswal.com",
    exchange: ["NSE", "BSE"],
  },
  {
    id: "ia007",
    name: "Paytm Money",
    firmName: "Paytm Money Limited",
    regNumber: "INA100009859",
    type: "IA",
    status: "REGISTERED",
    registrationDate: "2018-12-11",
    validUpto: "2027-12-10",
    address: "One97 Communications, B-121, Sector-5",
    city: "Noida",
    state: "Uttar Pradesh",
    website: "https://paytmmoney.com",
    exchange: ["NSE", "BSE"],
  },
  {
    id: "ia008",
    name: "5paisa Capital",
    firmName: "5paisa Capital Limited",
    regNumber: "INZ000010231",
    type: "BROKER",
    status: "REGISTERED",
    registrationDate: "2005-09-05",
    validUpto: "2027-09-04",
    address: "5paisa Capital Limited, 11th Floor, Panchratna, Opera House",
    city: "Mumbai",
    state: "Maharashtra",
    website: "https://5paisa.com",
    exchange: ["NSE", "BSE"],
  },
  {
    id: "ia009",
    name: "ICICI Direct",
    firmName: "ICICI Securities Limited",
    regNumber: "INZ000183631",
    type: "BROKER",
    status: "REGISTERED",
    registrationDate: "2000-01-12",
    validUpto: "2028-01-11",
    address: "ICICI Bank Tower, Bandra Kurla Complex",
    city: "Mumbai",
    state: "Maharashtra",
    website: "https://icicidirect.com",
    exchange: ["NSE", "BSE", "MCX"],
  },
  // Suspended/Cancelled entities (for demonstration)
  {
    id: "sus001",
    name: "XYZ Trading Tips Pvt Ltd",
    firmName: "XYZ Trading Tips Pvt Ltd",
    regNumber: "INA000007834 (CANCELLED)",
    type: "IA",
    status: "CANCELLED",
    registrationDate: "2016-04-10",
    validUpto: "2020-04-09",
    address: "42, Nehru Place",
    city: "New Delhi",
    state: "Delhi",
    sebiOrderDate: "2021-07-15",
    sebiOrderReason: "Providing unregistered investment advisory services, charging fees without valid registration",
  },
  {
    id: "sus002",
    name: "Stock Guru Alpha",
    firmName: "Stock Guru Alpha Research Pvt Ltd",
    regNumber: "INH000009213 (SUSPENDED)",
    type: "RA",
    status: "SUSPENDED",
    registrationDate: "2017-02-22",
    validUpto: "2023-02-21",
    address: "Sector 18, Noida",
    city: "Noida",
    state: "Uttar Pradesh",
    sebiOrderDate: "2022-11-03",
    sebiOrderReason: "Providing assured returns guarantees, misleading clients, non-disclosure of conflicts",
  },
  {
    id: "ia010",
    name: "Kotak Securities",
    firmName: "Kotak Securities Limited",
    regNumber: "INZ000200137",
    type: "BROKER",
    status: "REGISTERED",
    registrationDate: "1994-08-23",
    validUpto: "2027-08-22",
    address: "27 BKC, C27, G Block, Bandra Kurla Complex",
    city: "Mumbai",
    state: "Maharashtra",
    website: "https://kotaksecurities.com",
    exchange: ["NSE", "BSE", "MCX"],
  },
  {
    id: "ia011",
    name: "Sharekhan",
    firmName: "Sharekhan Limited",
    regNumber: "INZ000171633",
    type: "BROKER",
    status: "REGISTERED",
    registrationDate: "2001-03-15",
    validUpto: "2027-03-14",
    address: "Lodha iThink Techno Campus, Beta Building, 8th Floor, Kanjurmarg (East)",
    city: "Mumbai",
    state: "Maharashtra",
    website: "https://sharekhan.com",
    exchange: ["NSE", "BSE"],
  },
  {
    id: "ra003",
    name: "IIFL Securities",
    firmName: "IIFL Securities Limited",
    regNumber: "INH000000248",
    type: "RA",
    status: "REGISTERED",
    registrationDate: "2014-06-12",
    validUpto: "2026-06-11",
    address: "IIFL House, Sun Infotech Park, Road No 16V, Plot No B-23",
    city: "Thane",
    state: "Maharashtra",
    website: "https://iiflsecurities.com",
    exchange: ["NSE", "BSE"],
  },
]

/**
 * Search the SEBI registry by name, firm, or registration number.
 */
export function searchSebiRegistry(query: string): SebiEntity[] {
  if (!query || query.trim().length < 2) return []
  const q = query.toLowerCase().trim()
  return SEBI_IA_RA_REGISTRY.filter(
    (e) =>
      e.name.toLowerCase().includes(q) ||
      e.firmName?.toLowerCase().includes(q) ||
      e.regNumber.toLowerCase().includes(q) ||
      e.city.toLowerCase().includes(q),
  )
}

export function getEntityByRegNumber(regNumber: string): SebiEntity | undefined {
  return SEBI_IA_RA_REGISTRY.find((e) => e.regNumber.toLowerCase() === regNumber.toLowerCase())
}
