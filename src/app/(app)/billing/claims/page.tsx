"use client"

import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  FileText,
  CheckCircle2,
  Clock,
  XCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react"

/* ── Mock Data ────────────────────────────────────────────── */

type ClaimStatus = "Approved" | "Pending" | "Denied" | "In Review"

interface Claim {
  id: string
  resident: string
  payer: string
  amount: number
  submitDate: string
  status: ClaimStatus
  aiScrubScore: number
}

const claims: Claim[] = [
  { id: "CLM-4501", resident: "Margaret Johnson", payer: "Medicare", amount: 4_200, submitDate: "Jan 2, 2025", status: "Approved", aiScrubScore: 98 },
  { id: "CLM-4502", resident: "Robert Williams", payer: "Medicare", amount: 3_800, submitDate: "Jan 2, 2025", status: "Pending", aiScrubScore: 94 },
  { id: "CLM-4503", resident: "Harold Martinez", payer: "Medicaid", amount: 3_150, submitDate: "Jan 1, 2025", status: "Denied", aiScrubScore: 72 },
  { id: "CLM-4504", resident: "Patricia Brown", payer: "Medicare", amount: 5_600, submitDate: "Jan 1, 2025", status: "Approved", aiScrubScore: 97 },
  { id: "CLM-4505", resident: "George Wilson", payer: "Medicaid", amount: 2_900, submitDate: "Dec 30, 2024", status: "In Review", aiScrubScore: 88 },
  { id: "CLM-4506", resident: "Betty Anderson", payer: "Medicare", amount: 4_100, submitDate: "Dec 29, 2024", status: "Approved", aiScrubScore: 96 },
  { id: "CLM-4507", resident: "William Taylor", payer: "LTC Insurance", amount: 5_450, submitDate: "Dec 28, 2024", status: "Pending", aiScrubScore: 91 },
  { id: "CLM-4508", resident: "Dorothy Chen", payer: "Medicare", amount: 3_750, submitDate: "Dec 27, 2024", status: "Approved", aiScrubScore: 99 },
]

/* ── Helpers ──────────────────────────────────────────────── */

function fmtCurrency(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

function statusBadgeClass(status: ClaimStatus) {
  switch (status) {
    case "Approved":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    case "Pending":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    case "Denied":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
    case "In Review":
      return "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]"
  }
}

function scrubScoreBadge(score: number) {
  if (score >= 95) return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
  if (score >= 85) return "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]"
  if (score >= 75) return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
  return "bg-red-500/10 text-red-600 dark:text-red-400"
}

/* ── Page ─────────────────────────────────────────────────── */

export default function ClaimsPage() {
  const { currentCommunity } = useCommunity()

  const approved = claims.filter((c) => c.status === "Approved")
  const pending = claims.filter((c) => c.status === "Pending" || c.status === "In Review")
  const denied = claims.filter((c) => c.status === "Denied")

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Claims Management"
        description={`Insurance claims tracking for ${currentCommunity.name}`}
      >
        <Badge variant="secondary" className="gap-1.5 bg-primary/10 text-primary">
          <Sparkles className="size-3" />
          AI Claims Scrubber
        </Badge>
      </PageHeader>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Claims"
          value={claims.length}
          subtitle={fmtCurrency(claims.reduce((s, c) => s + c.amount, 0))}
          trend={{ value: 5.2, label: "vs last month" }}
          icon={<FileText className="size-5" />}
        />
        <StatCard
          title="Approved"
          value={approved.length}
          subtitle={fmtCurrency(approved.reduce((s, c) => s + c.amount, 0))}
          trend={{ value: 8, label: "vs last month" }}
          icon={<CheckCircle2 className="size-5" />}
        />
        <StatCard
          title="Pending"
          value={pending.length}
          subtitle={fmtCurrency(pending.reduce((s, c) => s + c.amount, 0))}
          trend={{ value: -12, label: "vs last month" }}
          icon={<Clock className="size-5" />}
        />
        <StatCard
          title="Denied"
          value={denied.length}
          subtitle={fmtCurrency(denied.reduce((s, c) => s + c.amount, 0))}
          trend={{ value: -25, label: "vs last month" }}
          icon={<XCircle className="size-5" />}
        />
      </div>

      {/* Claims Table */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">All Claims</h3>
          <Button variant="ghost" size="xs" className="gap-1 text-primary">
            Export <ArrowRight className="size-3" />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Claim #</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Resident</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Payer</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Amount</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Submit Date</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="pb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">AI Scrub Score</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {claims.map((claim) => (
                <tr key={claim.id} className="transition-colors hover:bg-muted/30">
                  <td className="py-3 font-mono text-xs text-primary font-medium">{claim.id}</td>
                  <td className="py-3 font-medium text-foreground">{claim.resident}</td>
                  <td className="py-3 text-muted-foreground">{claim.payer}</td>
                  <td className="py-3 text-right font-mono text-foreground">{fmtCurrency(claim.amount)}</td>
                  <td className="py-3 text-muted-foreground">{claim.submitDate}</td>
                  <td className="py-3">
                    <Badge variant="secondary" className={statusBadgeClass(claim.status)}>
                      {claim.status}
                    </Badge>
                  </td>
                  <td className="py-3 text-center">
                    <Badge variant="secondary" className={scrubScoreBadge(claim.aiScrubScore)}>
                      {claim.aiScrubScore}%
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

      {/* AI Insight Card */}
      <GlassCard className="border-primary/20 bg-primary/[0.03]">
        <div className="flex items-start gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ShieldCheck className="size-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-sm font-semibold text-foreground">AI Claims Scrubber Insight</h3>
              <Badge variant="secondary" className="gap-1 bg-primary/10 text-primary text-[0.6rem]">
                <Sparkles className="size-2.5" />
                AI
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI Claims Scrubber detected <span className="font-semibold text-foreground">3 coding errors</span> before submission.
              Estimated <span className="font-semibold text-emerald-600 dark:text-emerald-400">$12,400 in prevented denials</span> this month.
              Top issues: incorrect DRG grouping (2), missing modifier (1).
            </p>
            <div className="mt-3">
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                <Sparkles className="size-3" />
                View Full AI Report
              </Button>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
