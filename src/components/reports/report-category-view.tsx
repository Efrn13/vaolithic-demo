"use client"

import Link from "next/link"
import {
  ArrowRight,
  Building2,
  DollarSign,
  Download,
  FileSpreadsheet,
  FileText,
  Sparkles,
  Stethoscope,
} from "lucide-react"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { buttonVariants } from "@/components/ui/button"
import { useCommunity } from "@/providers/community-provider"
import { getReportsData, type ReportCategory, type ReportRunStatus } from "@/data/reports"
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
  tone: "red" | "amber" | "blue" | "muted"
}) {
  const valueColor =
    tone === "red"
      ? "text-red-600 dark:text-red-400"
      : tone === "amber"
        ? "text-amber-600 dark:text-amber-400"
        : tone === "blue"
          ? "text-blue-600 dark:text-blue-400"
          : "text-[var(--muted-foreground)]"

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-2.5 py-1 text-[0.7rem] leading-none">
      <Icon className="size-3 text-[var(--muted-foreground)]" />
      <span className={cn("font-semibold tabular-nums", valueColor)}>{value}</span>
      <span className="text-[var(--muted-foreground)]">{label}</span>
    </span>
  )
}

function reportStatusBadge(status: ReportRunStatus) {
  return status === "Scheduled"
    ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
}

function categoryIcon(category: ReportCategory) {
  switch (category) {
    case "clinical":
      return Stethoscope
    case "operations":
      return Building2
    case "financial":
      return DollarSign
  }
}

function exportIcon(format: string) {
  return format === "PDF" ? FileText : FileSpreadsheet
}

export function ReportCategoryView({ category }: { category: ReportCategory }) {
  const { currentCommunity } = useCommunity()
  const data = getReportsData(currentCommunity.id)
  const categorySummary = data.categories.find((item) => item.id === category)
  const reports = data.reports.filter((report) => report.category === category)
  const runs = data.recentRuns.filter((run) => run.category === category)
  const signals = data.categorySignals[category] ?? []
  const Icon = categoryIcon(category)

  if (!categorySummary) return null

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title={`${categorySummary.label} Reports`}
        description={`${categorySummary.description} for ${currentCommunity.name}`}
      >
        <Link href="/reports" className={buttonVariants({ variant: "outline", size: "sm" })}>
          <ArrowRight className="mr-1.5 size-3.5 rotate-180" />
          All Reports
        </Link>
      </PageHeader>

      <div className="flex flex-wrap gap-2">
        <StatChip icon={Icon} value={reports.length} label="reports" tone="muted" />
        <StatChip icon={Download} value={runs.filter((run) => run.status === "Ready").length} label="ready exports" tone="blue" />
        <StatChip icon={FileSpreadsheet} value={runs.filter((run) => run.status === "Scheduled").length} label="scheduled" tone="amber" />
      </div>

      {signals.length > 0 && (
        <div className="flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2">
          <Sparkles className="size-3.5 shrink-0 text-blue-500" />
          <p className="text-xs text-[var(--foreground)]">{signals.join(" · ")}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {reports.map((report) => (
          <GlassCard key={report.id} className="!p-4 space-y-4">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold text-[var(--foreground)]">{report.title}</h2>
                  <Badge variant="secondary" className="h-5 text-[0.6rem]">
                    {report.totalRows} rows
                  </Badge>
                </div>
                <p className="mt-1 text-xs leading-5 text-[var(--muted-foreground)]">{report.description}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {report.exportFormats.map((format) => {
                  const ExportIcon = exportIcon(format)
                  return (
                    <Button key={format} variant="outline" size="xs">
                      <ExportIcon className="mr-1 size-3" />
                      {format}
                    </Button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
                <p className="text-xs text-[var(--muted-foreground)]">Primary metric</p>
                <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">{report.primaryMetric}</p>
              </div>
              <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
                <p className="text-xs text-[var(--muted-foreground)]">Context</p>
                <p className="mt-1 text-sm font-medium text-[var(--foreground)]">{report.metricDetail}</p>
                <p className="mt-1 text-[0.7rem] text-[var(--muted-foreground)]">{report.cadenceLabel}</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--border)]/40">
              <div className="grid bg-[var(--muted)]/20 px-3 py-2 text-[0.65rem] font-medium uppercase tracking-wide text-[var(--muted-foreground)]" style={{ gridTemplateColumns: `repeat(${report.previewColumns.length}, minmax(0, 1fr))` }}>
                {report.previewColumns.map((column) => (
                  <div key={column}>{column}</div>
                ))}
              </div>

              <div className="divide-y divide-[var(--border)]/30">
                {report.previewRows.map((row) => (
                  <div key={row.id} className="grid px-3 py-2.5 text-xs text-[var(--foreground)]" style={{ gridTemplateColumns: `repeat(${report.previewColumns.length}, minmax(0, 1fr))` }}>
                    {row.cells.map((cell, index) => (
                      <div key={`${row.id}-${index}`} className={cn("truncate pr-2", index === 0 && row.residentId ? "font-medium text-[var(--primary)]" : "")}>
                        {index === 0 && row.residentId ? (
                          <Link href={`/residents/${row.residentId}`} className="hover:underline">
                            {cell}
                          </Link>
                        ) : (
                          cell
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {report.linkedModule && (
              <div className="flex items-center justify-between gap-3">
                <span className="text-[0.7rem] text-[var(--muted-foreground)]">Linked module</span>
                <Link href={report.linkedModule.href} className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline">
                  <span>{report.linkedModule.label}</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            )}
          </GlassCard>
        ))}
      </div>

      <GlassCard className="!p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[var(--foreground)]">Recent Runs</h2>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              Recently generated and scheduled exports in this report family.
            </p>
          </div>
          <Badge variant="secondary" className="h-5 text-[0.6rem]">
            {runs.length}
          </Badge>
        </div>

        <div className="space-y-2">
          {runs.map((run) => {
            const ExportIcon = exportIcon(run.format)
            return (
              <div key={run.id} className="flex items-center gap-3 rounded-lg border border-[var(--border)]/40 px-3 py-2.5">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                  <ExportIcon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[var(--foreground)]">{run.name}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{run.generatedAt}</p>
                </div>
                <Badge className={cn("h-5 border-0 text-[0.6rem]", reportStatusBadge(run.status))}>
                  {run.status}
                </Badge>
                <Badge variant="secondary" className="h-5 text-[0.6rem]">
                  {run.format}
                </Badge>
              </div>
            )
          })}
        </div>
      </GlassCard>
    </div>
  )
}
