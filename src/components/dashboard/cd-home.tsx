"use client"

import { useState } from "react"
import { useCommunity } from "@/providers/community-provider"
import { useRole } from "@/providers/role-provider"
import { getClinicalDashboardData } from "@/data/clinical-dashboard"
import { PageHeader } from "@/components/shared/page-header"
import { Badge } from "@/components/ui/badge"
import { ClinicalAIBrief } from "./sections/clinical-ai-brief"
import { ClinicalPriorityRow } from "./sections/clinical-priority-row"
import { CareOperationsRow } from "./sections/care-operations-row"
import { ClinicalContextRow } from "./sections/clinical-context-row"

export function CDHome() {
  const { currentCommunity } = useCommunity()
  const { currentUser } = useRole()
  const data = getClinicalDashboardData(currentCommunity.id)
  const [showBrief, setShowBrief] = useState(true)

  return (
    <div className="space-y-6 p-6 sm:p-8 animate-page-in">
      {/* Header */}
      <PageHeader
        title="Clinical Home"
        description={currentCommunity.name}
      >
        <Badge
          variant="secondary"
          className="gap-1.5 py-1 bg-[var(--secondary)] rounded-full"
        >
          <div className="size-1.5 rounded-full bg-blue-500 animate-pulse" />
          Live
        </Badge>
      </PageHeader>

      {/* 1. Clinical AI Brief */}
      {showBrief && (
        <ClinicalAIBrief
          userName={currentUser.name.split(" ")[0]}
          items={data.clinicalBrief.items}
          updatedAgo={data.clinicalBrief.updatedAgo}
          onDismiss={() => setShowBrief(false)}
        />
      )}

      {/* 2. High-Priority Clinical Row */}
      <ClinicalPriorityRow
        highRiskResidents={data.highRiskResidents}
        medWatch={data.medWatch}
        assessmentsDue={data.assessmentsDue}
        documentationRisk={data.documentationRisk}
      />

      {/* 3. Care Operations Row */}
      <CareOperationsRow
        incidentFollowUp={data.incidentFollowUp}
        physicianOrders={data.physicianOrders}
        staffingByAcuity={data.staffingByAcuity}
        familyClinicalFollowUp={data.familyClinicalFollowUp}
      />

      {/* 4. Secondary Clinical Context Row */}
      <ClinicalContextRow
        carePlans={data.carePlans}
        declineWatch={data.declineWatch}
        clinicalHandoff={data.clinicalHandoff}
        censusMix={data.censusMix}
      />
    </div>
  )
}
