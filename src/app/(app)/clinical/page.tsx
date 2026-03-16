"use client"

import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Users,
  ClipboardList,
  HeartPulse,
  AlertTriangle,
  Calendar,
  ArrowRight,
} from "lucide-react"

const qualityMeasures = [
  { name: "Fall Rate", value: "3.2 per 1,000 days", target: "< 4.0", status: "on-target" },
  { name: "Infection Rate", value: "0.8%", target: "< 1.0%", status: "on-target" },
  { name: "Medication Error Rate", value: "1.2%", target: "< 1.0%", status: "above-target" },
  { name: "Readmission Rate", value: "12.5%", target: "< 15%", status: "on-target" },
]

const upcomingAssessments = [
  { id: 1, resident: "Margaret Johnson", type: "MDS 3.0", dueDate: "Jan 3, 2025", status: "Due Today" },
  { id: 2, resident: "Robert Williams", type: "Fall Risk", dueDate: "Jan 4, 2025", status: "Due Soon" },
  { id: 3, resident: "Eleanor Davis", type: "Pain Assessment", dueDate: "Jan 4, 2025", status: "Due Soon" },
  { id: 4, resident: "Harold Martinez", type: "Cognitive Screening", dueDate: "Jan 5, 2025", status: "Scheduled" },
  { id: 5, resident: "Dorothy Chen", type: "Nutritional", dueDate: "Jan 6, 2025", status: "Scheduled" },
]

const recentIncidents = [
  { id: 1, resident: "James Thompson", type: "Fall — No Injury", date: "Jan 2, 2025", severity: "Low" },
  { id: 2, resident: "Patricia Brown", type: "Medication Reaction", date: "Jan 1, 2025", severity: "Medium" },
  { id: 3, resident: "George Wilson", type: "Skin Tear", date: "Dec 30, 2024", severity: "Low" },
]

export default function ClinicalDashboardPage() {
  const { currentCommunity } = useCommunity()

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Clinical Dashboard"
        description={`Clinical overview for ${currentCommunity.name}`}
      >
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </Badge>
          <Button variant="outline" size="sm">
            <Calendar className="size-3.5 mr-1.5" />
            Today
          </Button>
        </div>
      </PageHeader>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Census"
          value={142}
          subtitle="IL: 68 · AL: 42 · MC: 22 · SNF: 10"
          trend={{ value: 2.1, label: "vs last month" }}
          icon={<Users className="size-5" />}
        />
        <StatCard
          title="Assessments Due"
          value={18}
          subtitle="5 overdue · 13 upcoming"
          trend={{ value: -12, label: "vs last month" }}
          icon={<ClipboardList className="size-5" />}
        />
        <StatCard
          title="Active Care Plans"
          value={134}
          subtitle="8 reviews due this week"
          trend={{ value: 3.4, label: "vs last month" }}
          icon={<HeartPulse className="size-5" />}
        />
        <StatCard
          title="Incidents (MTD)"
          value={7}
          subtitle="3 falls · 2 med errors · 2 other"
          trend={{ value: -22, label: "vs last month" }}
          icon={<AlertTriangle className="size-5" />}
        />
      </div>

      {/* Quality Measures */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Quality Measures</h3>
          <Button variant="ghost" size="xs" className="gap-1 text-primary">
            View Details <ArrowRight className="size-3" />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Measure</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Current Value</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Target</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {qualityMeasures.map((measure) => (
                <tr key={measure.name} className="transition-colors hover:bg-muted/30">
                  <td className="py-3 font-medium text-foreground">{measure.name}</td>
                  <td className="py-3 font-mono text-foreground">{measure.value}</td>
                  <td className="py-3 text-muted-foreground">{measure.target}</td>
                  <td className="py-3">
                    <Badge
                      variant="secondary"
                      className={
                        measure.status === "on-target"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-red-500/10 text-red-600 dark:text-red-400"
                      }
                    >
                      {measure.status === "on-target" ? "On Target" : "Above Target"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Upcoming Assessments */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Upcoming Assessments</h3>
            <Badge variant="secondary" className="text-xs">
              {upcomingAssessments.length} upcoming
            </Badge>
          </div>
          <div className="space-y-2">
            {upcomingAssessments.map((assessment) => (
              <div
                key={assessment.id}
                className="flex items-center gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/50"
              >
                <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {assessment.resident.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{assessment.resident}</p>
                  <p className="text-xs text-muted-foreground">{assessment.type} · {assessment.dueDate}</p>
                </div>
                <Badge
                  variant="secondary"
                  className={
                    assessment.status === "Due Today"
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      : assessment.status === "Due Soon"
                        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        : "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]"
                  }
                >
                  {assessment.status}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent Incidents */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Recent Incidents</h3>
            <Badge variant="secondary" className="text-xs">
              {recentIncidents.length} this month
            </Badge>
          </div>
          <div className="space-y-2">
            {recentIncidents.map((incident) => (
              <div
                key={incident.id}
                className="flex items-center gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/50"
              >
                <div className="mt-0.5">
                  <div
                    className={`size-2 rounded-full ${
                      incident.severity === "Medium"
                        ? "bg-amber-500"
                        : incident.severity === "High"
                          ? "bg-red-500 animate-pulse"
                          : "bg-neutral-400"
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{incident.resident}</p>
                  <p className="text-xs text-muted-foreground">{incident.type} · {incident.date}</p>
                </div>
                <Badge
                  variant="secondary"
                  className={
                    incident.severity === "High"
                      ? "bg-red-500/10 text-red-600 dark:text-red-400"
                      : incident.severity === "Medium"
                        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  }
                >
                  {incident.severity}
                </Badge>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <Button variant="ghost" size="xs" className="gap-1 text-primary">
              View All Incidents <ArrowRight className="size-3" />
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
