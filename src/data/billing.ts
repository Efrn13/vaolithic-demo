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

// ---------------------------------------------------------------------------
// Oxnard Vista — story-consistent billing data
// ---------------------------------------------------------------------------
const oxnardVistaBillingData: BillingData = {
  summary: {
    monthlyRevenue: 92900,
    collectionsRate: 96.2,
    outstandingAR: 18400,
    revenueAtRisk: 10400,
  },

  aiSignals: [
    "Sullivan 204-B HVAC blocking $5,400/mo — move-in Mar 19 at risk",
    "Anderson LOA since Mar 10 — $5,000/mo hold, expected return Mar 20",
    "3 LTC Insurance claims pending verification — $21,800 outstanding",
  ],

  alerts: [
    {
      id: "ba-001",
      severity: "critical",
      text: "204-B HVAC blocking Sullivan move-in — $5,400/mo revenue delayed",
      resident: "George Sullivan",
      unit: "204-B",
      revenueImpact: 5400,
      aiAction: {
        label: "Escalate Maintenance",
        description: "HVAC repair blocking $5,400/mo move-in — escalate to maintenance director",
      },
    },
    {
      id: "ba-002",
      severity: "high",
      text: "Anderson on LOA since Mar 10 — $5,000/mo revenue gap until return Mar 20",
      resident: "Betty Anderson",
      unit: "208-A",
      revenueImpact: 5000,
    },
    {
      id: "ba-003",
      severity: "medium",
      text: "Washington Medicaid reauthorization due Apr 1 — submit renewal paperwork",
      resident: "Donald Washington",
      unit: "306-A",
      revenueImpact: 6200,
    },
  ],

  arAging: [
    { label: "Current", amount: 10200, count: 3 },
    { label: "30 days", amount: 4800, count: 2 },
    { label: "60 days", amount: 2000, count: 1 },
    { label: "90+ days", amount: 1400, count: 1 },
  ],

  payerMix: [
    { name: "Private Pay", count: 9, monthlyRevenue: 42900, pct: 46 },
    { name: "LTC Insurance", count: 4, monthlyRevenue: 26200, pct: 28 },
    { name: "Medicare", count: 2, monthlyRevenue: 12100, pct: 13 },
    { name: "Medicaid", count: 1, monthlyRevenue: 6200, pct: 7 },
  ],

  recentTransactions: [
    { id: "tx-001", resident: "Eleanor Vance", unit: "204-A", amount: 5200, type: "Monthly Rent", date: "Mar 1", status: "Paid" },
    { id: "tx-002", resident: "Robert Garcia", unit: "305-A", amount: 5800, type: "Medicare Claim", date: "Mar 5", status: "Pending" },
    { id: "tx-003", resident: "Dorothy Campbell", unit: "MC-08", amount: 7500, type: "Monthly Rent", date: "Mar 1", status: "Paid" },
    { id: "tx-004", resident: "Donald Washington", unit: "306-A", amount: 6200, type: "Medicaid Claim", date: "Mar 3", status: "Pending" },
    { id: "tx-005", resident: "Margaret Thompson", unit: "214-B", amount: 5400, type: "LTC Insurance", date: "Mar 1", status: "Paid" },
  ],

  // 7 accounts summing to $18,400 — matches arAging buckets exactly
  outstandingAccounts: [
    { id: "ar-001", resident: "Robert Garcia", unit: "305-A", payer: "Medicare", balance: 5800, daysOutstanding: 12, lastPayment: "Feb 1, 2026", status: "Current", note: "Medicare claim submitted Mar 5 — awaiting processing" },
    { id: "ar-002", resident: "Donald Washington", unit: "306-A", payer: "Medicaid", balance: 2400, daysOutstanding: 14, lastPayment: "Feb 3, 2026", status: "Current", note: "Medicaid reauthorization due Apr 1" },
    { id: "ar-003", resident: "George Yamamoto", unit: "302-B", payer: "LTC Insurance", balance: 2000, daysOutstanding: 17, lastPayment: "Feb 1, 2026", status: "Current" },
    { id: "ar-004", resident: "Harold Mitchell", unit: "MC-12", payer: "LTC Insurance", balance: 2800, daysOutstanding: 38, lastPayment: "Jan 15, 2026", status: "Follow Up", note: "Claim resubmitted — awaiting insurer response" },
    { id: "ar-005", resident: "Margaret Thompson", unit: "214-B", payer: "LTC Insurance", balance: 2000, daysOutstanding: 32, lastPayment: "Jan 28, 2026", status: "Follow Up" },
    { id: "ar-006", resident: "Frances Kowalski", unit: "MC-15", payer: "Medicare", balance: 2000, daysOutstanding: 62, lastPayment: "Dec 20, 2025", status: "Past Due", note: "Denied claim under review — appeal filed Mar 10" },
    { id: "ar-007", resident: "Arthur Johansson", unit: "MC-20", payer: "Private Pay", balance: 1400, daysOutstanding: 95, lastPayment: "Nov 15, 2025", status: "Collections", note: "Family contacted — payment plan proposed" },
  ],
}

// ---------------------------------------------------------------------------
// Fallback billing data for non-Oxnard communities
// ---------------------------------------------------------------------------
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

// ---------------------------------------------------------------------------
// Public getter
// ---------------------------------------------------------------------------
export function getBillingData(communityId: string): BillingData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaBillingData
  }
  return createFallbackBillingData()
}
