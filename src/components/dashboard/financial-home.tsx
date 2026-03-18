"use client"

import Link from "next/link"
import { ArrowRight, Download, TriangleAlert } from "lucide-react"
import {
  type DashboardControlCenterData,
  type DashboardFinancialCard,
} from "@/data/dashboard-control-center"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

function toneClasses(tone: DashboardFinancialCard["tone"]) {
  switch (tone) {
    case "red":
      return "text-red-600 dark:text-red-400"
    case "amber":
      return "text-amber-600 dark:text-amber-400"
    case "blue":
      return "text-blue-600 dark:text-blue-400"
    case "green":
      return "text-emerald-600 dark:text-emerald-400"
    default:
      return "text-[var(--foreground)]"
  }
}

export function FinancialHome({
  cards,
  payerMix,
  revenueRisks,
  recentRuns,
}: DashboardControlCenterData["financial"]) {
  return (
    <div className="space-y-6 px-6 pb-6 sm:px-8 sm:pb-8 animate-page-in">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-4">
        {cards.map((card) => (
          <GlassCard key={card.id} className="!p-4 space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
              {card.title}
            </p>
            <p className={cn("text-3xl font-semibold tracking-tight", toneClasses(card.tone))}>
              {card.value}
            </p>
            <p className="text-sm leading-6 text-[var(--muted-foreground)]">
              {card.detail}
            </p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="!p-4 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">Payer Mix</h2>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                Monthly recurring revenue distribution across Oxnard’s active
                resident census.
              </p>
            </div>
            <Badge variant="secondary" className="h-5 rounded-full px-2 text-[0.65rem]">
              {payerMix.length} payers
            </Badge>
          </div>

          <div className="space-y-3">
            {payerMix.map((entry) => (
              <div key={entry.name} className="space-y-1.5">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-[var(--foreground)]">{entry.name}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {entry.count} residents · ${entry.revenue.toLocaleString()}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-[var(--foreground)]">
                    {entry.pct}%
                  </p>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[var(--muted)]/40">
                  <div
                    className="h-full rounded-full bg-[var(--primary)]"
                    style={{ width: `${Math.max(entry.pct, 8)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <Link
              href="/billing"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline"
            >
              Open billing workspace
              <ArrowRight className="size-3" />
            </Link>
          </div>
        </GlassCard>

        <GlassCard className="!p-4 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">Revenue Risks</h2>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                Cross-functional issues currently threatening collections or move-in revenue.
              </p>
            </div>
            <Badge variant="secondary" className="h-5 rounded-full px-2 text-[0.65rem]">
              {revenueRisks.length}
            </Badge>
          </div>

          <div className="space-y-2">
            {revenueRisks.map((risk) => (
              <div
                key={risk.id}
                className="flex items-start gap-3 rounded-xl border border-red-500/15 bg-red-500/5 px-3 py-3"
              >
                <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-600 dark:text-red-400">
                  <TriangleAlert className="size-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--foreground)]">
                    {risk.description}
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    {risk.category} · ${risk.amount.toLocaleString()} at risk
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <Link
              href="/reports/financial"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline"
            >
              Open financial reports
              <ArrowRight className="size-3" />
            </Link>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="!p-4 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[var(--foreground)]">
              Recent Financial Exports
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              Report runs that are ready for handoff to regional operators,
              finance, or ownership.
            </p>
          </div>
          <Badge variant="secondary" className="h-5 rounded-full px-2 text-[0.65rem]">
            {recentRuns.length}
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {recentRuns.map((run) => (
            <div
              key={run.id}
              className="flex items-center gap-3 rounded-xl border border-[var(--border)]/40 bg-[var(--card)]/70 px-3 py-3"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                <Download className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[var(--foreground)]">
                  {run.name}
                </p>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {run.format} · {run.generatedAt}
                </p>
              </div>
              <Badge variant="secondary" className="h-5 rounded-full px-2 text-[0.65rem]">
                {run.status}
              </Badge>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
