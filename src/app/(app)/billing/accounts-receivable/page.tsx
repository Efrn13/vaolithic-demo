"use client"

import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DollarSign,
  Clock,
  AlertTriangle,
  Timer,
  CalendarClock,
  ArrowRight,
} from "lucide-react"

/* ── Mock Data ────────────────────────────────────────────── */

const agingBuckets = [
  { bucket: "Current (0-30 days)", count: 42, amount: 86_400, pct: 46.9 },
  { bucket: "30-60 Days", count: 18, amount: 48_200, pct: 26.2 },
  { bucket: "60-90 Days", count: 8, amount: 27_620, pct: 15.0 },
  { bucket: "90+ Days", count: 5, amount: 22_100, pct: 11.9 },
]

const topOutstandingAccounts = [
  { id: 1, name: "Harold Martinez", payer: "Medicaid", balance: 14_200, daysOutstanding: 112, lastPayment: "Sep 18, 2024", status: "Collections" },
  { id: 2, name: "George Wilson", payer: "Medicaid", balance: 11_800, daysOutstanding: 95, lastPayment: "Oct 3, 2024", status: "Past Due" },
  { id: 3, name: "Patricia Brown", payer: "Medicare", balance: 9_600, daysOutstanding: 68, lastPayment: "Nov 1, 2024", status: "Past Due" },
  { id: 4, name: "William Taylor", payer: "LTC Insurance", balance: 7_450, daysOutstanding: 45, lastPayment: "Nov 22, 2024", status: "Follow Up" },
  { id: 5, name: "Robert Williams", payer: "Medicare", balance: 5_200, daysOutstanding: 32, lastPayment: "Dec 8, 2024", status: "Follow Up" },
]

/* ── Helpers ──────────────────────────────────────────────── */

function fmtCurrency(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

function accountStatusBadge(status: string) {
  switch (status) {
    case "Collections":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
    case "Past Due":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    case "Follow Up":
      return "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]"
    default:
      return "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400"
  }
}

/* ── Page ─────────────────────────────────────────────────── */

export default function AccountsReceivablePage() {
  const { currentCommunity } = useCommunity()

  const totalAR = agingBuckets.reduce((s, b) => s + b.amount, 0)

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Accounts Receivable"
        description={`AR aging and collections for ${currentCommunity.name}`}
      />

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Total AR"
          value={fmtCurrency(totalAR)}
          subtitle="All outstanding"
          trend={{ value: -8.2, label: "vs last month" }}
          icon={<DollarSign className="size-5" />}
        />
        <StatCard
          title="Current"
          value={fmtCurrency(86_400)}
          subtitle="0-30 days"
          trend={{ value: 3.1, label: "vs last month" }}
          icon={<Clock className="size-5" />}
        />
        <StatCard
          title="30-60 Days"
          value={fmtCurrency(48_200)}
          subtitle="18 accounts"
          trend={{ value: -5.4, label: "vs last month" }}
          icon={<Timer className="size-5" />}
        />
        <StatCard
          title="60-90 Days"
          value={fmtCurrency(27_620)}
          subtitle="8 accounts"
          trend={{ value: -12, label: "vs last month" }}
          icon={<CalendarClock className="size-5" />}
        />
        <StatCard
          title="90+ Days"
          value={fmtCurrency(22_100)}
          subtitle="5 accounts"
          trend={{ value: -18, label: "vs last month" }}
          icon={<AlertTriangle className="size-5" />}
        />
      </div>

      {/* AR Aging Table */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">AR Aging Summary</h3>
          <Button variant="ghost" size="xs" className="gap-1 text-primary">
            Export <ArrowRight className="size-3" />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Aging Bucket</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Count</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Amount</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">% of Total</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground pl-4">Distribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {agingBuckets.map((bucket) => (
                <tr key={bucket.bucket} className="transition-colors hover:bg-muted/30">
                  <td className="py-3 font-medium text-foreground">{bucket.bucket}</td>
                  <td className="py-3 text-right font-mono text-foreground">{bucket.count}</td>
                  <td className="py-3 text-right font-mono text-foreground">{fmtCurrency(bucket.amount)}</td>
                  <td className="py-3 text-right">
                    <Badge
                      variant="secondary"
                      className={
                        bucket.pct <= 20
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : bucket.pct <= 30
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            : "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]"
                      }
                    >
                      {bucket.pct}%
                    </Badge>
                  </td>
                  <td className="py-3 pl-4">
                    <div className="h-2 w-full max-w-[200px] overflow-hidden rounded-full bg-muted/50">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${bucket.pct}%`,
                          background:
                            bucket.pct <= 20
                              ? "#76FB91"
                              : bucket.pct <= 30
                                ? "#f59e0b"
                                : "#5CE07A",
                        }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-border/50">
                <td className="pt-3 font-semibold text-foreground">Total</td>
                <td className="pt-3 text-right font-mono font-semibold text-foreground">
                  {agingBuckets.reduce((s, b) => s + b.count, 0)}
                </td>
                <td className="pt-3 text-right font-mono font-semibold text-foreground">
                  {fmtCurrency(totalAR)}
                </td>
                <td className="pt-3 text-right font-mono font-semibold text-foreground">100%</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </GlassCard>

      {/* Top Outstanding Accounts */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Top Outstanding Accounts</h3>
          <Badge variant="secondary" className="text-xs">
            {topOutstandingAccounts.length} accounts
          </Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Resident / Payer</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Balance</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Days Outstanding</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Last Payment</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {topOutstandingAccounts.map((acct) => (
                <tr key={acct.id} className="transition-colors hover:bg-muted/30">
                  <td className="py-3">
                    <div>
                      <p className="font-medium text-foreground">{acct.name}</p>
                      <p className="text-xs text-muted-foreground">{acct.payer}</p>
                    </div>
                  </td>
                  <td className="py-3 text-right font-mono font-medium text-foreground">{fmtCurrency(acct.balance)}</td>
                  <td className="py-3 text-right">
                    <span className={`font-mono ${acct.daysOutstanding > 90 ? "text-red-600 dark:text-red-400 font-semibold" : "text-foreground"}`}>
                      {acct.daysOutstanding}
                    </span>
                  </td>
                  <td className="py-3 text-muted-foreground">{acct.lastPayment}</td>
                  <td className="py-3">
                    <Badge variant="secondary" className={accountStatusBadge(acct.status)}>
                      {acct.status}
                    </Badge>
                  </td>
                  <td className="py-3 text-right">
                    <Button variant="ghost" size="xs" className="gap-1 text-primary">
                      View <ArrowRight className="size-3" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}
