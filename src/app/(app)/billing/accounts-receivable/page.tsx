"use client"

import { useCommunity } from "@/providers/community-provider"
import { getBillingData } from "@/data/billing"
import type { AccountStatus } from "@/data/billing"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import {
  DollarSign,
  Clock,
  Timer,
  AlertTriangle,
  ChevronRight,
} from "lucide-react"

/* ── Helpers ──────────────────────────────────────────────── */

function fmtCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n)
}

const statusStyle: Record<AccountStatus, string> = {
  Current: "bg-emerald-500/10 text-emerald-600",
  "Follow Up": "bg-blue-500/10 text-blue-600",
  "Past Due": "bg-amber-500/10 text-amber-600",
  Collections: "bg-red-500/10 text-red-600",
}

const bucketDot: Record<string, string> = {
  Current: "bg-emerald-500",
  "30 days": "bg-blue-500",
  "60 days": "bg-amber-500",
  "90+ days": "bg-red-500",
}

/* ── Page ─────────────────────────────────────────────────── */

export default function AccountsReceivablePage() {
  const { currentCommunity } = useCommunity()
  const data = getBillingData(currentCommunity.id)
  const { arAging, outstandingAccounts, summary } = data

  const totalAR = summary.outstandingAR

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Accounts Receivable"
        description={`AR aging and collections for ${currentCommunity.name}`}
      />

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Outstanding"
          value={fmtCurrency(totalAR)}
          subtitle={`${outstandingAccounts.length} accounts`}
          icon={<DollarSign className="size-5" />}
        />
        <StatCard
          title="Current (0-30d)"
          value={fmtCurrency(arAging.find((b) => b.label === "Current")?.amount ?? 0)}
          subtitle={`${arAging.find((b) => b.label === "Current")?.count ?? 0} accounts`}
          icon={<Clock className="size-5" />}
        />
        <StatCard
          title="30-60 Days"
          value={fmtCurrency(arAging.find((b) => b.label === "30 days")?.amount ?? 0)}
          subtitle={`${arAging.find((b) => b.label === "30 days")?.count ?? 0} accounts`}
          icon={<Timer className="size-5" />}
        />
        <StatCard
          title="60+ Days"
          value={fmtCurrency(
            (arAging.find((b) => b.label === "60 days")?.amount ?? 0) +
              (arAging.find((b) => b.label === "90+ days")?.amount ?? 0),
          )}
          subtitle={`${
            (arAging.find((b) => b.label === "60 days")?.count ?? 0) +
            (arAging.find((b) => b.label === "90+ days")?.count ?? 0)
          } accounts`}
          icon={<AlertTriangle className="size-5" />}
        />
      </div>

      {/* AR Aging Summary Table */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            AR Aging Summary
          </h3>
          <span className="text-xs text-[var(--muted-foreground)]">
            Total: {fmtCurrency(totalAR)}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  Aging Bucket
                </th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  Count
                </th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  Amount
                </th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  % of Total
                </th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)] pl-4">
                  Distribution
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]/30">
              {arAging.map((bucket) => {
                const pct = totalAR > 0 ? Math.round((bucket.amount / totalAR) * 100) : 0
                return (
                  <tr
                    key={bucket.label}
                    className="transition-colors hover:bg-[var(--muted)]/30"
                  >
                    <td className="py-3 text-[var(--foreground)]">
                      <div className="flex items-center gap-2">
                        <div
                          className={`size-2 rounded-full ${bucketDot[bucket.label] ?? "bg-zinc-500"}`}
                        />
                        <span className="font-medium">{bucket.label}</span>
                      </div>
                    </td>
                    <td className="py-3 text-right font-mono text-[var(--foreground)]">
                      {bucket.count}
                    </td>
                    <td className="py-3 text-right font-mono text-[var(--foreground)]">
                      {fmtCurrency(bucket.amount)}
                    </td>
                    <td className="py-3 text-right">
                      <Badge variant="secondary" className="text-[0.65rem]">
                        {pct}%
                      </Badge>
                    </td>
                    <td className="py-3 pl-4">
                      <div className="h-2 w-full max-w-[200px] overflow-hidden rounded-full bg-[var(--muted)]/50">
                        <div
                          className={`h-full rounded-full ${bucketDot[bucket.label] ?? "bg-zinc-500"}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr className="border-t border-[var(--border)]/50">
                <td className="pt-3 font-semibold text-[var(--foreground)]">
                  Total
                </td>
                <td className="pt-3 text-right font-mono font-semibold text-[var(--foreground)]">
                  {arAging.reduce((s, b) => s + b.count, 0)}
                </td>
                <td className="pt-3 text-right font-mono font-semibold text-[var(--foreground)]">
                  {fmtCurrency(totalAR)}
                </td>
                <td className="pt-3 text-right font-mono font-semibold text-[var(--foreground)]">
                  100%
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </GlassCard>

      {/* Outstanding Accounts */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="px-4 py-3 flex items-center justify-between border-b border-[var(--border)]/50">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Outstanding Accounts
          </h3>
          <Badge variant="secondary" className="text-xs">
            {outstandingAccounts.length} accounts
          </Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]/50">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  Resident / Payer
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  Unit
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  Balance
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  Days
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  Last Payment
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  Status
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]/30">
              {outstandingAccounts.map((acct) => (
                <tr
                  key={acct.id}
                  className="transition-colors hover:bg-[var(--muted)]/50 cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-[var(--foreground)] text-xs">
                        {acct.resident}
                      </p>
                      <p className="text-[0.65rem] text-[var(--muted-foreground)]">
                        {acct.payer}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[var(--foreground)]">
                    {acct.unit}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-medium text-[var(--foreground)] text-xs">
                    {fmtCurrency(acct.balance)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`font-mono text-xs ${
                        acct.daysOutstanding > 90
                          ? "text-red-600 font-semibold"
                          : acct.daysOutstanding > 60
                            ? "text-amber-600"
                            : "text-[var(--foreground)]"
                      }`}
                    >
                      {acct.daysOutstanding}d
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[var(--muted-foreground)] text-xs">
                    {acct.lastPayment}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${statusStyle[acct.status]}`}
                    >
                      {acct.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <ChevronRight className="size-3.5 text-[var(--muted-foreground)]/50" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Footer */}
        <div className="border-t border-[var(--border)]/50 px-4 py-3 flex items-center justify-between text-xs text-[var(--muted-foreground)]">
          <span>
            {outstandingAccounts.length} accounts &middot;{" "}
            {fmtCurrency(totalAR)} outstanding
          </span>
          <div className="flex items-center gap-3">
            {arAging
              .filter((b) => b.count > 0)
              .map((b) => (
                <span key={b.label} className="flex items-center gap-1">
                  <div
                    className={`size-1.5 rounded-full ${bucketDot[b.label] ?? "bg-zinc-500"}`}
                  />
                  {b.label}
                </span>
              ))}
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
