"use client"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import {
  GraduationCap,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react"

const trainingModules = [
  { name: "Fire Safety & Evacuation", category: "Safety", assignedTo: "All Staff", dueDate: "Mar 31, 2025", status: "Completed", progress: 100 },
  { name: "Infection Control & Prevention", category: "Clinical", assignedTo: "Clinical Staff", dueDate: "Apr 15, 2025", status: "In Progress", progress: 72 },
  { name: "Fall Prevention Protocol", category: "Clinical", assignedTo: "Nursing & CNA", dueDate: "Apr 1, 2025", status: "In Progress", progress: 58 },
  { name: "HIPAA Privacy & Security", category: "Compliance", assignedTo: "All Staff", dueDate: "Mar 20, 2025", status: "Overdue", progress: 45 },
  { name: "Abuse Prevention & Reporting", category: "Compliance", assignedTo: "All Staff", dueDate: "Apr 30, 2025", status: "Not Started", progress: 0 },
  { name: "CPR & First Aid Renewal", category: "Clinical", assignedTo: "Clinical Staff", dueDate: "May 15, 2025", status: "In Progress", progress: 34 },
  { name: "Dementia Care Best Practices", category: "Clinical", assignedTo: "MC Staff", dueDate: "Apr 15, 2025", status: "In Progress", progress: 61 },
  { name: "Medication Administration", category: "Clinical", assignedTo: "Nursing", dueDate: "Mar 25, 2025", status: "Completed", progress: 100 },
]

function getStatusStyle(status: string) {
  switch (status) {
    case "Completed": return "bg-emerald-500/10 text-emerald-600"
    case "In Progress": return "bg-[#76FB91]/10 text-[#76FB91]"
    case "Overdue": return "bg-red-500/10 text-red-500"
    case "Not Started": return "bg-muted text-muted-foreground"
    default: return "bg-muted text-muted-foreground"
  }
}

function getCategoryStyle(category: string) {
  switch (category) {
    case "Safety": return "bg-amber-500/10 text-amber-600"
    case "Clinical": return "bg-[#76FB91]/10 text-[#76FB91]"
    case "Compliance": return "bg-purple-500/10 text-purple-600"
    default: return "bg-muted text-muted-foreground"
  }
}

export default function TrainingPage() {
  const completed = trainingModules.filter(m => m.status === "Completed").length
  const inProgress = trainingModules.filter(m => m.status === "In Progress").length
  const overdue = trainingModules.filter(m => m.status === "Overdue").length
  const complianceRate = Math.round(
    (trainingModules.reduce((sum, m) => sum + m.progress, 0) / (trainingModules.length * 100)) * 100
  )

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Training & Compliance"
        description="Staff training modules and certification tracking"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Modules Complete"
          value={completed}
          subtitle={`of ${trainingModules.length} total`}
          icon={<CheckCircle2 className="size-5" />}
        />
        <StatCard
          title="In Progress"
          value={inProgress}
          subtitle="Active training"
          icon={<BookOpen className="size-5" />}
        />
        <StatCard
          title="Overdue"
          value={overdue}
          subtitle="Requires attention"
          icon={<AlertTriangle className="size-5" />}
        />
        <StatCard
          title="Compliance Rate"
          value={`${complianceRate}%`}
          subtitle="Overall completion"
          trend={{ value: 3.2, label: "vs last month" }}
          icon={<GraduationCap className="size-5" />}
        />
      </div>

      {/* Training Table */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Training Modules</h3>
          <Badge variant="secondary" className="text-xs">{trainingModules.length} modules</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Module Name</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Category</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Assigned To</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Due Date</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {trainingModules.map((module) => (
                <tr key={module.name} className="transition-colors hover:bg-muted/30">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="size-4 shrink-0 text-primary" />
                      <span className="text-sm font-medium text-foreground">{module.name}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <Badge variant="secondary" className={`text-[0.6rem] ${getCategoryStyle(module.category)}`}>
                      {module.category}
                    </Badge>
                  </td>
                  <td className="py-3 text-sm text-muted-foreground">{module.assignedTo}</td>
                  <td className="py-3">
                    <span className={`text-sm ${module.status === "Overdue" ? "font-medium text-red-500" : "text-muted-foreground"}`}>
                      {module.dueDate}
                    </span>
                  </td>
                  <td className="py-3">
                    <Badge variant="secondary" className={`text-[0.6rem] ${getStatusStyle(module.status)}`}>
                      {module.status}
                    </Badge>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${module.progress}%`,
                            background: module.progress === 100
                              ? "#10b981"
                              : module.status === "Overdue"
                              ? "#ef4444"
                              : "#76FB91",
                          }}
                        />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">{module.progress}%</span>
                    </div>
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
