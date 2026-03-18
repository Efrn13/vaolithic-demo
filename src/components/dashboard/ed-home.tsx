"use client"

import { useState } from "react"
import { useCommunity } from "@/providers/community-provider"
import { useRole } from "@/providers/role-provider"
import { getDashboardData } from "@/data/dashboard"
import { PageHeader } from "@/components/shared/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
import { cn } from "@/lib/utils"
import { AIOperatingBrief } from "./sections/ai-operating-brief"
import { AINextActions } from "./sections/ai-next-actions"
import { PriorityActionRow } from "./sections/priority-action-row"
import { OperationalControlRow } from "./sections/operational-control-row"
import { SecondaryContextRow } from "./sections/secondary-context-row"

interface EDHomeProps {
  showHeader?: boolean
}

export function EDHome({ showHeader = true }: EDHomeProps) {
  const { currentCommunity } = useCommunity()
  const { currentUser } = useRole()
  const data = getDashboardData(currentCommunity.id)
  const [showBrief, setShowBrief] = useState(true)

  return (
    <div
      className={cn(
        "space-y-6 animate-page-in",
        showHeader ? "p-6 sm:p-8" : "px-6 pb-6 sm:px-8 sm:pb-8"
      )}
    >
      {showHeader && (
        <PageHeader
          title="Home"
          description={`${currentCommunity.name}`}
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1.5 py-1 bg-[var(--secondary)] rounded-full">
              <div className="size-1.5 rounded-full bg-[var(--primary)] animate-pulse" />
              Live
            </Badge>
            <Button variant="outline" size="sm" className="rounded-xl border-[var(--border)] bg-[var(--card)] hover:bg-[var(--secondary)]">
              <Calendar className="size-3.5 mr-1.5" />
              Today
            </Button>
          </div>
        </PageHeader>
      )}

      {/* 1. AI Operating Brief */}
      {showBrief && data.operatingBrief && (
        <AIOperatingBrief
          userName={currentUser.name.split(" ")[0]}
          items={data.operatingBrief.items}
          updatedAgo={data.operatingBrief.updatedAgo}
          onDismiss={() => setShowBrief(false)}
        />
      )}

      {/* 1b. AI Next Best Actions */}
      {data.aiNextActions && (
        <AINextActions items={data.aiNextActions.items} />
      )}

      {/* 2. Priority Action Row */}
      <PriorityActionRow
        staffingSnapshot={data.staffingSnapshot}
        laborPressure={data.laborPressure}
        moveInReadiness={data.moveInReadiness}
        alerts={data.alerts}
        complianceRisk={data.complianceRisk}
      />

      {/* 3. Operational Control Row */}
      <OperationalControlRow
        tasks={data.tasks}
        familyEngagement={data.familyEngagement}
        operationsBlockers={data.operationsBlockers}
        occupancy={data.occupancy}
        census={data.census}
        occupancyForecast={data.occupancyForecast}
      />

      {/* 4. Secondary Context Row */}
      <SecondaryContextRow
        todaySchedule={data.todaySchedule}
        shiftHandoff={data.shiftHandoff}
        recentAdmissions={data.recentAdmissions}
        moveOuts={data.moveOuts}
        crossDeptEscalations={data.crossDeptEscalations}
        revenueAtRisk={data.revenueAtRisk}
      />
    </div>
  )
}
