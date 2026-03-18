import { buildOxnardBillingData } from "./oxnard-facility"

export type BillingSeverity = "critical" | "high" | "medium"

export type TransactionStatus = "Paid" | "Pending" | "Overdue" | "Denied"

export interface BillingAlert {
  id: string
  severity: BillingSeverity
  text: string
  resident?: string
  unit?: string
  revenueImpact?: number
  aiAction?: { label: string; description: string }
}

export interface ARAgingBucket {
  label: string
  amount: number
  count: number
}

export interface PayerMixEntry {
  name: string
  count: number
  monthlyRevenue: number
  pct: number
}

export interface RecentTransaction {
  id: string
  resident: string
  unit: string
  amount: number
  type: string
  date: string
  status: TransactionStatus
}

export type AccountStatus = "Current" | "Follow Up" | "Past Due" | "Collections"

export interface OutstandingAccount {
  id: string
  resident: string
  unit: string
  payer: string
  balance: number
  daysOutstanding: number
  lastPayment: string
  status: AccountStatus
  note?: string
}

export interface BillingData {
  summary: {
    monthlyRevenue: number
    collectionsRate: number
    outstandingAR: number
    revenueAtRisk: number
  }
  aiSignals: string[]
  alerts: BillingAlert[]
  arAging: ARAgingBucket[]
  payerMix: PayerMixEntry[]
  recentTransactions: RecentTransaction[]
  outstandingAccounts: OutstandingAccount[]
}

const oxnardVistaBillingData = buildOxnardBillingData()

function createFallbackBillingData(): BillingData {
  return {
    summary: {
      monthlyRevenue: 48000,
      collectionsRate: 97.5,
      outstandingAR: 4200,
      revenueAtRisk: 0,
    },
    aiSignals: [],
    alerts: [],
    arAging: [
      { label: "Current", amount: 2200, count: 2 },
      { label: "30 days", amount: 1200, count: 1 },
      { label: "60 days", amount: 800, count: 1 },
      { label: "90+ days", amount: 0, count: 0 },
    ],
    payerMix: [
      { name: "Private Pay", count: 5, monthlyRevenue: 25000, pct: 52 },
      { name: "Medicare", count: 3, monthlyRevenue: 15000, pct: 31 },
      { name: "Medicaid", count: 2, monthlyRevenue: 8000, pct: 17 },
    ],
    recentTransactions: [
      { id: "tx-f1", resident: "Recent Resident", unit: "101-A", amount: 5000, type: "Monthly Rent", date: "Mar 1", status: "Paid" },
      { id: "tx-f2", resident: "Sample Resident", unit: "202-A", amount: 3800, type: "Monthly Rent", date: "Mar 1", status: "Paid" },
    ],
    outstandingAccounts: [
      { id: "ar-f1", resident: "Recent Resident", unit: "101-A", payer: "Private Pay", balance: 2200, daysOutstanding: 15, lastPayment: "Feb 1, 2026", status: "Current" },
      { id: "ar-f2", resident: "Sample Resident", unit: "202-A", payer: "Medicare", balance: 1200, daysOutstanding: 35, lastPayment: "Jan 10, 2026", status: "Follow Up" },
      { id: "ar-f3", resident: "Sample Resident B", unit: "105-B", payer: "Medicare", balance: 800, daysOutstanding: 64, lastPayment: "Dec 5, 2025", status: "Past Due" },
    ],
  }
}

export function getBillingData(communityId: string): BillingData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaBillingData
  }
  return createFallbackBillingData()
}
