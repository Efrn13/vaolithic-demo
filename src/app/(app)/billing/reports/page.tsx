"use client"

import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sparkles,
  FileBarChart,
  Scale,
  Target,
  Users,
  PieChart,
  Building2,
  Download,
  ArrowRight,
  FileSpreadsheet,
  FileText,
} from "lucide-react"

/* ── Mock Data ────────────────────────────────────────────── */

const reportCategories = [
  {
    id: 1,
    title: "P&L Statement",
    description: "Profit and loss report with revenue, expenses, and net income breakdown by department.",
    icon: FileBarChart,
  },
  {
    id: 2,
    title: "Balance Sheet",
    description: "Assets, liabilities, and equity snapshot for the current accounting period.",
    icon: Scale,
  },
  {
    id: 3,
    title: "Budget vs Actual",
    description: "Variance analysis comparing actual spend against budgeted amounts by category.",
    icon: Target,
  },
  {
    id: 4,
    title: "Census Report",
    description: "Daily census, admissions, discharges, and transfers with occupancy trends.",
    icon: Users,
  },
  {
    id: 5,
    title: "Payer Mix",
    description: "Revenue breakdown by payer source with trend analysis and rate comparisons.",
    icon: PieChart,
  },
  {
    id: 6,
    title: "Revenue Per Unit",
    description: "Average revenue per occupied unit by care level and unit type over time.",
    icon: Building2,
  },
]

const recentReports = [
  { id: 1, name: "P&L Statement - February 2026", date: "Mar 3, 2026", format: "PDF" },
  { id: 2, name: "Census Report - Q1 2026 (YTD)", date: "Mar 1, 2026", format: "Excel" },
  { id: 3, name: "Budget vs Actual - FY 2026 Q1", date: "Mar 1, 2026", format: "PDF" },
  { id: 4, name: "Payer Mix Analysis - Mar 2026", date: "Mar 15, 2026", format: "Excel" },
]

/* ── Page ─────────────────────────────────────────────────── */

export default function FinancialReportsPage() {
  const { currentCommunity } = useCommunity()

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Financial Reports"
        description={`Generate and download reports for ${currentCommunity.name}`}
      >
        <Button size="sm" className="gap-1.5">
          <Sparkles className="size-3.5" />
          Ask AI
        </Button>
      </PageHeader>

      {/* Report Categories Grid */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Report Categories</h3>
          <Badge variant="secondary" className="text-xs">
            {reportCategories.length} reports
          </Badge>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reportCategories.map((report) => {
            const Icon = report.icon
            return (
              <div
                key={report.id}
                className="group flex flex-col rounded-xl border border-border/50 p-4 transition-all hover:bg-muted/50 hover:border-primary/20"
              >
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                    <Icon className="size-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-foreground">{report.title}</h4>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{report.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                    Generate <ArrowRight className="size-3" />
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </GlassCard>

      {/* Recently Generated Reports */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Recently Generated Reports</h3>
          <Button variant="ghost" size="xs" className="gap-1 text-primary">
            View All <ArrowRight className="size-3" />
          </Button>
        </div>
        <div className="space-y-2">
          {recentReports.map((report) => (
            <div
              key={report.id}
              className="flex items-center gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/50"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {report.format === "PDF" ? (
                  <FileText className="size-4" />
                ) : (
                  <FileSpreadsheet className="size-4" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{report.name}</p>
                <p className="text-xs text-muted-foreground">{report.date}</p>
              </div>
              <Badge
                variant="secondary"
                className={
                  report.format === "PDF"
                    ? "bg-red-500/10 text-red-600 dark:text-red-400"
                    : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                }
              >
                {report.format}
              </Badge>
              <Button variant="ghost" size="xs" className="gap-1 text-primary">
                <Download className="size-3.5" />
              </Button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
