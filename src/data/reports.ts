import { buildOxnardReportsData } from "./oxnard-facility"

export type ReportCategory = "clinical" | "operations" | "financial"
export type ExportFormat = "PDF" | "Excel" | "CSV"
export type ReportRunStatus = "Ready" | "Scheduled"

export interface ReportPreviewRow {
  id: string
  cells: string[]
  residentId?: string
  residentName?: string
  unit?: string
}

export interface ReportDefinition {
  id: string
  title: string
  category: ReportCategory
  description: string
  primaryMetric: string
  metricDetail: string
  cadenceLabel: string
  exportFormats: ExportFormat[]
  totalRows: number
  previewColumns: string[]
  previewRows: ReportPreviewRow[]
  linkedModule?: {
    label: string
    href: string
  }
}

export interface ReportRun {
  id: string
  reportId: string
  name: string
  category: ReportCategory
  generatedAt: string
  format: ExportFormat
  status: ReportRunStatus
}

export interface ReportCategorySummary {
  id: ReportCategory
  label: string
  description: string
  reportCount: number
  href: string
  highlightMetric: string
}

export interface ReportingData {
  operatingDate: string
  summary: {
    totalReports: number
    recentRuns: number
    scheduledExports: number
    categories: number
  }
  aiSignals: string[]
  categorySignals: Record<ReportCategory, string[]>
  categories: ReportCategorySummary[]
  reports: ReportDefinition[]
  recentRuns: ReportRun[]
  featuredReportIds: string[]
}

const oxnardVistaReportsData = buildOxnardReportsData()

function createFallbackReportingData(): ReportingData {
  const reports: ReportDefinition[] = [
    {
      id: "report-fallback-1",
      title: "Census Snapshot",
      category: "operations",
      description: "Basic census and occupancy view for fallback communities.",
      primaryMetric: "8 residents",
      metricDetail: "1 pending move-in",
      cadenceLabel: "Updated Mar 17, 9:00 AM",
      exportFormats: ["PDF", "CSV"],
      totalRows: 2,
      previewColumns: ["Metric", "Value"],
      previewRows: [
        { id: "row-1", cells: ["Occupied", "8/10"] },
        { id: "row-2", cells: ["Open units", "2"] },
      ],
      linkedModule: { label: "Residents", href: "/residents" },
    },
    {
      id: "report-fallback-2",
      title: "AR Aging",
      category: "financial",
      description: "Receivables aging snapshot for a lighter community view.",
      primaryMetric: "$4,200",
      metricDetail: "97.5% collections",
      cadenceLabel: "Updated Mar 17, 8:40 AM",
      exportFormats: ["PDF", "Excel"],
      totalRows: 2,
      previewColumns: ["Bucket", "Amount"],
      previewRows: [
        { id: "row-1", cells: ["Current", "$2,200"] },
        { id: "row-2", cells: ["30-60 days", "$2,000"] },
      ],
      linkedModule: { label: "Billing", href: "/billing" },
    },
  ]

  const categories: ReportCategorySummary[] = [
    {
      id: "operations",
      label: "Operations",
      description: "Occupancy, census, and service execution views.",
      reportCount: 1,
      href: "/reports/operations",
      highlightMetric: "8 active residents in the fallback snapshot",
    },
    {
      id: "financial",
      label: "Financial",
      description: "Revenue and receivables views.",
      reportCount: 1,
      href: "/reports/financial",
      highlightMetric: "$4.2K outstanding AR",
    },
  ]

  return {
    operatingDate: "2026-03-17",
    summary: {
      totalReports: reports.length,
      recentRuns: 2,
      scheduledExports: 1,
      categories: categories.length,
    },
    aiSignals: [
      "Fallback communities use a lighter reporting catalog so Oxnard remains the richest executive reporting story in the demo.",
    ],
    categorySignals: {
      clinical: ["No expanded clinical report pack available for this community."],
      operations: ["Census and occupancy remain the main operational views in fallback mode."],
      financial: ["AR aging remains the primary financial report in fallback mode."],
    },
    categories,
    reports,
    recentRuns: [
      {
        id: "run-fallback-1",
        reportId: "report-fallback-1",
        name: "Census Snapshot",
        category: "operations",
        generatedAt: "Mar 17, 9:02 AM",
        format: "PDF",
        status: "Ready",
      },
      {
        id: "run-fallback-2",
        reportId: "report-fallback-2",
        name: "AR Aging",
        category: "financial",
        generatedAt: "Mar 17, 8:45 AM",
        format: "Excel",
        status: "Ready",
      },
    ],
    featuredReportIds: reports.map((report) => report.id),
  }
}

export function getReportsData(communityId: string): ReportingData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaReportsData
  }

  return createFallbackReportingData()
}
