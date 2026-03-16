"use client"

import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Shield,
  Calendar,
  ArrowRight,
  ClipboardCheck,
  Users,
  Stethoscope,
  FileText,
} from "lucide-react"

const complianceCategories = [
  { name: "Life Safety", score: 92, icon: Shield, color: "#76FB91" },
  { name: "Resident Rights", score: 95, icon: Users, color: "#76FB91" },
  { name: "Clinical Standards", score: 88, icon: Stethoscope, color: "#42C663" },
  { name: "Administrative", score: 85, icon: FileText, color: "#f59e0b" },
]

const upcomingDeadlines = [
  { title: "Fire Drill Documentation", date: "Mar 20, 2025", category: "Life Safety", priority: "high" },
  { title: "Medication Error Report Submission", date: "Mar 25, 2025", category: "Clinical", priority: "medium" },
  { title: "Staff TB Screening Renewals", date: "Apr 1, 2025", category: "Clinical", priority: "high" },
  { title: "Emergency Preparedness Plan Review", date: "Apr 15, 2025", category: "Admin", priority: "low" },
]

export default function CompliancePage() {
  const overallScore = 87

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Compliance & Surveys"
        description="Survey readiness and regulatory compliance tracking"
      >
        <Button variant="outline" size="sm">
          <ClipboardCheck className="size-3.5 mr-1.5" />
          Run Assessment
        </Button>
      </PageHeader>

      {/* Survey Readiness Score */}
      <GlassCard>
        <div className="flex flex-col items-center py-6">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Survey Readiness Score</p>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-6xl font-bold text-primary font-mono">{overallScore}</span>
            <span className="text-2xl font-medium text-muted-foreground">/100</span>
          </div>
          <div className="mt-4 h-3 w-full max-w-md overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${overallScore}%`,
                background: overallScore >= 90
                  ? "#10b981"
                  : overallScore >= 75
                  ? "#76FB91"
                  : "#f59e0b",
              }}
            />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {overallScore >= 90 ? "Excellent - Survey ready" :
             overallScore >= 75 ? "Good - Minor improvements needed" :
             "Needs attention - Review deficiencies"}
          </p>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Compliance Categories */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Compliance Categories</h3>
            <Button variant="ghost" size="xs" className="gap-1 text-primary">
              Details <ArrowRight className="size-3" />
            </Button>
          </div>
          <div className="space-y-4">
            {complianceCategories.map((cat) => (
              <div key={cat.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <cat.icon className="size-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">{cat.name}</span>
                  </div>
                  <span className={`text-sm font-mono font-bold ${
                    cat.score >= 90 ? "text-emerald-500" : cat.score >= 80 ? "text-primary" : "text-amber-500"
                  }`}>
                    {cat.score}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${cat.score}%`, background: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Upcoming Deadlines */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Upcoming Deadlines</h3>
            </div>
          </div>
          <div className="space-y-2">
            {upcomingDeadlines.map((deadline) => (
              <div
                key={deadline.title}
                className="flex items-start gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/30"
              >
                <div className="mt-0.5">
                  <div className={`size-2 rounded-full ${
                    deadline.priority === "high" ? "bg-red-500" :
                    deadline.priority === "medium" ? "bg-amber-500" :
                    "bg-[#76FB91]"
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{deadline.title}</p>
                  <div className="mt-0.5 flex items-center gap-2">
                    <Badge variant="secondary" className="text-[0.55rem]">{deadline.category}</Badge>
                    <span className="text-[0.65rem] text-muted-foreground">{deadline.date}</span>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className={`shrink-0 text-[0.55rem] ${
                    deadline.priority === "high" ? "bg-red-500/10 text-red-500" :
                    deadline.priority === "medium" ? "bg-amber-500/10 text-amber-600" :
                    "bg-[#76FB91]/10 text-[#76FB91]"
                  }`}
                >
                  {deadline.priority}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
