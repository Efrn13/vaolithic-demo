"use client"

import { useCommunity } from "@/providers/community-provider"
import { getOperationsData } from "@/data/operations"
import type { WorkOrderPriority, WorkOrderStatus } from "@/data/operations"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import {
  Wrench,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
} from "lucide-react"

const priorityLabel: Record<WorkOrderPriority, string> = {
  critical: "Urgent",
  high: "High",
  medium: "Medium",
  low: "Low",
}

const priorityColor: Record<WorkOrderPriority, string> = {
  critical: "bg-red-500/10 text-red-600",
  high: "bg-amber-500/10 text-amber-600",
  medium: "bg-blue-500/10 text-blue-600",
  low: "bg-[var(--muted)]/60 text-[var(--muted-foreground)]",
}

const statusLabel: Record<WorkOrderStatus, string> = {
  open: "Open",
  "in-progress": "In Progress",
  "waiting-parts": "Waiting Parts",
  "waiting-vendor": "Waiting Vendor",
  completed: "Completed",
}

const statusColor: Record<WorkOrderStatus, string> = {
  open: "bg-red-500/10 text-red-600",
  "in-progress": "bg-amber-500/10 text-amber-600",
  "waiting-parts": "bg-blue-500/10 text-blue-600",
  "waiting-vendor": "bg-blue-500/10 text-blue-600",
  completed: "bg-emerald-500/10 text-emerald-600",
}

export default function MaintenancePage() {
  const { currentCommunity } = useCommunity()
  const data = getOperationsData(currentCommunity.id)
  const workOrders = data.workOrders

  const openCount = workOrders.filter((wo) => wo.status === "open").length
  const inProgressCount = workOrders.filter((wo) => wo.status === "in-progress").length
  const waitingCount = workOrders.filter((wo) => wo.status === "waiting-parts" || wo.status === "waiting-vendor").length

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Maintenance"
        description={`Work orders for ${currentCommunity.name}`}
      />

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Open Orders"
          value={openCount}
          subtitle={`${workOrders.length} total active`}
          icon={<Wrench className="size-5" />}
        />
        <StatCard
          title="In Progress"
          value={inProgressCount}
          subtitle="Assigned to technicians"
          icon={<Clock className="size-5" />}
        />
        <StatCard
          title="Avg Resolution"
          value={`${data.summary.avgResolutionDays}d`}
          subtitle="Last 30 days"
          trend={{ value: -12, label: "faster than avg" }}
          icon={<CheckCircle2 className="size-5" />}
        />
        <StatCard
          title="Waiting"
          value={waitingCount}
          subtitle="Parts or vendor"
          icon={<AlertTriangle className="size-5" />}
        />
      </div>

      {/* Work Orders Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Unit / Area</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Issue</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Priority</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Assigned To</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Days Open</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {workOrders.map((wo) => (
                <tr
                  key={wo.id}
                  className="transition-colors hover:bg-muted/50 cursor-pointer"
                >
                  <td className="px-4 py-3 font-medium text-foreground font-mono text-xs">
                    {wo.id.toUpperCase()}
                  </td>
                  <td className="px-4 py-3 text-foreground text-xs font-mono">
                    {wo.unit}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="text-[0.65rem]">
                      {wo.category}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs max-w-[240px] truncate">
                    {wo.issue}
                    {wo.blocksMoveIn && (
                      <span className="ml-1.5 text-red-600 dark:text-red-400 font-medium">
                        (blocks move-in)
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${priorityColor[wo.priority]}`}
                    >
                      {priorityLabel[wo.priority]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-foreground text-xs">
                    {wo.assignee}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${statusColor[wo.status]}`}
                    >
                      {statusLabel[wo.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap tabular-nums">
                    {wo.daysPending}d
                  </td>
                  <td className="px-4 py-3 text-right">
                    <ChevronRight className="size-3.5 text-muted-foreground/50" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Footer summary */}
        <div className="border-t border-border/50 px-4 py-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>{workOrders.length} work orders</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <div className="size-1.5 rounded-full bg-red-500" />
              {workOrders.filter((wo) => wo.priority === "critical").length} critical
            </span>
            <span className="flex items-center gap-1">
              <div className="size-1.5 rounded-full bg-amber-500" />
              {workOrders.filter((wo) => wo.priority === "high").length} high
            </span>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
