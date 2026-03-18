"use client"

import { useState } from "react"
import Link from "next/link"
import { FileText, Pill, Shield, FlaskConical } from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getClinicalDashboardData } from "@/data/clinical-dashboard"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type FilterUrgency = "all" | "high" | "medium" | "routine"

function getOrderIcon(orderType: string) {
  switch (orderType) {
    case "Medication":
      return Pill
    case "Protocol":
      return Shield
    case "Lab":
      return FlaskConical
    default:
      return FileText
  }
}

function getUrgencyClasses(urgency: string) {
  switch (urgency) {
    case "high":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
    case "medium":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    default:
      return "bg-gray-500/10 text-gray-600 dark:text-gray-400"
  }
}

function getStatusClasses(status: string) {
  switch (status) {
    case "Active":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    case "Pending Review":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    default:
      return "bg-gray-500/10 text-gray-600 dark:text-gray-400"
  }
}

function getOrderTypeClasses(orderType: string) {
  switch (orderType) {
    case "Medication":
      return "bg-purple-500/10 text-purple-600 dark:text-purple-400"
    case "Protocol":
      return "bg-blue-500/10 text-blue-600 dark:text-blue-400"
    case "Lab":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    default:
      return "bg-gray-500/10 text-gray-600 dark:text-gray-400"
  }
}

export default function PhysicianOrdersPage() {
  const { currentCommunity } = useCommunity()
  const data = getClinicalDashboardData(currentCommunity.id)
  const allOrders = data.physicianOrders.items
  const { pendingSignatures, expiringOrders, newRecommendations } = data.physicianOrders

  const [filter, setFilter] = useState<FilterUrgency>("all")

  const filtered = filter === "all"
    ? allOrders
    : allOrders.filter((item) => item.urgency === filter)

  const urgencyPriority: Record<string, number> = { high: 0, medium: 1, routine: 2 }
  const sorted = [...filtered].sort(
    (a, b) => (urgencyPriority[a.urgency] ?? 3) - (urgencyPriority[b.urgency] ?? 3)
  )

  const highCount = allOrders.filter((o) => o.urgency === "high").length
  const mediumCount = allOrders.filter((o) => o.urgency === "medium").length
  const routineCount = allOrders.filter((o) => o.urgency === "routine").length

  const pills: { label: string; value: FilterUrgency; count?: number }[] = [
    { label: "All", value: "all" },
    { label: "High", value: "high", count: highCount },
    { label: "Medium", value: "medium", count: mediumCount },
    { label: "Routine", value: "routine", count: routineCount },
  ]

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader title="Physician Orders">
        <Badge variant="secondary">{allOrders.length} orders</Badge>
      </PageHeader>

      {/* Summary Row */}
      <GlassCard className="p-3">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm">
            <span className="size-2 rounded-full bg-amber-500" />
            <span className="text-muted-foreground">{pendingSignatures} pending signatures</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="size-2 rounded-full bg-red-500" />
            <span className="text-muted-foreground">{expiringOrders} expiring orders</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="size-2 rounded-full bg-blue-500" />
            <span className="text-muted-foreground">{newRecommendations} new recommendations</span>
          </div>
        </div>
      </GlassCard>

      {/* Filter Pills */}
      <div className="flex items-center gap-2">
        {pills.map((pill) => (
          <button
            key={pill.value}
            onClick={() => setFilter(pill.value)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
              filter === pill.value
                ? "bg-primary text-primary-foreground"
                : "bg-muted/50 text-muted-foreground hover:bg-muted"
            )}
          >
            {pill.label}
            {pill.count !== undefined && (
              <span className={cn(
                "ml-0.5 text-xs",
                filter === pill.value ? "text-primary-foreground/80" : "text-muted-foreground/60"
              )}>
                ({pill.count})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Order Date</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Resident</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Order Type</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Description</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Physician</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Urgency</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {sorted.map((item) => {
                const Icon = getOrderIcon(item.orderType ?? "")
                return (
                  <tr key={item.id} className="transition-colors hover:bg-muted/30">
                    <td className="py-3 text-muted-foreground whitespace-nowrap">{item.orderDate}</td>
                    <td className="py-3">
                      <div className="flex flex-col">
                        <Link
                          href={`/residents/${item.residentId}`}
                          className="font-medium text-foreground hover:text-primary whitespace-nowrap"
                        >
                          {item.residentName}
                        </Link>
                        <span className="text-xs text-muted-foreground">
                          {item.room}
                          {item.careLevel && (
                            <>
                              {" "}
                              <Badge variant="secondary" className="ml-1 text-[0.6rem] px-1.5 py-0">
                                {item.careLevel}
                              </Badge>
                            </>
                          )}
                        </span>
                      </div>
                    </td>
                    <td className="py-3">
                      <Badge variant="secondary" className={cn("gap-1", getOrderTypeClasses(item.orderType ?? ""))}>
                        <Icon className="size-3.5" />
                        {item.orderType}
                      </Badge>
                    </td>
                    <td className="py-3">
                      <span className="text-xs text-foreground line-clamp-1">{item.description}</span>
                    </td>
                    <td className="py-3 text-muted-foreground whitespace-nowrap">{item.physician}</td>
                    <td className="py-3">
                      <Badge variant="secondary" className={cn("capitalize", getUrgencyClasses(item.urgency))}>
                        {item.urgency}
                      </Badge>
                    </td>
                    <td className="py-3">
                      <Badge variant="secondary" className={getStatusClasses(item.status ?? "")}>
                        {item.status}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}
