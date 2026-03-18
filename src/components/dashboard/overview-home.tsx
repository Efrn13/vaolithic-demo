"use client"

import Link from "next/link"
import { AlertTriangle, ArrowRight, Sparkles } from "lucide-react"
import {
  type DashboardDebtWidget,
  type DashboardOverviewPanel,
} from "@/data/dashboard-control-center"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Sparkline } from "@/components/charts/sparkline"
import { chartColors } from "@/lib/constants"

function hashString(input: string) {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i)
    h |= 0
  }
  return h
}

function trendSeries(seedKey: string, length = 16) {
  const seed = hashString(seedKey)
  const base = 55 + (Math.abs(seed) % 18)
  const series = Array.from({ length }, (_, idx) => {
    const wobble = Math.sin((idx + 1) * 0.9 + seed / 100) * 6
    const drift = (idx - length / 2) * ((seed % 5) / 10)
    return Math.round(base + wobble + drift)
  })
  return series
}

function toneClasses(tone: DashboardDebtWidget["tone"]) {
  switch (tone) {
    case "red":
      return {
        badge: "bg-red-500/10 text-red-600 dark:text-red-400",
        accent: "border-red-500/20",
        value: "text-red-600 dark:text-red-400",
      }
    case "amber":
      return {
        badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
        accent: "border-amber-500/20",
        value: "text-amber-600 dark:text-amber-400",
      }
    case "blue":
      return {
        badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
        accent: "border-blue-500/20",
        value: "text-blue-600 dark:text-blue-400",
      }
    case "green":
      return {
        badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        accent: "border-emerald-500/20",
        value: "text-emerald-600 dark:text-emerald-400",
      }
    default:
      return {
        badge: "bg-[var(--muted)] text-[var(--muted-foreground)]",
        accent: "border-[var(--border)]/40",
        value: "text-[var(--foreground)]",
      }
  }
}

export function OverviewHome({
  panels,
  widgets,
  dateRangeLabel,
  departmentLabel,
}: {
  panels: DashboardOverviewPanel[]
  widgets: DashboardDebtWidget[]
  dateRangeLabel: string
  departmentLabel: string
}) {
  const prioritySignals = widgets
    .filter((widget) => widget.tone === "red" || widget.tone === "amber")
    .slice(0, 4)

  return (
    <div className="space-y-6 px-6 pb-6 sm:px-8 sm:pb-8 animate-page-in">
      <GlassCard className="!p-4 space-y-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                <Sparkles className="size-4" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[var(--foreground)]">
                  AI Cross-Functional Snapshot
                </h2>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {departmentLabel} lens · {dateRangeLabel}
                </p>
              </div>
            </div>
            <details className="mt-3 max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--secondary)]/40 px-3 py-2.5">
              <summary className="cursor-pointer list-none text-xs font-semibold text-[var(--foreground)]">
                Why this view exists
              </summary>
              <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                A cross-functional operator surface: staffing stress, care debt, move-in friction,
                compliance exposure, and revenue protection — summarized into signals with clear next actions.
              </p>
            </details>
          </div>

          <Badge variant="secondary" className="h-6 w-fit rounded-full px-2.5 text-[0.65rem]">
            {prioritySignals.length} active pressure points
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-4">
          {prioritySignals.map((signal) => {
            const tone = toneClasses(signal.tone)
            const sparkColor =
              signal.tone === "red"
                ? "#E5484D"
                : signal.tone === "amber"
                  ? "#F5A524"
                  : chartColors.primary
            return (
              <Link
                key={signal.id}
                href={signal.href}
                className={cn(
                  "rounded-xl border bg-[var(--card)]/70 p-3 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]",
                  tone.accent
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[var(--muted-foreground)]">
                    {signal.label}
                  </p>
                  <AlertTriangle className={cn("size-3.5", tone.value)} />
                </div>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <p className={cn("text-xl font-semibold tracking-tight", tone.value)}>
                    {signal.value}
                  </p>
                  <div className="w-24 opacity-90">
                    <Sparkline
                      data={trendSeries(`${signal.id}:${dateRangeLabel}:${departmentLabel}`)}
                      color={sparkColor}
                    />
                  </div>
                </div>
                <p className="mt-1 text-xs leading-5 text-[var(--muted-foreground)]">
                  {signal.detail}
                </p>
              </Link>
            )
          })}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 2xl:grid-cols-3">
        {panels.map((panel) => {
          const tone = toneClasses(panel.tone)
          const sparkColor =
            panel.tone === "red"
              ? "#E5484D"
              : panel.tone === "amber"
                ? "#F5A524"
                : panel.tone === "blue"
                  ? "#3B82F6"
                  : panel.tone === "green"
                    ? chartColors.primary
                    : chartColors.secondary
          return (
            <GlassCard key={panel.id} className="!p-4 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                    {panel.title}
                  </p>
                  <p className={cn("mt-2 text-2xl font-semibold tracking-tight", tone.value)}>
                    {panel.metric}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <p className="text-sm leading-6 text-[var(--muted-foreground)]">
                      {panel.detail}
                    </p>
                    <div className="w-28 shrink-0 opacity-90">
                      <Sparkline
                        data={trendSeries(`${panel.id}:${dateRangeLabel}:${departmentLabel}`)}
                        color={sparkColor}
                      />
                    </div>
                  </div>
                </div>
                <Badge className={cn("border-0 rounded-full px-2.5", tone.badge)}>
                  Live
                </Badge>
              </div>

              <div className="space-y-2">
                {panel.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex items-start gap-2 rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 px-3 py-2.5"
                  >
                    <span className={cn("mt-1 size-2 shrink-0 rounded-full", tone.value)} />
                    <p className="text-xs leading-5 text-[var(--foreground)]">{bullet}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-1">
                <Link
                  href={panel.href}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline"
                >
                  Open module
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </GlassCard>
          )
        })}
      </div>
    </div>
  )
}
