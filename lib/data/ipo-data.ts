/**
 * IPO Data - Mirrors NSE/BSE IPO subscription and listing data format.
 * API-ready stubs — replace with live exchange feeds when available.
 */

export type IpoStatus = "UPCOMING" | "OPEN" | "CLOSED" | "LISTED"
export type IpoCategory = "MAINBOARD" | "SME"

export interface IpoSubscription {
  qib: number // Qualified Institutional Buyers (times subscribed)
  nii: number // Non-Institutional Investors (HNI)
  retail: number // Retail Individual Investors
  total: number
  updatedAt: string
}

export interface IpoData {
  id: string
  companyName: string
  symbol?: string
  status: IpoStatus
  category: IpoCategory
  issueType: "Book Built" | "Fixed Price"
  priceband: string // e.g., "₹440 - ₹462"
  issueSizeInCr: number // crores
  lotSize: number
  openDate: string
  closeDate: string
  listingDate?: string
  exchange: string[]
  gmp?: number // Grey Market Premium in ₹
  listingPrice?: number
  issuePrice?: number
  subscription?: IpoSubscription
  sector: string
  about: string
  registrar: string
  leadManager: string[]
}

export const IPO_DATA: IpoData[] = [
  // OPEN IPOs
  {
    id: "ipo001",
    companyName: "Solara Active Pharma Sciences",
    symbol: "SOLARA",
    status: "OPEN",
    category: "MAINBOARD",
    issueType: "Book Built",
    priceband: "₹480 - ₹505",
    issueSizeInCr: 1240,
    lotSize: 29,
    openDate: "2026-04-14",
    closeDate: "2026-04-17",
    exchange: ["NSE", "BSE"],
    gmp: 62,
    sector: "Pharmaceuticals",
    about: "Solara is one of India's largest API manufacturers with global export presence.",
    registrar: "Link Intime India Pvt Ltd",
    leadManager: ["ICICI Securities", "HDFC Bank"],
    subscription: {
      qib: 8.42,
      nii: 12.35,
      retail: 4.21,
      total: 6.89,
      updatedAt: new Date().toISOString(),
    },
  },
  {
    id: "ipo002",
    companyName: "Maxvolt Energy Industries",
    status: "OPEN",
    category: "SME",
    issueType: "Book Built",
    priceband: "₹88 - ₹92",
    issueSizeInCr: 48,
    lotSize: 1600,
    openDate: "2026-04-15",
    closeDate: "2026-04-17",
    exchange: ["NSE SME"],
    gmp: 15,
    sector: "Energy / Battery Storage",
    about: "EV battery and energy storage solutions manufacturer based in Gujarat.",
    registrar: "Bigshare Services Pvt Ltd",
    leadManager: ["Saffron Capital Advisors"],
    subscription: {
      qib: 0,
      nii: 22.8,
      retail: 19.5,
      total: 20.1,
      updatedAt: new Date().toISOString(),
    },
  },
  // UPCOMING IPOs
  {
    id: "ipo003",
    companyName: "Ather Energy Limited",
    status: "UPCOMING",
    category: "MAINBOARD",
    issueType: "Book Built",
    priceband: "₹304 - ₹321",
    issueSizeInCr: 2626,
    lotSize: 46,
    openDate: "2026-04-28",
    closeDate: "2026-04-30",
    exchange: ["NSE", "BSE"],
    gmp: 45,
    sector: "Electric Vehicles",
    about: "India's leading electric two-wheeler manufacturer with pan-India charging network.",
    registrar: "KFin Technologies Limited",
    leadManager: ["Axis Capital", "JM Financial", "Nomura"],
    sector_insights: "EV sector at high growth trajectory; govt backed PLI schemes",
  } as IpoData,
  {
    id: "ipo004",
    companyName: "NSDL (National Securities Depository)",
    status: "UPCOMING",
    category: "MAINBOARD",
    issueType: "Book Built",
    priceband: "₹760 - ₹800",
    issueSizeInCr: 3000,
    lotSize: 18,
    openDate: "2026-05-05",
    closeDate: "2026-05-07",
    exchange: ["NSE", "BSE"],
    gmp: 120,
    sector: "Financial Services / Infrastructure",
    about: "India's largest securities depository, holding 80%+ market share in demat accounts.",
    registrar: "KFin Technologies Limited",
    leadManager: ["SBI Capital Markets", "HDFC Bank", "Kotak Mahindra Capital"],
  },
  // LISTED IPOs (recent)
  {
    id: "ipo005",
    companyName: "Hexaware Technologies",
    symbol: "HEXAWARE",
    status: "LISTED",
    category: "MAINBOARD",
    issueType: "Book Built",
    priceband: "₹674 - ₹708",
    issueSizeInCr: 8750,
    lotSize: 21,
    openDate: "2025-02-12",
    closeDate: "2025-02-14",
    listingDate: "2025-02-19",
    exchange: ["NSE", "BSE"],
    issuePrice: 708,
    listingPrice: 745,
    sector: "IT Services",
    about: "Large-cap IT services company offering digital transformation and BPO solutions.",
    registrar: "KFin Technologies",
    leadManager: ["Kotak Mahindra Capital", "Citigroup", "JP Morgan"],
    subscription: {
      qib: 23.4,
      nii: 18.7,
      retail: 8.9,
      total: 15.3,
      updatedAt: "2025-02-14T18:00:00Z",
    },
  },
  {
    id: "ipo006",
    companyName: "Capital Small Finance Bank",
    symbol: "CAPITALSFB",
    status: "LISTED",
    category: "MAINBOARD",
    issueType: "Book Built",
    priceband: "₹445 - ₹468",
    issueSizeInCr: 523,
    lotSize: 32,
    openDate: "2024-02-07",
    closeDate: "2024-02-09",
    listingDate: "2024-02-15",
    exchange: ["NSE", "BSE"],
    issuePrice: 468,
    listingPrice: 452,
    sector: "Banking / NBFC",
    about: "Small finance bank focused on agricultural regions of Punjab.",
    registrar: "Link Intime",
    leadManager: ["Nuvama Wealth Management", "Motilal Oswal"],
    subscription: {
      qib: 7.2,
      nii: 5.1,
      retail: 3.8,
      total: 4.6,
      updatedAt: "2024-02-09T18:00:00Z",
    },
  },
  {
    id: "ipo007",
    companyName: "Swiggy Limited",
    symbol: "SWIGGY",
    status: "LISTED",
    category: "MAINBOARD",
    issueType: "Book Built",
    priceband: "₹371 - ₹390",
    issueSizeInCr: 11327,
    lotSize: 38,
    openDate: "2024-11-06",
    closeDate: "2024-11-08",
    listingDate: "2024-11-13",
    exchange: ["NSE", "BSE"],
    issuePrice: 390,
    listingPrice: 412,
    sector: "Food Delivery / Tech",
    about: "India's second largest food delivery and quick commerce platform.",
    registrar: "Link Intime India Pvt Ltd",
    leadManager: ["Kotak Mahindra Capital", "Citi", "Jefferies", "BofA"],
    subscription: {
      qib: 10.8,
      nii: 2.2,
      retail: 1.1,
      total: 3.6,
      updatedAt: "2024-11-08T18:00:00Z",
    },
  },
]

export function getIposByStatus(status: IpoStatus): IpoData[] {
  return IPO_DATA.filter((ipo) => ipo.status === status)
}

export function getAllIpos(): IpoData[] {
  return IPO_DATA
}
