export interface Invoice {
  id: string
  communityId: string
  residentId: string
  residentName: string
  invoiceNumber: string
  invoiceDate: string
  dueDate: string
  amount: number
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Partial'
  paidAmount: number
  lineItems: InvoiceLineItem[]
  payerType: string
}

export interface InvoiceLineItem {
  description: string
  category: 'Room & Board' | 'Care Level' | 'Ancillary' | 'Pharmacy' | 'Supplies' | 'Other'
  quantity: number
  unitPrice: number
  total: number
}

export interface Claim {
  id: string
  communityId: string
  residentId: string
  residentName: string
  payer: string
  claimNumber: string
  amount: number
  submittedDate: string
  status: 'Submitted' | 'Pending' | 'Paid' | 'Denied' | 'Appeal'
  paidAmount?: number
  denialReason?: string
  daysOutstanding: number
  serviceDate: string
  serviceType: string
}

export interface ARAgingRecord {
  residentId: string
  residentName: string
  payerType: string
  current: number
  days30: number
  days60: number
  days90: number
  days120Plus: number
  totalOutstanding: number
  lastPaymentDate: string
  notes: string
}

export interface FinancialSummary {
  communityId: string
  month: string
  revenue: number
  expenses: number
  netIncome: number
  occupancyRevenue: number
  ancillaryRevenue: number
  collections: number
  outstanding: number
  budgetedRevenue: number
  budgetedExpenses: number
  payerMix: { payerType: string; percentage: number; amount: number }[]
  revenuePerOccupiedBed: number
}
