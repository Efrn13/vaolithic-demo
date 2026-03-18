"use client"

import { useState } from "react"
import { getUnits, type UnitInventoryRecord } from "@/data/units"
import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Building2,
  ChevronRight,
} from "lucide-react"

type UnitStatus = "Occupied" | "Vacant" | "Maintenance" | "Reserved"

const statusColor: Record<UnitStatus, string> = {
  Occupied: "bg-emerald-500/10 text-emerald-600",
  Vacant: "bg-red-500/10 text-red-600",
  Maintenance: "bg-amber-500/10 text-amber-600",
  Reserved: "bg-blue-500/10 text-blue-600",
}

const filterOptions: Array<{ label: string; value: UnitStatus | "All" }> = [
  { label: "All", value: "All" },
  { label: "Occupied", value: "Occupied" },
  { label: "Vacant", value: "Vacant" },
  { label: "Maintenance", value: "Maintenance" },
  { label: "Reserved", value: "Reserved" },
]

export default function UnitsPage() {
  const { currentCommunity } = useCommunity()
  const [activeFilter, setActiveFilter] = useState<UnitStatus | "All">("All")

  const allUnits: UnitInventoryRecord[] = getUnits(currentCommunity.id)

  const filteredUnits =
    activeFilter === "All"
      ? allUnits
      : allUnits.filter((u) => u.status === activeFilter)

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Units"
        description={`Unit inventory for ${currentCommunity.name}`}
      />

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {filterOptions.map((opt) => {
          const count =
            opt.value === "All"
              ? allUnits.length
              : allUnits.filter((u) => u.status === opt.value).length
          return (
            <Button
              key={opt.value}
              variant={activeFilter === opt.value ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(opt.value)}
              className="gap-1.5"
            >
              {opt.label}
              <span className="text-[0.65rem] opacity-70">({count})</span>
            </Button>
          )
        })}
      </div>

      {/* Units Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Unit #</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Building</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Floor</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Care Level</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Resident</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Monthly Rate</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filteredUnits.map((unit) => (
                <tr
                  key={unit.id}
                  className="transition-colors hover:bg-muted/50 cursor-pointer"
                >
                  <td className="px-4 py-3 font-medium text-foreground font-mono text-xs">
                    {unit.unit}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="size-3 text-muted-foreground/60" />
                      {unit.building}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{unit.floor}</td>
                  <td className="px-4 py-3 text-foreground text-xs">{unit.type}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="text-[0.65rem]">
                      {unit.careLevel}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${statusColor[unit.status]}`}
                    >
                      {unit.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs max-w-[200px]">
                    {unit.resident ? (
                      <span className="text-foreground truncate block">{unit.resident}</span>
                    ) : unit.note ? (
                      <span className="text-amber-600 dark:text-amber-400 text-[0.65rem] italic">{unit.note}</span>
                    ) : (
                      <span className="text-muted-foreground italic">--</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right text-foreground text-xs font-mono">
                    ${unit.monthlyRate.toLocaleString()}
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
          <span>Showing {filteredUnits.length} of {allUnits.length} units</span>
          <span className="font-mono">
            Avg Rate: ${Math.round(filteredUnits.reduce((sum, u) => sum + u.monthlyRate, 0) / filteredUnits.length).toLocaleString()}
          </span>
        </div>
      </GlassCard>
    </div>
  )
}
