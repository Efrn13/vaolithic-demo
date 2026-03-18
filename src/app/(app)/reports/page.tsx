"use client"

import Link from "next/link"
import {
  Archive,
  ArrowRight,
  BarChart3,
  Download,
  FileBarChart,
  FileSpreadsheet,
  Sparkles,
} from "lucide-react"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { getArchivesData } from "@/data/archives"
import { useCommunity } from "@/providers/community-provider"
import { getReportsData } from "@/data/reports"
import { cn } from "@/lib/utils"

function StatChip({
  icon: Icon,
  value,
  label,
  tone,
}: {
  icon: React.ElementType
  value: number | string
  label: string
  tone: "blue" | "amber" | "green" | "muted"
}) {
  const valueColor =
    tone === "blue"
      ? "text-blue-600 dark:text-blue-400"
      : tone === "amber"
        ? "text-amber-600 dark:text-amber-400"
        : tone === "green"
          ? "text-emerald-600 dark:text-emerald-400"
          : "text-[var(--muted-foreground)]"

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-2.5 py-1 text-[0.7rem] leading-none">
      <Icon className="size-3 text-[var(--muted-foreground)]" />
      <span className={cn("font-semibold tabular-nums", valueColor)}>{value}</span>
      <span className="text-[var(--muted-foreground)]">{label}</span>
    </span>
  )
}

export default function ReportsHubPage() {
  const { currentCommunity } = useCommunity()
  const data = getReportsData(currentCommunity.id)
  const archives = getArchivesData(currentCommunity.id)
  const featuredReports = data.featuredReportIds
    .map((id) => data.reports.find((report) => report.id === id))
    .filter((report): report is (typeof data.reports)[number] => Boolean(report))

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Reports"
        description={`Operational reporting hub for ${currentCommunity.name}`}
      >
        <Link href="/analytics" className={buttonVariants({ variant: "outline", size: "sm" })}>
          <BarChart3 className="mr-1.5 size-3.5" />
          Portfolio Analytics
        </Link>
      </PageHeader>

      <div className="flex flex-wrap gap-2">
        <StatChip icon={FileBarChart} value={data.summary.totalReports} label="report templates" tone="muted" />
        <StatChip icon={Download} value={data.summary.recentRuns} label="recent runs" tone="blue" />
        <StatChip icon={FileSpreadsheet} value={data.summary.scheduledExports} label="scheduled exports" tone="amber" />
        <StatChip icon={BarChart3} value={data.summary.categories} label="report families" tone="green" />
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2">
        <Sparkles className="size-3.5 shrink-0 text-blue-500" />
        <p className="text-xs text-[var(--foreground)]">{data.aiSignals.join(" · ")}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {data.categories.map((category) => (
          <GlassCard key={category.id} className="!p-4 space-y-4">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-[var(--foreground)]">{category.label}</h2>
                <Badge variant="secondary" className="h-5 text-[0.6rem]">
                  {category.reportCount} reports
                </Badge>
              </div>
              <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">{category.description}</p>
            </div>

            <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
              <p className="text-xs text-[var(--muted-foreground)]">Highlight</p>
              <p className="mt-1 text-sm font-medium text-[var(--foreground)]">{category.highlightMetric}</p>
            </div>

            <Link href={category.href} className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline">
              <span>Open {category.label} reports</span>
              <ArrowRight className="size-3" />
            </Link>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="!p-4 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[var(--foreground)]">Featured Reports</h2>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              The highest-signal reports for the current Oxnard operating day.
            </p>
          </div>
          <Badge variant="secondary" className="h-5 text-[0.6rem]">
            {featuredReports.length}
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          {featuredReports.map((report) => (
            <div key={report.id} className="rounded-xl border border-[var(--border)]/40 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">{report.title}</p>
                  <p className="mt-1 text-xs leading-5 text-[var(--muted-foreground)]">{report.description}</p>
                </div>
                <Badge variant="secondary" className="h-5 text-[0.6rem] capitalize">
                  {report.category}
                </Badge>
              </div>
              <div className="mt-4 rounded-lg border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
                <p className="text-lg font-semibold text-[var(--foreground)]">{report.primaryMetric}</p>
                <p className="mt-1 text-xs text-[var(--muted-foreground)]">{report.metricDetail}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[0.7rem] text-[var(--muted-foreground)]">{report.cadenceLabel}</span>
                <Link href={`/reports/${report.category}`} className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline">
                  <span>View family</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <GlassCard className="!p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">Recent Runs</h2>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                The latest generated or scheduled exports across all report families.
              </p>
            </div>
            <Badge variant="secondary" className="h-5 text-[0.6rem]">
              {data.recentRuns.length}
            </Badge>
          </div>

          <div className="space-y-2">
            {data.recentRuns.map((run) => (
              <div key={run.id} className="flex items-center gap-3 rounded-lg border border-[var(--border)]/40 px-3 py-2.5">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                  {run.format === "PDF" ? <FileBarChart className="size-4" /> : <FileSpreadsheet className="size-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[var(--foreground)]">{run.name}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{run.generatedAt}</p>
                </div>
                <Badge
                  className={cn(
                    "h-5 border-0 text-[0.6rem]",
                    run.status === "Scheduled"
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                  )}
                >
                  {run.status}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="!p-4 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-[var(--foreground)]">Secondary Views</h2>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              Keep existing specialty surfaces accessible while the new reporting hub becomes the main entry point.
            </p>
          </div>

          <div className="space-y-2">
            <Link
              href="/analytics"
              className="flex items-center justify-between rounded-lg border border-[var(--border)]/40 px-3 py-3 transition-colors hover:bg-[var(--muted)]/20"
            >
              <div>
                <p className="text-sm font-medium text-[var(--foreground)]">Portfolio Analytics</p>
                <p className="text-xs text-[var(--muted-foreground)]">Existing benchmarking and trend dashboard.</p>
              </div>
              <ArrowRight className="size-3.5 text-[var(--primary)]" />
            </Link>
            <Link
              href="/billing/reports"
              className="flex items-center justify-between rounded-lg border border-[var(--border)]/40 px-3 py-3 transition-colors hover:bg-[var(--muted)]/20"
            >
              <div>
                <p className="text-sm font-medium text-[var(--foreground)]">Legacy Financial Report Page</p>
                <p className="text-xs text-[var(--muted-foreground)]">Billing-specific report launcher kept as a secondary workflow.</p>
              </div>
              <ArrowRight className="size-3.5 text-[var(--primary)]" />
            </Link>
            <Link
              href="/residents/archives"
              className="flex items-center justify-between rounded-lg border border-[var(--border)]/40 px-3 py-3 transition-colors hover:bg-[var(--muted)]/20"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-[var(--foreground)]">Resident Archives</p>
                  <Badge variant="secondary" className="h-5 text-[0.6rem]">
                    {archives.summary.archivedCount}
                  </Badge>
                </div>
                <p className="text-xs text-[var(--muted-foreground)]">
                  Historical discharges, hospital holds, and record-completeness review.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Archive className="size-3.5 text-[var(--muted-foreground)]" />
                <ArrowRight className="size-3.5 text-[var(--primary)]" />
              </div>
            </Link>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
