"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  ArrowRightLeft,
  Calendar,
  ClipboardCheck,
  AlertTriangle,
  Clock,
  DollarSign,
  Sparkles,
  Users,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getCareLevelWatchData, type CareLevelReviewStatus } from "@/data/care-level-watch"
import { getClinicalDashboardData } from "@/data/clinical-dashboard"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type FilterStatus = "all" | "overdue" | "due-today" | "due-soon"

const statusPriority: Record<string, number> = {
  overdue: 0,
  "due-today": 1,
  "due-soon": 2,
}

function getStatusBadge(status: string) {
  switch (status) {
    case "overdue":
      return (
        <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-red-500/10 text-red-600 dark:text-red-400">
          Overdue
        </span>
      )
    case "due-today":
      return (
        <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400">
          Due Today
        </span>
      )
    case "due-soon":
      return (
        <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-blue-500/10 text-blue-600 dark:text-blue-400">
          Due Soon
        </span>
      )
    default:
      return null
  }
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

function fmtCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)
}

function careLevelStatusBadge(status: CareLevelReviewStatus) {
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
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium", styles[status])}>
      {labels[status]}
    </span>
  )
}

export default function AssessmentsPage() {
  const { currentCommunity } = useCommunity()
  const data = getClinicalDashboardData(currentCommunity.id)
  const careLevelWatch = getCareLevelWatchData(currentCommunity.id)
  const allAssessments = data.assessmentsDue.items

  const [filter, setFilter] = useState<FilterStatus>("all")

  const filtered =
    filter === "all"
      ? allAssessments
      : allAssessments.filter((item) => item.status === filter)

  const sorted = [...filtered].sort(
    (a, b) => (statusPriority[a.status] ?? 3) - (statusPriority[b.status] ?? 3)
  )

  const filterPills: { label: string; value: FilterStatus; count?: number }[] = [
    { label: "All", value: "all" },
    { label: "Overdue", value: "overdue", count: data.assessmentsDue.totalOverdue },
    { label: "Due Today", value: "due-today", count: data.assessmentsDue.dueToday },
    { label: "Due Soon", value: "due-soon", count: data.assessmentsDue.dueSoon },
  ]

  const statCards = [
    {
      label: "Total",
      value: allAssessments.length,
      icon: ClipboardCheck,
      accent: "",
    },
    {
      label: "Overdue",
      value: data.assessmentsDue.totalOverdue,
      icon: AlertTriangle,
      accent: data.assessmentsDue.totalOverdue > 0 ? "text-red-600 dark:text-red-400" : "",
    },
    {
      label: "Due Today",
      value: data.assessmentsDue.dueToday,
      icon: Clock,
      accent: data.assessmentsDue.dueToday > 0 ? "text-amber-600 dark:text-amber-400" : "",
    },
    {
      label: "Due Soon",
      value: data.assessmentsDue.dueSoon,
      icon: Calendar,
      accent: "text-blue-600 dark:text-blue-400",
    },
  ]

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <PageHeader title="Assessments">
        <Badge variant="secondary" className="text-xs">
          {allAssessments.length} total
        </Badge>
      </PageHeader>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {statCards.map((card) => (
          <GlassCard key={card.label} className="p-4">
            <div className="flex items-center gap-2">
              <card.icon className={cn("h-4 w-4 text-muted-foreground", card.accent)} />
              <span className="text-xs text-muted-foreground">{card.label}</span>
            </div>
            <p className={cn("text-2xl font-bold mt-1", card.accent)}>
              {card.value}
            </p>
          </GlassCard>
        ))}
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {filterPills.map((pill) => (
          <button
            key={pill.value}
            onClick={() => setFilter(pill.value)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
              filter === pill.value
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--accent)] text-[var(--foreground)]"
            )}
          >
            {pill.label}
            {pill.count !== undefined && (
              <span className="ml-1.5 opacity-80">({pill.count})</span>
            )}
          </button>
        ))}
      </div>

      {/* Assessment-to-billing loop */}
      <GlassCard className="!p-4 space-y-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                <Sparkles className="size-4" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[var(--foreground)]">
                  Assessment-To-Revenue Loop
                </h2>
                <p className="text-xs text-[var(--muted-foreground)]">
                  Care-level changes now show the billing and staffing impact they create.
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)] max-w-3xl">
              These reassessment reviews are where Vaolithic stops behaving like
              a passive chart and starts acting like an operating system: clinical,
              billing, and staffing all see the same support change before it slips.
            </p>
          </div>
          <Badge variant="secondary" className="w-fit text-xs">
            {careLevelWatch.summary.activeReviews} active reviews
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem]">
            <AlertTriangle className="size-3" />
            {careLevelWatch.summary.urgentReviews} urgent
          </Badge>
          <Badge variant="secondary" className="gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem]">
            <DollarSign className="size-3" />
            {fmtCurrency(careLevelWatch.summary.monthlyRevenuePendingBilling)} pending billing
          </Badge>
          <Badge variant="secondary" className="gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem]">
            <Users className="size-3" />
            {careLevelWatch.summary.staffingHoursDeltaWeekly} hrs/wk staffing impact
          </Badge>
          <Badge variant="secondary" className="gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem]">
            <ArrowRightLeft className="size-3" />
            {fmtCurrency(careLevelWatch.summary.monthlyRevenueOpportunity)} total opportunity
          </Badge>
        </div>

        <div className="flex items-start gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-amber-500" />
          <p className="text-xs leading-relaxed text-[var(--foreground)]">
            {careLevelWatch.aiSignals.join(" · ")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {careLevelWatch.items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[var(--border)]/50 bg-[var(--card)]/70 p-4"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/residents/${item.residentId}`}
                      className="text-sm font-semibold text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
                    >
                      {item.residentName}
                    </Link>
                    <span className="text-xs text-[var(--muted-foreground)]">
                      {item.room}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    {item.assessmentType} · due {item.dueDate}
                  </p>
                </div>
                {careLevelStatusBadge(item.status)}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <Badge variant="secondary" className="text-[0.65rem]">
                  {item.currentCareLevel}
                </Badge>
                <ArrowRight className="size-3 text-[var(--muted-foreground)]" />
                <Badge className="border-0 bg-[var(--primary)]/10 text-[var(--primary)] text-[0.65rem]">
                  {item.recommendedCareLevel}
                </Badge>
              </div>

              <p className="mt-3 text-sm leading-6 text-[var(--foreground)]">
                {item.reason}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="rounded-lg border border-[var(--border)]/40 bg-[var(--muted)]/10 px-3 py-2.5">
                  <p className="text-[0.65rem] uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                    Billing Impact
                  </p>
                  <p className="mt-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    +{fmtCurrency(item.monthlyRevenueDelta)}/mo
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    {item.billingStatus}
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border)]/40 bg-[var(--muted)]/10 px-3 py-2.5">
                  <p className="text-[0.65rem] uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                    Staffing Impact
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                    {item.staffingImpactLabel}
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    {fmtCurrency(item.staffingCostDeltaMonthly)}/mo labor cost
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                <p className="text-xs text-[var(--foreground)]">
                  <span className="font-medium">Approval:</span> {item.approvalStatus}
                </p>
                <p className="text-xs text-[var(--foreground)]">
                  <span className="font-medium">Next:</span> {item.nextAction}
                </p>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {item.aiSummary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Assessments Table */}
      {sorted.length === 0 ? (
        <GlassCard>
          <div className="flex items-center justify-center py-16">
            <p className="text-sm text-muted-foreground">
              No assessments match this filter.
            </p>
          </div>
        </GlassCard>
      ) : (
        <GlassCard className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-muted-foreground uppercase tracking-wider">
                <th className="text-left pb-3 pr-4 font-medium">Resident</th>
                <th className="text-left pb-3 pr-4 font-medium">Assessment Type</th>
                <th className="text-left pb-3 pr-4 font-medium">Due Date</th>
                <th className="text-left pb-3 pr-4 font-medium">Assigned To</th>
                <th className="text-left pb-3 pr-4 font-medium">Status</th>
                <th className="text-left pb-3 font-medium">Care Level</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-[var(--border)]"
                >
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-xs font-semibold text-[var(--primary)]">
                        {getInitials(item.residentName)}
                      </div>
                      <div>
                        <Link
                          href={`/residents/${item.residentId}`}
                          className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
                        >
                          {item.residentName}
                        </Link>
                        <p className="text-xs text-muted-foreground">
                          {item.room}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 pr-4">
                    <Badge variant="secondary" className="text-xs">
                      {item.assessmentType}
                    </Badge>
                  </td>

                  <td className="py-3 pr-4 text-sm text-[var(--foreground)]">
                    {item.dueDate}
                  </td>

                  <td className="py-3 pr-4 text-sm text-[var(--foreground)]">
                    {item.assignedTo ?? "\u2014"}
                  </td>

                  <td className="py-3 pr-4">
                    {getStatusBadge(item.status)}
                  </td>

                  <td className="py-3">
                    {item.careLevel ? (
                      <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-[var(--accent)] text-[var(--foreground)]">
                        {item.careLevel}
                      </span>
                    ) : (
                      "\u2014"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      )}
    </div>
  )
}
