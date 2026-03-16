"use client"

import { useState } from "react"
import Link from "next/link"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Shield,
  Pill,
  TrendingUp,
  FileSearch,
  Users,
  Brain,
  Heart,
  Wrench,
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  Zap,
  Activity,
} from "lucide-react"

type ActivityStatus = "completed" | "in-progress" | "requires-review"
type ActivityFilter = "all" | "critical" | "actions" | "insights"

interface ActivityItem {
  id: string
  timestamp: string
  agentName: string
  agentIcon: React.ReactNode
  description: string
  impact?: string
  status: ActivityStatus
  category: "critical" | "actions" | "insights"
}

const activityData: ActivityItem[] = [
  {
    id: "1",
    timestamp: "2 min ago",
    agentName: "Fall Prevention AI",
    agentIcon: <Shield className="size-4" />,
    description: "Flagged Room 204-A: Margaret T. movement pattern change detected. Risk score increased from 45 to 72. Night-shift staff alerted to increase check frequency.",
    impact: "High Risk Alert",
    status: "requires-review",
    category: "critical",
  },
  {
    id: "2",
    timestamp: "8 min ago",
    agentName: "Medication Safety Agent",
    agentIcon: <Pill className="size-4" />,
    description: "Detected potential interaction: Warfarin + Aspirin for resident R. Garcia (Room 118-B). Alert sent to Dr. Patel for review. Pharmacy hold placed pending physician confirmation.",
    impact: "Drug Interaction",
    status: "requires-review",
    category: "critical",
  },
  {
    id: "3",
    timestamp: "12 min ago",
    agentName: "Revenue Optimizer",
    agentIcon: <TrendingUp className="size-4" />,
    description: "Identified 3 Independent Living units eligible for Assisted Living conversion based on increased care needs. Projected revenue impact: +$12,400/month.",
    impact: "+$12,400/mo",
    status: "completed",
    category: "insights",
  },
  {
    id: "4",
    timestamp: "18 min ago",
    agentName: "Claims Scrubber",
    agentIcon: <FileSearch className="size-4" />,
    description: "Reviewed 15 outgoing claims batch. 3 coding errors corrected (ICD-10 mapping), 1 missing modifier added, 1 duplicate charge removed. Estimated savings from denial prevention: $8,200.",
    impact: "$8,200 saved",
    status: "completed",
    category: "actions",
  },
  {
    id: "5",
    timestamp: "24 min ago",
    agentName: "Clinical Documentation AI",
    agentIcon: <Brain className="size-4" />,
    description: "Auto-generated shift narrative for CNA Maria Lopez (Memory Care Wing B). Documentation reviewed and approved by charge nurse. Time saved: ~22 minutes.",
    status: "completed",
    category: "actions",
  },
  {
    id: "6",
    timestamp: "31 min ago",
    agentName: "Staffing Predictor",
    agentIcon: <Users className="size-4" />,
    description: "Next Tuesday projected 15% higher call-out rate due to local event overlap. 2 PRN staff pre-scheduled for AM and PM shifts. Budget impact: $640 incremental.",
    impact: "Proactive Staffing",
    status: "completed",
    category: "insights",
  },
  {
    id: "7",
    timestamp: "42 min ago",
    agentName: "Fall Prevention AI",
    agentIcon: <Shield className="size-4" />,
    description: "Environmental scan complete for Building A common areas. Identified wet floor near east entrance (sensor H-12). Housekeeping notified and responded in 4 minutes.",
    status: "completed",
    category: "actions",
  },
  {
    id: "8",
    timestamp: "55 min ago",
    agentName: "Care Plan Generator",
    agentIcon: <Heart className="size-4" />,
    description: "Generated updated care plan for resident J. Williams following quarterly assessment. 3 new interventions recommended based on recent cognitive decline indicators.",
    impact: "Care Plan Update",
    status: "requires-review",
    category: "actions",
  },
  {
    id: "9",
    timestamp: "1 hr ago",
    agentName: "Maintenance Predictor",
    agentIcon: <Wrench className="size-4" />,
    description: "HVAC Unit #3 (Building B) showing early degradation pattern. Predicted failure window: 14-21 days. Preventive maintenance work order auto-created, parts ordered.",
    impact: "Preventive Alert",
    status: "in-progress",
    category: "insights",
  },
  {
    id: "10",
    timestamp: "1 hr ago",
    agentName: "Revenue Optimizer",
    agentIcon: <TrendingUp className="size-4" />,
    description: "Ancillary service utilization analysis complete. Physical therapy sessions underbooked by 18% this week. Recommended outreach to 7 eligible residents for PT evaluation.",
    impact: "+$3,200/wk potential",
    status: "completed",
    category: "insights",
  },
  {
    id: "11",
    timestamp: "1.5 hrs ago",
    agentName: "Medication Safety Agent",
    agentIcon: <Pill className="size-4" />,
    description: "Completed daily medication reconciliation for Memory Care unit. All 24 residents verified. 0 discrepancies found. Compliance score: 100%.",
    status: "completed",
    category: "actions",
  },
  {
    id: "12",
    timestamp: "2 hrs ago",
    agentName: "Clinical Documentation AI",
    agentIcon: <Brain className="size-4" />,
    description: "Analyzed 48 nursing notes from last 24 hours. Identified 5 notes with insufficient detail for regulatory compliance. Suggested improvements sent to respective nurses.",
    impact: "Compliance Flag",
    status: "in-progress",
    category: "actions",
  },
  {
    id: "13",
    timestamp: "2.5 hrs ago",
    agentName: "Staffing Predictor",
    agentIcon: <Users className="size-4" />,
    description: "Weekend staffing model finalized. Optimal coverage achieved with current schedule. No additional PRN staff needed. Cost efficiency score: 94/100.",
    status: "completed",
    category: "insights",
  },
  {
    id: "14",
    timestamp: "2.5 hrs ago",
    agentName: "Claims Scrubber",
    agentIcon: <FileSearch className="size-4" />,
    description: "Monthly payer contract compliance check completed. Identified 2 underbilled therapy sessions for Medicare residents. Revenue recovery submitted: $1,840.",
    impact: "$1,840 recovered",
    status: "completed",
    category: "actions",
  },
  {
    id: "15",
    timestamp: "3 hrs ago",
    agentName: "Fall Prevention AI",
    agentIcon: <Shield className="size-4" />,
    description: "Weekly risk assessment updated for all 127 residents. 4 residents moved to elevated risk category. Individualized intervention plans generated and sent to care teams.",
    impact: "4 Risk Elevations",
    status: "completed",
    category: "critical",
  },
]

const statusConfig: Record<ActivityStatus, { label: string; color: string; icon: React.ReactNode }> = {
  completed: {
    label: "Completed",
    color: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    icon: <CheckCircle2 className="size-3" />,
  },
  "in-progress": {
    label: "In Progress",
    color: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    icon: <Clock className="size-3" />,
  },
  "requires-review": {
    label: "Requires Review",
    color: "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]",
    icon: <Eye className="size-3" />,
  },
}

const filterOptions: { key: ActivityFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "critical", label: "Critical" },
  { key: "actions", label: "Actions" },
  { key: "insights", label: "Insights" },
]

export default function AiActivityFeedPage() {
  const [activeFilter, setActiveFilter] = useState<ActivityFilter>("all")

  const filteredActivities = activityData.filter((item) => {
    if (activeFilter === "all") return true
    return item.category === activeFilter
  })

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="AI Activity Feed"
        description="Real-time log of all AI agent actions, insights, and alerts"
      >
        <div className="flex items-center gap-2">
          <Link href="/ai-command-center">
            <Button variant="outline" size="sm" className="gap-1">
              <ArrowLeft className="size-3" />
              Command Center
            </Button>
          </Link>
        </div>
      </PageHeader>

      {/* Filter Buttons */}
      <div className="flex items-center gap-2">
        {filterOptions.map((filter) => (
          <Button
            key={filter.key}
            variant={activeFilter === filter.key ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter(filter.key)}
            className="gap-1.5"
          >
            {filter.key === "critical" && <AlertTriangle className="size-3" />}
            {filter.key === "actions" && <Zap className="size-3" />}
            {filter.key === "insights" && <Activity className="size-3" />}
            {filter.label}
            {filter.key !== "all" && (
              <span className="ml-0.5 text-[0.65rem] opacity-70">
                ({activityData.filter((a) => a.category === filter.key).length})
              </span>
            )}
          </Button>
        ))}
      </div>

      {/* Activity Timeline */}
      <div className="relative space-y-3">
        {/* Timeline line */}
        <div className="absolute left-[23px] top-4 bottom-4 w-px bg-border/50" />

        {filteredActivities.map((item) => {
          const statusInfo = statusConfig[item.status]
          return (
            <GlassCard
              key={item.id}
              className="relative ml-0 flex gap-4 p-4 transition-all hover:bg-muted/20"
            >
              {/* Timeline dot */}
              <div className="relative z-10 flex size-[18px] shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary ring-2 ring-background">
                <div className="size-2 rounded-full bg-primary" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 space-y-2">
                {/* Top row: Agent + Time + Status */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 text-primary">
                    {item.agentIcon}
                    <span className="text-xs font-semibold text-foreground">{item.agentName}</span>
                  </div>
                  <span className="text-[0.65rem] text-muted-foreground">{item.timestamp}</span>
                  <div className="ml-auto flex items-center gap-2">
                    {item.impact && (
                      <Badge variant="outline" className="text-[0.6rem] h-[18px] gap-1 font-semibold">
                        {item.impact}
                      </Badge>
                    )}
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.6rem] font-medium ${statusInfo.color}`}
                    >
                      {statusInfo.icon}
                      {statusInfo.label}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </GlassCard>
          )
        })}
      </div>
    </div>
  )
}
