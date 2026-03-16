"use client"

import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  AlertTriangle,
  Download,
} from "lucide-react"

const deficiencies = [
  {
    surveyDate: "Jan 15, 2025",
    tag: "F-689",
    category: "Resident Rights",
    severity: "G",
    description: "Facility failed to ensure that each resident's environment is as free from accident hazards as possible...",
    correctionStatus: "Corrected",
    pocDueDate: "Feb 15, 2025",
  },
  {
    surveyDate: "Jan 15, 2025",
    tag: "F-880",
    category: "Infection Control",
    severity: "F",
    description: "Facility failed to maintain an infection prevention and control program designed to prevent the spread...",
    correctionStatus: "In Progress",
    pocDueDate: "Mar 15, 2025",
  },
  {
    surveyDate: "Oct 8, 2024",
    tag: "F-812",
    category: "Food Services",
    severity: "E",
    description: "Facility failed to procure food from sources approved or considered satisfactory and store, prepare...",
    correctionStatus: "Corrected",
    pocDueDate: "Nov 8, 2024",
  },
  {
    surveyDate: "Oct 8, 2024",
    tag: "F-684",
    category: "Clinical",
    severity: "D",
    description: "Facility failed to ensure that a resident who enters the facility without pressure ulcers does not develop...",
    correctionStatus: "Corrected",
    pocDueDate: "Nov 8, 2024",
  },
  {
    surveyDate: "Jun 20, 2024",
    tag: "F-756",
    category: "Pharmacy",
    severity: "E",
    description: "Facility failed to ensure that medication error rates are not 5 percent or greater and that residents are...",
    correctionStatus: "Corrected",
    pocDueDate: "Jul 20, 2024",
  },
  {
    surveyDate: "Jun 20, 2024",
    tag: "F-921",
    category: "Life Safety",
    severity: "F",
    description: "Facility failed to maintain proper fire alarm systems and ensure all exit pathways were unobstructed...",
    correctionStatus: "Corrected",
    pocDueDate: "Jul 20, 2024",
  },
]

function getSeverityStyle(severity: string) {
  switch (severity) {
    case "G": return "bg-red-500/10 text-red-500"
    case "F": return "bg-amber-500/10 text-amber-600"
    case "E": return "bg-yellow-500/10 text-yellow-600"
    case "D": return "bg-[#76FB91]/10 text-[#76FB91]"
    default: return "bg-muted text-muted-foreground"
  }
}

function getSeverityLabel(severity: string) {
  switch (severity) {
    case "G": return "Actual Harm"
    case "F": return "Widespread"
    case "E": return "Pattern"
    case "D": return "Isolated"
    default: return severity
  }
}

function getCorrectionStyle(status: string) {
  switch (status) {
    case "Corrected": return "bg-emerald-500/10 text-emerald-600"
    case "In Progress": return "bg-amber-500/10 text-amber-600"
    case "Pending": return "bg-red-500/10 text-red-500"
    default: return "bg-muted text-muted-foreground"
  }
}

export default function DeficiencyTrackingPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Deficiency Tracking"
        description="Track and manage survey deficiencies and plans of correction"
      >
        <Button variant="outline" size="sm">
          <Download className="size-3.5 mr-1.5" />
          Export Report
        </Button>
      </PageHeader>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Total Deficiencies</p>
          <p className="mt-2 text-2xl font-bold text-foreground font-mono">{deficiencies.length}</p>
          <p className="mt-1 text-xs text-muted-foreground">Past 12 months</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Corrected</p>
          <p className="mt-2 text-2xl font-bold text-emerald-500 font-mono">
            {deficiencies.filter(d => d.correctionStatus === "Corrected").length}
          </p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">In Progress</p>
          <p className="mt-2 text-2xl font-bold text-amber-500 font-mono">
            {deficiencies.filter(d => d.correctionStatus === "In Progress").length}
          </p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Highest Severity</p>
          <p className="mt-2 text-2xl font-bold text-red-500 font-mono">G</p>
          <p className="mt-1 text-xs text-muted-foreground">Actual Harm</p>
        </GlassCard>
      </div>

      {/* Deficiency Table */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="size-4 text-amber-500" />
            <h3 className="text-sm font-semibold text-foreground">Survey Deficiencies</h3>
          </div>
          <Badge variant="secondary" className="text-xs">{deficiencies.length} records</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Survey Date</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Tag #</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Category</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Severity</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Description</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">POC Due</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {deficiencies.map((def, idx) => (
                <tr key={idx} className="transition-colors hover:bg-muted/30">
                  <td className="py-3 text-sm text-muted-foreground whitespace-nowrap">{def.surveyDate}</td>
                  <td className="py-3">
                    <span className="text-sm font-mono font-medium text-primary">{def.tag}</span>
                  </td>
                  <td className="py-3">
                    <Badge variant="secondary" className="text-[0.6rem]">{def.category}</Badge>
                  </td>
                  <td className="py-3">
                    <Badge variant="secondary" className={`text-[0.6rem] ${getSeverityStyle(def.severity)}`}>
                      {def.severity} - {getSeverityLabel(def.severity)}
                    </Badge>
                  </td>
                  <td className="py-3 text-sm text-muted-foreground max-w-xs truncate">{def.description}</td>
                  <td className="py-3">
                    <Badge variant="secondary" className={`text-[0.6rem] ${getCorrectionStyle(def.correctionStatus)}`}>
                      {def.correctionStatus}
                    </Badge>
                  </td>
                  <td className="py-3 text-sm text-muted-foreground whitespace-nowrap">{def.pocDueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}
