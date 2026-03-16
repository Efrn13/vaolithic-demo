"use client"

import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Plus,
  Wrench,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
} from "lucide-react"

type Priority = "Urgent" | "High" | "Medium" | "Low"
type WorkOrderStatus = "Open" | "In Progress" | "Completed" | "On Hold"

interface WorkOrder {
  id: string
  workOrderNum: string
  unit: string
  category: string
  description: string
  priority: Priority
  assignedTo: string
  status: WorkOrderStatus
  createdDate: string
}

const mockWorkOrders: WorkOrder[] = [
  { id: "1", workOrderNum: "WO-2026-041", unit: "A-103", category: "Plumbing", description: "Leaking faucet in bathroom sink", priority: "High", assignedTo: "Mike Rodriguez", status: "In Progress", createdDate: "Mar 10, 2026" },
  { id: "2", workOrderNum: "WO-2026-040", unit: "B-204", category: "HVAC", description: "AC unit not cooling properly", priority: "Urgent", assignedTo: "Carlos Gutierrez", status: "Open", createdDate: "Mar 11, 2026" },
  { id: "3", workOrderNum: "WO-2026-039", unit: "C-308", category: "Electrical", description: "Overhead light flickering in bedroom", priority: "Medium", assignedTo: "Tony Stark", status: "In Progress", createdDate: "Mar 9, 2026" },
  { id: "4", workOrderNum: "WO-2026-038", unit: "A-204", category: "General", description: "Closet door off track", priority: "Low", assignedTo: "James Wilson", status: "Open", createdDate: "Mar 8, 2026" },
  { id: "5", workOrderNum: "WO-2026-037", unit: "B-101", category: "Painting", description: "Scuff marks and touch-up needed on hallway walls", priority: "Low", assignedTo: "Maria Santos", status: "On Hold", createdDate: "Mar 7, 2026" },
  { id: "6", workOrderNum: "WO-2026-036", unit: "C-102", category: "Appliance", description: "Refrigerator making unusual noise", priority: "Medium", assignedTo: "Mike Rodriguez", status: "Open", createdDate: "Mar 6, 2026" },
  { id: "7", workOrderNum: "WO-2026-035", unit: "A-101", category: "Plumbing", description: "Slow drain in kitchen sink", priority: "Medium", assignedTo: "Carlos Gutierrez", status: "Completed", createdDate: "Mar 5, 2026" },
  { id: "8", workOrderNum: "WO-2026-034", unit: "B-203", category: "HVAC", description: "Thermostat not responding to adjustments", priority: "High", assignedTo: "Tony Stark", status: "In Progress", createdDate: "Mar 4, 2026" },
]

const priorityColor: Record<Priority, string> = {
  Urgent: "bg-red-500/10 text-red-600",
  High: "bg-amber-500/10 text-amber-600",
  Medium: "bg-[#76FB91]/10 text-[#76FB91]",
  Low: "bg-muted text-muted-foreground",
}

const statusColor: Record<WorkOrderStatus, string> = {
  Open: "bg-[#76FB91]/10 text-[#76FB91]",
  "In Progress": "bg-amber-500/10 text-amber-600",
  Completed: "bg-emerald-500/10 text-emerald-600",
  "On Hold": "bg-muted text-muted-foreground",
}

export default function MaintenancePage() {
  const { currentCommunity } = useCommunity()

  const openCount = mockWorkOrders.filter((wo) => wo.status === "Open").length
  const inProgressCount = mockWorkOrders.filter((wo) => wo.status === "In Progress").length
  const overdueCount = 3

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Maintenance"
        description={`Work orders and service requests for ${currentCommunity.name}`}
      >
        <Button size="sm">
          <Plus className="size-3.5 mr-1.5" />
          New Work Order
        </Button>
      </PageHeader>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Open Orders"
          value={openCount}
          subtitle={`${mockWorkOrders.length} total active`}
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
          value="2.4 days"
          subtitle="Last 30 days"
          trend={{ value: -12, label: "faster than avg" }}
          icon={<CheckCircle2 className="size-5" />}
        />
        <StatCard
          title="Overdue"
          value={overdueCount}
          subtitle="Past SLA deadline"
          trend={{ value: 5, label: "vs last week" }}
          icon={<AlertTriangle className="size-5" />}
        />
      </div>

      {/* Work Orders Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Work Order #</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Unit</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Description</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Priority</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Assigned To</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Created</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {mockWorkOrders.map((wo) => (
                <tr
                  key={wo.id}
                  className="transition-colors hover:bg-muted/50 cursor-pointer"
                >
                  <td className="px-4 py-3 font-medium text-foreground font-mono text-xs">
                    {wo.workOrderNum}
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
                    {wo.description}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${priorityColor[wo.priority]}`}
                    >
                      {wo.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-foreground text-xs">
                    {wo.assignedTo}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${statusColor[wo.status]}`}
                    >
                      {wo.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">
                    {wo.createdDate}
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
          <span>{mockWorkOrders.length} work orders</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <div className="size-1.5 rounded-full bg-red-500" />
              {mockWorkOrders.filter((wo) => wo.priority === "Urgent").length} urgent
            </span>
            <span className="flex items-center gap-1">
              <div className="size-1.5 rounded-full bg-amber-500" />
              {mockWorkOrders.filter((wo) => wo.priority === "High").length} high
            </span>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
