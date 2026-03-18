"use client"

import { useState } from "react"
import Link from "next/link"
import { ClipboardCheck, AlertTriangle, Clock, Calendar } from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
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

export default function AssessmentsPage() {
  const { currentCommunity } = useCommunity()
  const data = getClinicalDashboardData(currentCommunity.id)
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
