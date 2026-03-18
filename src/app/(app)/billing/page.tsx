"use client"

import Link from "next/link"
import { useMemo } from "react"
import {
  AlertTriangle, Sparkles, DollarSign, TrendingUp, Clock,
  FileText, ArrowRightLeft, Users, ArrowRight,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getBillingData } from "@/data/billing"
import { getCareLevelWatchData, type CareLevelReviewStatus } from "@/data/care-level-watch"
import type { BillingSeverity, TransactionStatus } from "@/data/billing"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Sparkline } from "@/components/charts/sparkline"
import { chartColors } from "@/lib/constants"

/* --- Severity dot ------------------------------------------------------- */
function SeverityDot({ level }: { level: BillingSeverity }) {
  const bg =
    level === "critical" ? "bg-red-500"
      : level === "high" ? "bg-amber-400"
        : "bg-blue-400"
  return <span className={cn("mt-[5px] inline-block size-1.5 shrink-0 rounded-full", bg)} />
}

/* --- Stat chip ---------------------------------------------------------- */
function StatChip({
  icon: Icon,
  count,
  label,
  tone,
}: {
  icon: React.ElementType
  count: number | string
  label: string
  tone: "red" | "amber" | "muted"
}) {
  const sparkColor =
    tone === "red" ? "#E5484D" : tone === "amber" ? "#F5A524" : chartColors.primary
  const spark = useMemo(() => {
    const seed = typeof count === "number" ? count : Number(String(count).replace(/[^0-9]/g, "")) || 0
    const base = 52 + Math.min(22, (seed % 30))
    return Array.from({ length: 14 }, (_, i) => Math.round(base + Math.sin(i * 0.7) * 7 + (seed % 5)))
  }, [count, label])

  const countColor =
    tone === "red" && count !== 0
      ? "text-red-600 dark:text-red-400"
      : tone === "amber" && count !== 0
        ? "text-amber-600 dark:text-amber-400"
        : "text-[var(--muted-foreground)]"

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-2.5 py-1 text-[0.7rem] leading-none">
      <Icon className="size-3 text-[var(--muted-foreground)]" />
      <span className={cn("font-semibold tabular-nums", countColor)}>{count}</span>
      <span className="text-[var(--muted-foreground)]">{label}</span>
      <span className="ml-1 w-14 opacity-85">
        <Sparkline data={spark} color={sparkColor} />
      </span>
    </span>
  )
}

/* --- Card header -------------------------------------------------------- */
function CardHeader({
  icon: Icon,
  title,
  badgeCount,
  badgeTone,
}: {
  icon: React.ElementType
  title: string
  badgeCount: number
  badgeTone?: "red" | "amber" | "neutral"
}) {
  const badgeBg =
    badgeTone === "red" && badgeCount > 0
      ? "bg-red-500/15 text-red-600 dark:text-red-400"
      : badgeTone === "amber" && badgeCount > 0
        ? "bg-amber-400/15 text-amber-600 dark:text-amber-400"
        : "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"

  return (
    <div className="flex items-center gap-2">
      <Icon className="size-4 text-[var(--muted-foreground)]" />
      <span className="text-sm font-semibold text-[var(--foreground)]">{title}</span>
      <span className={cn("ml-auto inline-flex h-5 items-center rounded-full px-1.5 text-[0.65rem] font-semibold tabular-nums", badgeBg)}>
        {badgeCount}
      </span>
    </div>
  )
}

/* --- Status badge ------------------------------------------------------- */
function TxStatusBadge({ status }: { status: TransactionStatus }) {
  const styles: Record<TransactionStatus, string> = {
    Paid: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    Pending: "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    Overdue: "bg-red-500/10 text-red-600 dark:text-red-400",
    Denied: "bg-red-500/10 text-red-600 dark:text-red-400",
  }
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[status])}>
      {status}
    </span>
  )
}

/* --- Currency formatter ------------------------------------------------- */
function fmtCurrency(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

function CareLevelStatusBadge({ status }: { status: CareLevelReviewStatus }) {
  const styles: Record<CareLevelReviewStatus, string> = {
    urgent: "bg-red-500/10 text-red-600 dark:text-red-400",
    ready: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    "pending-billing": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    monitoring: "bg-[var(--muted)] text-[var(--muted-foreground)]",
  }

  const labels: Record<CareLevelReviewStatus, string> = {
    urgent: "Urgent",
    ready: "Ready",
    "pending-billing": "Pending Billing",
    monitoring: "Monitoring",
  }

  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[status])}>
      {labels[status]}
    </span>
  )
}

/* ======================================================================== */
export default function BillingPage() {
  const { currentCommunity } = useCommunity()
  const data = getBillingData(currentCommunity.id)
  const careLevelWatch = getCareLevelWatchData(currentCommunity.id)

  return (
    <div className="space-y-6 p-6">
      {/* ── Header + stat chips ────────────────────────────────── */}
      <div>
        <PageHeader
          title="Revenue"
          description={`Revenue health for ${currentCommunity.name}`}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <StatChip icon={DollarSign} count={fmtCurrency(data.summary.monthlyRevenue)} label="monthly" tone="muted" />
          <StatChip icon={TrendingUp} count={`${data.summary.collectionsRate}%`} label="collections" tone="muted" />
          <StatChip icon={Clock} count={fmtCurrency(data.summary.outstandingAR)} label="outstanding AR" tone="amber" />
          <StatChip icon={AlertTriangle} count={fmtCurrency(data.summary.revenueAtRisk)} label="at risk" tone="red" />
        </div>
      </div>

      {/* ── AI signal strip ────────────────────────────────────── */}
      {data.aiSignals.length > 0 && (
        <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-amber-500" />
          <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
            {data.aiSignals.join(" · ")}
          </p>
        </div>
      )}

      {/* ── Care level revenue capture ───────────────────────────── */}
      <GlassCard className="!p-4 space-y-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ArrowRightLeft className="size-4 text-[var(--muted-foreground)]" />
              <span className="text-sm font-semibold text-[var(--foreground)]">
                Care Level Revenue Capture
              </span>
            </div>
            <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)] max-w-3xl">
              Translate care-level changes into billing-ready actions.
            </p>
            <details className="mt-2 max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--secondary)]/40 px-3 py-2.5">
              <summary className="cursor-pointer list-none text-xs font-semibold text-[var(--foreground)]">
                Show details
              </summary>
              <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                Clinical assessments roll into staffing + billing deltas so finance can see what’s waiting on chart completion versus posting.
              </p>
            </details>
          </div>
          <Badge variant="secondary" className="w-fit text-xs">
            {careLevelWatch.summary.pendingBillingUpdates} pending billing touches
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <StatChip icon={DollarSign} count={fmtCurrency(careLevelWatch.summary.monthlyRevenueOpportunity)} label="monthly opportunity" tone="muted" />
          <StatChip icon={AlertTriangle} count={fmtCurrency(careLevelWatch.summary.monthlyRevenuePendingBilling)} label="not yet posted" tone="red" />
          <StatChip icon={Users} count={`${careLevelWatch.summary.staffingHoursDeltaWeekly} hrs`} label="weekly staffing delta" tone="amber" />
        </div>

        <div className="space-y-2">
          {careLevelWatch.items.map((item) => (
            <div key={item.id} className="rounded-xl border border-[var(--border)]/40 bg-[var(--card)]/70 px-3 py-3">
              <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/residents/${item.residentId}`}
                      className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
                    >
                      {item.residentName}
                    </Link>
                    <span className="text-xs text-[var(--muted-foreground)]">{item.room}</span>
                    <CareLevelStatusBadge status={item.status} />
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    {item.currentCareLevel} to {item.recommendedCareLevel} · {item.assessmentType}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[var(--foreground)]">
                    {item.reason}
                  </p>
                </div>
                <div className="shrink-0 text-left lg:text-right">
                  <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    +{fmtCurrency(item.monthlyRevenueDelta)}/mo
                  </p>
                  <p className="mt-1 text-[0.65rem] text-[var(--muted-foreground)]">
                    {item.billingStatus}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.7rem]">
                <span>
                  <span className="text-[var(--muted-foreground)]">Billing owner </span>
                  <span className="font-medium text-[var(--foreground)]">{item.billingOwner}</span>
                </span>
                <span>
                  <span className="text-[var(--muted-foreground)]">Clinical owner </span>
                  <span className="font-medium text-[var(--foreground)]">{item.clinicalOwner}</span>
                </span>
                <span>
                  <span className="text-[var(--muted-foreground)]">Staffing </span>
                  <span className="font-medium text-[var(--foreground)]">{item.staffingImpactLabel}</span>
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-xs text-[var(--muted-foreground)]">
                  {item.nextAction}
                </p>
                <Link href="/clinical/assessments" className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline">
                  Open assessments
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* ── Billing alerts ─────────────────────────────────────── */}
      {data.alerts.length > 0 && (
        <GlassCard className="!p-4">
          <CardHeader icon={AlertTriangle} title="Revenue Alerts" badgeCount={data.alerts.length} badgeTone="red" />
          <div className="mt-3 space-y-3">
            {data.alerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-2">
                <SeverityDot level={alert.severity} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[var(--foreground)] leading-relaxed">{alert.text}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    {alert.resident && (
                      <span className="text-[0.65rem] text-[var(--muted-foreground)]">
                        {alert.resident} · {alert.unit}
                      </span>
                    )}
                    {alert.revenueImpact && (
                      <span className="text-[0.65rem] font-mono font-medium text-red-600 dark:text-red-400">
                        {fmtCurrency(alert.revenueImpact)}/mo
                      </span>
                    )}
                    {alert.aiAction && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[0.6rem] font-medium text-amber-700 dark:text-amber-300">
                        <Sparkles className="size-2.5" />
                        {alert.aiAction.label}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* ── Payer Mix + AR Aging ───────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Payer mix */}
        <GlassCard className="!p-4">
          <CardHeader icon={DollarSign} title="Payer Mix" badgeCount={data.payerMix.reduce((s, p) => s + p.count, 0)} badgeTone="neutral" />
          <div className="mt-3 space-y-3">
            {data.payerMix.map((payer) => (
              <div key={payer.name}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--foreground)]">{payer.name}</span>
                  <span className="text-[var(--muted-foreground)] tabular-nums">
                    {payer.count} residents · {fmtCurrency(payer.monthlyRevenue)}
                  </span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--muted)]/40">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${payer.pct}%` }}
                  />
                </div>
                <div className="mt-0.5 text-right text-[0.6rem] text-[var(--muted-foreground)] tabular-nums">{payer.pct}%</div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* AR Aging */}
        <GlassCard className="!p-4">
          <CardHeader icon={Clock} title="AR Aging" badgeCount={data.arAging.reduce((s, b) => s + b.count, 0)} badgeTone="amber" />
          <div className="mt-3 space-y-2">
            {data.arAging.map((bucket) => {
              const isOverdue = bucket.label !== "Current"
              return (
                <div key={bucket.label} className="flex items-center justify-between rounded-lg border border-[var(--border)]/50 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "inline-block size-2 rounded-full",
                      bucket.label === "Current" ? "bg-emerald-500"
                        : bucket.label === "30 days" ? "bg-amber-400"
                          : bucket.label === "60 days" ? "bg-orange-500"
                            : "bg-red-500",
                    )} />
                    <span className="text-xs font-medium text-[var(--foreground)]">{bucket.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[0.65rem] text-[var(--muted-foreground)]">{bucket.count} accts</span>
                    <span className={cn(
                      "text-xs font-mono font-semibold tabular-nums",
                      isOverdue && bucket.amount > 0 ? "text-red-600 dark:text-red-400" : "text-[var(--foreground)]",
                    )}>
                      {fmtCurrency(bucket.amount)}
                    </span>
                  </div>
                </div>
              )
            })}
            <div className="pt-1 text-right text-[0.65rem] text-[var(--muted-foreground)]">
              Total outstanding: <span className="font-mono font-semibold text-[var(--foreground)]">{fmtCurrency(data.summary.outstandingAR)}</span>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* ── Recent Transactions ────────────────────────────────── */}
      <GlassCard className="!p-0 overflow-hidden">
        <div className="px-4 pt-4 pb-2">
          <CardHeader icon={FileText} title="Recent Transactions" badgeCount={data.recentTransactions.length} badgeTone="neutral" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]/50">
                <th className="px-4 py-2 text-left text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Resident</th>
                <th className="px-4 py-2 text-left text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Unit</th>
                <th className="px-4 py-2 text-left text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Type</th>
                <th className="px-4 py-2 text-left text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Date</th>
                <th className="px-4 py-2 text-right text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Amount</th>
                <th className="px-4 py-2 text-right text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]/30">
              {data.recentTransactions.map((tx) => (
                <tr key={tx.id} className="transition-colors hover:bg-[var(--muted)]/30">
                  <td className="px-4 py-2.5 text-xs font-medium text-[var(--foreground)]">{tx.resident}</td>
                  <td className="px-4 py-2.5 text-xs font-mono text-[var(--muted-foreground)]">{tx.unit}</td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center rounded-full border border-[var(--border)]/50 px-1.5 py-0.5 text-[0.6rem] text-[var(--muted-foreground)]">
                      {tx.type}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-[var(--muted-foreground)]">{tx.date}</td>
                  <td className="px-4 py-2.5 text-right text-xs font-mono font-semibold text-[var(--foreground)] tabular-nums">{fmtCurrency(tx.amount)}</td>
                  <td className="px-4 py-2.5 text-right">
                    <TxStatusBadge status={tx.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-[var(--border)]/50 px-4 py-2.5 flex items-center justify-between text-[0.65rem] text-[var(--muted-foreground)]">
          <span>{data.recentTransactions.length} transactions shown</span>
          <span className="font-mono tabular-nums">
            Total: {fmtCurrency(data.recentTransactions.reduce((s, t) => s + t.amount, 0))}
          </span>
        </div>
      </GlassCard>
    </div>
  )
}
