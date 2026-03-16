"use client"

import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ClipboardList,
  CalendarClock,
  AlertCircle,
  CheckCircle2,
  Plus,
  Sparkles,
} from "lucide-react"

const assessments = [
  { id: 1, resident: "Margaret Johnson", type: "MDS 3.0", dueDate: "Jan 3, 2025", assignedTo: "Dr. Sarah Chen", status: "Overdue", aiAutoFill: true },
  { id: 2, resident: "Robert Williams", type: "Fall Risk", dueDate: "Jan 4, 2025", assignedTo: "RN Maria Lopez", status: "Due Soon", aiAutoFill: true },
  { id: 3, resident: "Eleanor Davis", type: "Pain Assessment", dueDate: "Jan 4, 2025", assignedTo: "RN James Park", status: "Due Soon", aiAutoFill: false },
  { id: 4, resident: "Harold Martinez", type: "Cognitive Screening", dueDate: "Jan 5, 2025", assignedTo: "Dr. Sarah Chen", status: "Scheduled", aiAutoFill: true },
  { id: 5, resident: "Dorothy Chen", type: "Nutritional", dueDate: "Jan 6, 2025", assignedTo: "RD Lisa Wong", status: "Scheduled", aiAutoFill: false },
  { id: 6, resident: "James Thompson", type: "Wound Assessment", dueDate: "Jan 2, 2025", assignedTo: "RN Maria Lopez", status: "Completed", aiAutoFill: true },
  { id: 7, resident: "Patricia Brown", type: "MDS 3.0", dueDate: "Jan 7, 2025", assignedTo: "Dr. Sarah Chen", status: "Scheduled", aiAutoFill: true },
  { id: 8, resident: "George Wilson", type: "Fall Risk", dueDate: "Dec 30, 2024", assignedTo: "RN James Park", status: "Overdue", aiAutoFill: true },
]

function getStatusBadgeClasses(status: string) {
  switch (status) {
    case "Completed":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    case "Due Soon":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    case "Overdue":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
    case "Scheduled":
      return "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]"
    default:
      return ""
  }
}

export default function AssessmentsPage() {
  const { currentCommunity } = useCommunity()

  const totalAssessments = assessments.length
  const dueThisWeek = assessments.filter((a) => a.status === "Due Soon" || a.status === "Overdue").length
  const overdue = assessments.filter((a) => a.status === "Overdue").length
  const completedThisMonth = assessments.filter((a) => a.status === "Completed").length

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Assessments"
        description={`Clinical assessments for ${currentCommunity.name}`}
      >
        <Button size="sm" className="gap-1.5">
          <Plus className="size-3.5" />
          New Assessment
        </Button>
      </PageHeader>

      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Assessments"
          value={totalAssessments}
          subtitle="Active this period"
          icon={<ClipboardList className="size-5" />}
        />
        <StatCard
          title="Due This Week"
          value={dueThisWeek}
          subtitle="Requires scheduling"
          trend={{ value: 8, label: "vs last week" }}
          icon={<CalendarClock className="size-5" />}
        />
        <StatCard
          title="Overdue"
          value={overdue}
          subtitle="Needs immediate attention"
          trend={{ value: -15, label: "vs last month" }}
          icon={<AlertCircle className="size-5" />}
        />
        <StatCard
          title="Completed This Month"
          value={completedThisMonth}
          subtitle="Jan 2025"
          trend={{ value: 12, label: "vs last month" }}
          icon={<CheckCircle2 className="size-5" />}
        />
      </div>

      {/* Assessments Table */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">All Assessments</h3>
          <Badge variant="secondary" className="text-xs">
            {totalAssessments} total
          </Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Resident</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Assessment Type</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Due Date</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Assigned To</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">AI Auto-Fill</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {assessments.map((assessment) => (
                <tr key={assessment.id} className="transition-colors hover:bg-muted/30 cursor-pointer">
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-[0.6rem] font-semibold text-primary">
                        {assessment.resident.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="font-medium text-foreground">{assessment.resident}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <Badge variant="outline" className="font-normal">
                      {assessment.type}
                    </Badge>
                  </td>
                  <td className="py-3 text-muted-foreground">{assessment.dueDate}</td>
                  <td className="py-3 text-muted-foreground">{assessment.assignedTo}</td>
                  <td className="py-3">
                    <Badge variant="secondary" className={getStatusBadgeClasses(assessment.status)}>
                      {assessment.status}
                    </Badge>
                  </td>
                  <td className="py-3">
                    {assessment.aiAutoFill ? (
                      <Badge variant="secondary" className="gap-1 bg-primary/10 text-primary">
                        <Sparkles className="size-3" />
                        AI Ready
                      </Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground">Manual</span>
                    )}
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
