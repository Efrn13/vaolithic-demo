"use client"

import { useState } from "react"
import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Plus,
  Search,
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
}

const mockUnits: Unit[] = [
  { id: "1", unit: "A-101", building: "Building A", floor: 1, type: "Studio", careLevel: "IL", status: "Occupied", resident: "Eleanor Vance", monthlyRate: 4200 },
  { id: "2", unit: "A-102", building: "Building A", floor: 1, type: "1BR", careLevel: "IL", status: "Occupied", resident: "George Hartley", monthlyRate: 5100 },
  { id: "3", unit: "A-103", building: "Building A", floor: 1, type: "1BR", careLevel: "AL", status: "Vacant", resident: null, monthlyRate: 6800 },
  { id: "4", unit: "A-204", building: "Building A", floor: 2, type: "2BR", careLevel: "AL", status: "Occupied", resident: "Martha & Raymond Schultz", monthlyRate: 8200 },
  { id: "5", unit: "B-101", building: "Building B", floor: 1, type: "Studio", careLevel: "MC", status: "Occupied", resident: "Dorothy Chen", monthlyRate: 7500 },
  { id: "6", unit: "B-102", building: "Building B", floor: 1, type: "1BR", careLevel: "MC", status: "Maintenance", resident: null, monthlyRate: 8900 },
  { id: "7", unit: "B-203", building: "Building B", floor: 2, type: "2BR", careLevel: "AL", status: "Occupied", resident: "Harold Finch", monthlyRate: 7800 },
  { id: "8", unit: "B-204", building: "Building B", floor: 2, type: "1BR", careLevel: "AL", status: "Reserved", resident: null, monthlyRate: 6500 },
  { id: "9", unit: "C-101", building: "Building C", floor: 1, type: "Studio", careLevel: "IL", status: "Occupied", resident: "Virginia Wolfe", monthlyRate: 4000 },
  { id: "10", unit: "C-102", building: "Building C", floor: 1, type: "2BR", careLevel: "IL", status: "Occupied", resident: "James & Ruth Patterson", monthlyRate: 6200 },
  { id: "11", unit: "C-203", building: "Building C", floor: 2, type: "1BR", careLevel: "AL", status: "Vacant", resident: null, monthlyRate: 6700 },
  { id: "12", unit: "C-308", building: "Building C", floor: 3, type: "2BR", careLevel: "AL", status: "Reserved", resident: null, monthlyRate: 8400 },
]

const statusColor: Record<UnitStatus, string> = {
  Occupied: "bg-emerald-500/10 text-emerald-600",
  Vacant: "bg-red-500/10 text-red-600",
  Maintenance: "bg-amber-500/10 text-amber-600",
  Reserved: "bg-[#76FB91]/10 text-[#76FB91]",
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

  const filteredUnits =
    activeFilter === "All"
      ? mockUnits
      : mockUnits.filter((u) => u.status === activeFilter)

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Units"
        description={`Unit inventory and status for ${currentCommunity.name}`}
      >
        <Button size="sm">
          <Plus className="size-3.5 mr-1.5" />
          Add Unit
        </Button>
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {filterOptions.map((opt) => {
          const count =
            opt.value === "All"
              ? mockUnits.length
              : mockUnits.filter((u) => u.status === opt.value).length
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
                  <td className="px-4 py-3 text-foreground text-xs truncate max-w-[180px]">
                    {unit.resident ?? (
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
          <span>Showing {filteredUnits.length} of {mockUnits.length} units</span>
          <span className="font-mono">
            Avg Rate: ${Math.round(filteredUnits.reduce((sum, u) => sum + u.monthlyRate, 0) / filteredUnits.length).toLocaleString()}
          </span>
        </div>
      </GlassCard>
    </div>
  )
}
