"use client"

import { useState } from "react"
import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Plus,
  Sparkles,
  ArrowRight,
  FileText,
} from "lucide-react"

type FilterStatus = "all" | "active" | "review-due" | "expired"

const carePlans = [
  { id: 1, resident: "Margaret Johnson", type: "Fall Prevention", startDate: "Sep 15, 2024", reviewDate: "Jan 15, 2025", status: "Active", aiSuggestions: 2 },
  { id: 2, resident: "Robert Williams", type: "Pain Management", startDate: "Oct 1, 2024", reviewDate: "Jan 1, 2025", status: "Review Due", aiSuggestions: 3 },
  { id: 3, resident: "Eleanor Davis", type: "Diabetes Management", startDate: "Aug 20, 2024", reviewDate: "Feb 20, 2025", status: "Active", aiSuggestions: 0 },
  { id: 4, resident: "Harold Martinez", type: "Cognitive Care", startDate: "Nov 5, 2024", reviewDate: "Feb 5, 2025", status: "Active", aiSuggestions: 1 },
  { id: 5, resident: "Dorothy Chen", type: "Nutritional Support", startDate: "Jul 12, 2024", reviewDate: "Dec 12, 2024", status: "Expired", aiSuggestions: 4 },
  { id: 6, resident: "James Thompson", type: "Wound Care", startDate: "Dec 1, 2024", reviewDate: "Mar 1, 2025", status: "Active", aiSuggestions: 1 },
  { id: 7, resident: "Patricia Brown", type: "Medication Management", startDate: "Oct 15, 2024", reviewDate: "Jan 5, 2025", status: "Review Due", aiSuggestions: 2 },
  { id: 8, resident: "George Wilson", type: "Mobility & Rehab", startDate: "Nov 20, 2024", reviewDate: "Feb 20, 2025", status: "Active", aiSuggestions: 0 },
  { id: 9, resident: "Betty Anderson", type: "Behavioral Health", startDate: "Sep 1, 2024", reviewDate: "Dec 28, 2024", status: "Expired", aiSuggestions: 5 },
  { id: 10, resident: "William Taylor", type: "Cardiac Care", startDate: "Dec 10, 2024", reviewDate: "Mar 10, 2025", status: "Active", aiSuggestions: 1 },
]

function getStatusBadgeClasses(status: string) {
  switch (status) {
    case "Active":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    case "Review Due":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    case "Expired":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
    default:
      return ""
  }
}

export default function CarePlansPage() {
  const { currentCommunity } = useCommunity()
  const [filter, setFilter] = useState<FilterStatus>("all")

  const filteredPlans = carePlans.filter((plan) => {
    if (filter === "all") return true
    if (filter === "active") return plan.status === "Active"
    if (filter === "review-due") return plan.status === "Review Due"
    if (filter === "expired") return plan.status === "Expired"
    return true
  })

  const filters: { label: string; value: FilterStatus }[] = [
    { label: "All", value: "all" },
    { label: "Active", value: "active" },
    { label: "Review Due", value: "review-due" },
    { label: "Expired", value: "expired" },
  ]

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Care Plans"
        description={`Manage care plans for ${currentCommunity.name}`}
      >
        <Button size="sm" className="gap-1.5">
          <Plus className="size-3.5" />
          New Care Plan
        </Button>
      </PageHeader>

      {/* Filters */}
      <div className="flex items-center gap-2">
        {filters.map((f) => (
          <Button
            key={f.value}
            variant={filter === f.value ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(f.value)}
          >
            {f.label}
            {f.value !== "all" && (
              <Badge variant="secondary" className="ml-1.5 h-4 text-[0.6rem]">
                {carePlans.filter((p) =>
                  f.value === "active" ? p.status === "Active" :
                  f.value === "review-due" ? p.status === "Review Due" :
                  f.value === "expired" ? p.status === "Expired" : true
                ).length}
              </Badge>
            )}
          </Button>
        ))}
      </div>

      {/* Care Plans Table */}
      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Resident Name</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Care Plan Type</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Start Date</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Review Date</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">AI Suggestions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filteredPlans.map((plan) => (
                <tr key={plan.id} className="transition-colors hover:bg-muted/30 cursor-pointer">
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-[0.6rem] font-semibold text-primary">
                        {plan.resident.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="font-medium text-foreground">{plan.resident}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-1.5 text-foreground">
                      <FileText className="size-3.5 text-muted-foreground" />
                      {plan.type}
                    </div>
                  </td>
                  <td className="py-3 text-muted-foreground">{plan.startDate}</td>
                  <td className="py-3 text-muted-foreground">{plan.reviewDate}</td>
                  <td className="py-3">
                    <Badge variant="secondary" className={getStatusBadgeClasses(plan.status)}>
                      {plan.status}
                    </Badge>
                  </td>
                  <td className="py-3">
                    {plan.aiSuggestions > 0 ? (
                      <Badge variant="secondary" className="gap-1 bg-primary/10 text-primary">
                        <Sparkles className="size-3" />
                        {plan.aiSuggestions}
                      </Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground">--</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* AI Insight Card */}
      <GlassCard className="border-l-[3px] border-l-primary/60 bg-primary/5">
        <div className="flex items-start gap-3">
          <div className="mt-0.5">
            <Sparkles className="size-4 text-primary" />
          </div>
          <div className="flex-1 space-y-1.5">
            <p className="text-sm font-semibold text-foreground">AI Care Plan Generator</p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Vaolithic AI has analyzed recent assessment data and identified 5 residents who may benefit from updated or new care plans.
              The AI can auto-generate draft care plans based on clinical data, assessment results, and evidence-based protocols.
            </p>
            <Button variant="ghost" size="xs" className="mt-1 -ml-2 gap-1 text-primary hover:text-primary">
              Review AI Suggestions
              <ArrowRight className="size-3" />
            </Button>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
