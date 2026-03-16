"use client"

import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DollarSign,
  TrendingUp,
  Clock,
  FileText,
  ArrowRight,
} from "lucide-react"

/* ── Mock Data ────────────────────────────────────────────── */

const payerMix = [
  { name: "Private Pay", pct: 42, color: "#76FB91" },
  { name: "Medicare", pct: 28, color: "#5CE07A" },
  { name: "Medicaid", pct: 18, color: "#f59e0b" },
  { name: "LTC Insurance", pct: 12, color: "#A8FDB8" },
]

const collectionsTrend = [
  { month: "Aug 2024", billed: 1_285_400, collected: 1_221_130, rate: 95.0 },
  { month: "Sep 2024", billed: 1_310_200, collected: 1_257_792, rate: 96.0 },
  { month: "Oct 2024", billed: 1_298_750, collected: 1_246_800, rate: 96.0 },
  { month: "Nov 2024", billed: 1_342_600, collected: 1_295_108, rate: 96.5 },
  { month: "Dec 2024", billed: 1_356_800, collected: 1_316_096, rate: 97.0 },
  { month: "Jan 2025", billed: 1_384_200, collected: 1_342_674, rate: 97.0 },
]

const recentTransactions = [
  { id: 1, resident: "Margaret Johnson", amount: 6_850, type: "Monthly Rent", date: "Jan 2, 2025", status: "Paid" },
  { id: 2, resident: "Robert Williams", amount: 4_200, type: "Medicare Claim", date: "Jan 2, 2025", status: "Pending" },
  { id: 3, resident: "Eleanor Davis", amount: 7_500, type: "Monthly Rent", date: "Jan 1, 2025", status: "Paid" },
  { id: 4, resident: "Harold Martinez", amount: 3_150, type: "Medicaid Claim", date: "Dec 31, 2024", status: "Denied" },
  { id: 5, resident: "Dorothy Chen", amount: 5_800, type: "LTC Insurance", date: "Dec 30, 2024", status: "Paid" },
]

/* ── Helpers ──────────────────────────────────────────────── */

function fmtCurrency(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

/* ── Page ─────────────────────────────────────────────────── */

export default function BillingDashboardPage() {
  const { currentCommunity } = useCommunity()

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Billing Dashboard"
        description={`Revenue & collections overview for ${currentCommunity.name}`}
      >
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </Badge>
        </div>
      </PageHeader>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Monthly Revenue"
          value={fmtCurrency(1_384_200)}
          subtitle="January 2025"
          trend={{ value: 2.0, label: "vs last month" }}
          icon={<DollarSign className="size-5" />}
        />
        <StatCard
          title="Collections Rate"
          value="97.0%"
          subtitle="Rolling 30-day"
          trend={{ value: 0.5, label: "vs last month" }}
          icon={<TrendingUp className="size-5" />}
        />
        <StatCard
          title="Outstanding AR"
          value={fmtCurrency(184_320)}
          subtitle="$42,100 over 90 days"
          trend={{ value: -8.2, label: "vs last month" }}
          icon={<Clock className="size-5" />}
        />
        <StatCard
          title="Claims Pending"
          value={23}
          subtitle="$68,400 pending value"
          trend={{ value: -4, label: "vs last month" }}
          icon={<FileText className="size-5" />}
        />
      </div>

      {/* Revenue by Payer Mix */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Revenue by Payer Mix</h3>
          <Button variant="ghost" size="xs" className="gap-1 text-primary">
            View Details <ArrowRight className="size-3" />
          </Button>
        </div>
        <div className="space-y-4">
          {payerMix.map((payer) => (
            <div key={payer.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">{payer.name}</span>
                <span className="font-mono text-muted-foreground">{payer.pct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted/50">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${payer.pct}%`, background: payer.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Collections Trend */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Collections Trend</h3>
          <Badge variant="secondary" className="text-xs">6 months</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Month</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Billed</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Collected</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Rate %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {collectionsTrend.map((row) => (
                <tr key={row.month} className="transition-colors hover:bg-muted/30">
                  <td className="py-3 font-medium text-foreground">{row.month}</td>
                  <td className="py-3 text-right font-mono text-foreground">{fmtCurrency(row.billed)}</td>
                  <td className="py-3 text-right font-mono text-foreground">{fmtCurrency(row.collected)}</td>
                  <td className="py-3 text-right">
                    <Badge
                      variant="secondary"
                      className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    >
                      {row.rate}%
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Recent Transactions */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Recent Transactions</h3>
          <Button variant="ghost" size="xs" className="gap-1 text-primary">
            View All <ArrowRight className="size-3" />
          </Button>
        </div>
        <div className="space-y-2">
          {recentTransactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/50"
            >
              <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {tx.resident.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{tx.resident}</p>
                <p className="text-xs text-muted-foreground">{tx.type} · {tx.date}</p>
              </div>
              <span className="font-mono text-sm font-medium text-foreground">{fmtCurrency(tx.amount)}</span>
              <Badge
                variant="secondary"
                className={
                  tx.status === "Paid"
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : tx.status === "Pending"
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      : "bg-red-500/10 text-red-600 dark:text-red-400"
                }
              >
                {tx.status}
              </Badge>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
