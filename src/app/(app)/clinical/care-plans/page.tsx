"use client"

import { useState } from "react"
import Link from "next/link"
import { FileText, Sparkles } from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getClinicalDashboardData } from "@/data/clinical-dashboard"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type FilterStatus = "all" | "review-due" | "active" | "expired"

function getStatusBadgeClasses(status: string) {
  switch (status) {
    case "Review Due":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    case "Active":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    case "Expired":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
    default:
      return ""
  }
}

export default function CarePlansPage() {
  const { currentCommunity } = useCommunity()
  const data = getClinicalDashboardData(currentCommunity.id)
  const allPlans = data.carePlans.items

  const [filter, setFilter] = useState<FilterStatus>("all")

  const reviewDueCount = allPlans.filter((p) => p.status === "Review Due").length
  const activeCount = allPlans.filter((p) => p.status === "Active").length
  const expiredCount = allPlans.filter((p) => p.status === "Expired").length

  const filteredPlans = allPlans.filter((plan) => {
    if (filter === "all") return true
    if (filter === "review-due") return plan.status === "Review Due"
    if (filter === "active") return plan.status === "Active"
    if (filter === "expired") return plan.status === "Expired"
    return true
  })

  const filters: { label: string; value: FilterStatus; count?: number }[] = [
    { label: "All", value: "all" },
    { label: "Review Due", value: "review-due", count: reviewDueCount },
    { label: "Active", value: "active", count: activeCount },
    { label: "Expired", value: "expired", count: expiredCount },
  ]

  const newAdmissionCount = allPlans.filter(
    (p) => p.carePlanType === "Initial Care Plan" && p.status === "Active"
  ).length

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader title="Care Plans">
        <Badge
          variant="secondary"
          className="text-xs font-medium bg-[var(--accent)] text-[var(--foreground)]"
        >
          {allPlans.length} Total
        </Badge>
      </PageHeader>

      {/* Filter Pills */}
      <div className="flex items-center gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              filter === f.value
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--accent)] text-[var(--foreground)]"
            )}
          >
            {f.label}
            {f.count !== undefined && (
              <span
                className={cn(
                  "inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[0.6rem] font-semibold",
                  filter === f.value
                    ? "bg-white/20 text-white"
                    : "bg-[var(--foreground)]/10 text-[var(--foreground)]"
                )}
              >
                {f.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Care Plans Table */}
      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Resident
                </th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Care Plan Type
                </th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Start Date
                </th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Review Date
                </th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Status
                </th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  AI Suggestions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filteredPlans.map((plan) => (
                <tr
                  key={plan.id}
                  className="transition-colors hover:bg-muted/30"
                >
                  <td className="py-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/residents/${plan.residentId}`}
                          className="font-medium text-[var(--foreground)] hover:text-[var(--primary)] hover:underline"
                        >
                          {plan.residentName}
                        </Link>
                        <span className="text-xs text-muted-foreground">
                          Rm {plan.room}
                        </span>
                        <Badge
                          variant="secondary"
                          className="h-4 text-[0.6rem] font-semibold"
                        >
                          {plan.careLevel}
                        </Badge>
                      </div>
                      <p className="text-[0.7rem] text-[var(--muted-foreground)] line-clamp-1 mt-0.5">
                        {plan.reason}
                      </p>
                    </div>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-1.5 text-[var(--foreground)]">
                      <FileText className="size-3.5 text-muted-foreground" />
                      {plan.carePlanType}
                    </div>
                  </td>
                  <td className="py-3 text-muted-foreground">
                    {plan.startDate}
                  </td>
                  <td
                    className={cn(
                      "py-3",
                      plan.status === "Review Due"
                        ? "text-red-600 dark:text-red-400 font-medium"
                        : "text-muted-foreground"
                    )}
                  >
                    {plan.dueDate}
                  </td>
                  <td className="py-3">
                    <Badge
                      variant="secondary"
                      className={getStatusBadgeClasses(plan.status ?? "")}
                    >
                      {plan.status}
                    </Badge>
                  </td>
                  <td className="py-3">
                    {(plan.aiSuggestions ?? 0) > 0 ? (
                      <Badge
                        variant="secondary"
                        className="gap-1 bg-primary/10 text-primary"
                      >
                        <Sparkles className="size-3" />
                        {plan.aiSuggestions}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground">&mdash;</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* AI Insight Card */}
      <GlassCard className="border-l-[3px] border-l-primary/60 bg-primary/5">
        <div className="flex items-start gap-3">
          <div className="mt-0.5">
            <Sparkles className="size-4 text-primary" />
          </div>
          <div className="flex-1 space-y-1.5">
            <p className="text-sm font-semibold text-[var(--foreground)]">
              AI Care Plan Generator
            </p>
            <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
              Vaolithic AI has identified {data.carePlans.overdueReviews}{" "}
              residents with overdue quarterly reviews and {newAdmissionCount}{" "}
              new admission requiring initial care plan within the 14-day
              regulatory window.
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-1 -ml-2 gap-1 text-primary hover:text-primary"
            >
              Review AI Suggestions
            </Button>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
