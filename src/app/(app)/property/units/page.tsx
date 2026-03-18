"use client"

import { useState } from "react"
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

interface Unit {
  id: string
  unit: string
  building: string
  floor: number
  type: string
  careLevel: string
  status: UnitStatus
  resident: string | null
  monthlyRate: number
  note?: string
}

// Story-consistent units for Oxnard Vista — residents from residents.ts, operations from operations.ts
const oxnardVistaUnits: Unit[] = [
  // --- AL Wing (residents from residents.ts + operations story) ---
  { id: "u-01", unit: "202-A", building: "AL Wing", floor: 2, type: "1BR", careLevel: "AL", status: "Occupied", resident: "Edward Kim", monthlyRate: 5100 },
  { id: "u-02", unit: "204-A", building: "AL Wing", floor: 2, type: "1BR", careLevel: "AL", status: "Occupied", resident: "Eleanor Vance", monthlyRate: 5200 },
  { id: "u-03", unit: "204-B", building: "AL Wing", floor: 2, type: "1BR", careLevel: "AL", status: "Maintenance", resident: null, monthlyRate: 5400, note: "HVAC repair — blocks Sullivan move-in Mar 19" },
  { id: "u-04", unit: "208-A", building: "AL Wing", floor: 2, type: "1BR", careLevel: "AL", status: "Occupied", resident: "Betty Anderson", monthlyRate: 5000, note: "Currently on LOA" },
  { id: "u-05", unit: "210-A", building: "AL Wing", floor: 2, type: "1BR", careLevel: "AL", status: "Occupied", resident: "Virginia Delgado", monthlyRate: 5100 },
  { id: "u-06", unit: "214-B", building: "AL Wing", floor: 2, type: "1BR", careLevel: "AL", status: "Occupied", resident: "Margaret Thompson", monthlyRate: 5300 },
  { id: "u-07", unit: "302-B", building: "AL Wing", floor: 3, type: "1BR", careLevel: "AL", status: "Occupied", resident: "George Yamamoto", monthlyRate: 5200 },
  { id: "u-08", unit: "305-A", building: "AL Wing", floor: 3, type: "1BR", careLevel: "AL", status: "Occupied", resident: "Robert Garcia", monthlyRate: 5100 },
  { id: "u-09", unit: "306-A", building: "AL Wing", floor: 3, type: "1BR", careLevel: "AL", status: "Occupied", resident: "Donald Washington", monthlyRate: 5300 },
  { id: "u-10", unit: "310-A", building: "AL Wing", floor: 3, type: "1BR", careLevel: "AL", status: "Reserved", resident: null, monthlyRate: 5100, note: "Reserved for Catherine Moore — move-in Mar 22" },
  { id: "u-11", unit: "AL-301", building: "AL Wing", floor: 3, type: "1BR", careLevel: "AL", status: "Vacant", resident: null, monthlyRate: 5100 },
  // --- Memory Care (residents from residents.ts) ---
  { id: "u-12", unit: "MC-08", building: "Memory Care", floor: 1, type: "Studio", careLevel: "MC", status: "Occupied", resident: "Dorothy Campbell", monthlyRate: 7500 },
  { id: "u-13", unit: "MC-12", building: "Memory Care", floor: 1, type: "Studio", careLevel: "MC", status: "Occupied", resident: "Harold Mitchell", monthlyRate: 7800 },
  { id: "u-14", unit: "MC-15", building: "Memory Care", floor: 1, type: "Studio", careLevel: "MC", status: "Occupied", resident: "Frances Kowalski", monthlyRate: 8200 },
  { id: "u-15", unit: "MC-20", building: "Memory Care", floor: 1, type: "Studio", careLevel: "MC", status: "Occupied", resident: "Arthur Johansson", monthlyRate: 8200 },
  // --- Independent Living (residents from residents.ts + admissions story) ---
  { id: "u-16", unit: "102-A", building: "IL Building", floor: 1, type: "1BR", careLevel: "IL", status: "Occupied", resident: "James Nakamura", monthlyRate: 3400 },
  { id: "u-17", unit: "104-B", building: "IL Building", floor: 1, type: "1BR", careLevel: "IL", status: "Occupied", resident: "Louise Pham", monthlyRate: 3400 },
  { id: "u-18", unit: "106-A", building: "IL Building", floor: 1, type: "1BR", careLevel: "IL", status: "Occupied", resident: "Charles Rivera", monthlyRate: 3600 },
  { id: "u-19", unit: "108-A", building: "IL Building", floor: 1, type: "1BR", careLevel: "IL", status: "Occupied", resident: "Helen Okafor", monthlyRate: 3400 },
  { id: "u-20", unit: "IL-09", building: "IL Building", floor: 1, type: "1BR", careLevel: "IL", status: "Occupied", resident: "Thomas Keller", monthlyRate: 3400 },
  { id: "u-21", unit: "110-B", building: "IL Building", floor: 1, type: "1BR", careLevel: "IL", status: "Occupied", resident: "Patricia Wong", monthlyRate: 3600 },
]

const fallbackUnits: Unit[] = [
  { id: "u-01", unit: "101-A", building: "Main", floor: 1, type: "1BR", careLevel: "AL", status: "Occupied", resident: "Recent Resident", monthlyRate: 5000 },
  { id: "u-02", unit: "202-A", building: "Main", floor: 2, type: "1BR", careLevel: "AL", status: "Vacant", resident: null, monthlyRate: 5200 },
  { id: "u-03", unit: "105-B", building: "Main", floor: 1, type: "Studio", careLevel: "IL", status: "Occupied", resident: "Sample Resident", monthlyRate: 3800 },
]

function getUnits(communityId: string): Unit[] {
  if (communityId === "oxnard-vista") return oxnardVistaUnits
  return fallbackUnits
}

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

  const allUnits = getUnits(currentCommunity.id)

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
