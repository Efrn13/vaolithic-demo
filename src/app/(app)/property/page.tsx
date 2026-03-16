"use client"

import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Building2,
  Bed,
  DollarSign,
  Wrench,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  User,
} from "lucide-react"

const unitStatusData = {
  occupied: 88,
  vacant: 14,
  maintenance: 6,
  reserved: 12,
}

const revenueByType = [
  { label: "Studio", amount: 142000, pct: 18 },
  { label: "1 Bedroom", amount: 298000, pct: 38 },
  { label: "2 Bedroom", amount: 247000, pct: 31 },
  { label: "Suite", amount: 102000, pct: 13 },
]

const upcomingMoveIns = [
  { name: "Margaret Thompson", unit: "B-204", date: "Mar 18, 2026", careLevel: "Assisted Living" },
  { name: "Robert Chen", unit: "A-115", date: "Mar 22, 2026", careLevel: "Memory Care" },
  { name: "Dorothy Williams", unit: "C-308", date: "Mar 25, 2026", careLevel: "Independent Living" },
  { name: "James Patterson", unit: "B-112", date: "Apr 1, 2026", careLevel: "Assisted Living" },
]

const upcomingMoveOuts = [
  { name: "Helen Martinez", unit: "A-103", date: "Mar 20, 2026", reason: "Transfer to SNF" },
  { name: "Walter Gibson", unit: "C-215", date: "Mar 28, 2026", reason: "Family relocation" },
  { name: "Patricia Nelson", unit: "B-310", date: "Apr 5, 2026", reason: "End of lease" },
]

export default function PropertyDashboardPage() {
  const { currentCommunity } = useCommunity()

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Property Dashboard"
        description={`Property operations for ${currentCommunity.name}`}
      >
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </Badge>
          <Button variant="outline" size="sm">
            <Calendar className="size-3.5 mr-1.5" />
            Today
          </Button>
        </div>
      </PageHeader>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Units"
          value={currentCommunity.totalUnits}
          subtitle={`IL: ${currentCommunity.unitBreakdown.IL} · AL: ${currentCommunity.unitBreakdown.AL} · MC: ${currentCommunity.unitBreakdown.MC}`}
          icon={<Building2 className="size-5" />}
        />
        <StatCard
          title="Occupancy Rate"
          value={`${Math.round(currentCommunity.occupancy * 100)}%`}
          subtitle={`${currentCommunity.occupiedUnits} of ${currentCommunity.totalUnits} occupied`}
          trend={{ value: 1.5, label: "vs last month" }}
          icon={<Bed className="size-5" />}
        />
        <StatCard
          title="Avg Monthly Rate"
          value="$6,580"
          subtitle="Per unit average"
          trend={{ value: 3.2, label: "vs last quarter" }}
          icon={<DollarSign className="size-5" />}
        />
        <StatCard
          title="Maintenance Open"
          value={14}
          subtitle="3 overdue"
          trend={{ value: -8, label: "vs last week" }}
          icon={<Wrench className="size-5" />}
        />
      </div>

      {/* Unit Status + Revenue Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Unit Status Summary */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Unit Status Summary</h3>
            <span className="text-xs text-muted-foreground">
              {unitStatusData.occupied + unitStatusData.vacant + unitStatusData.maintenance + unitStatusData.reserved} total
            </span>
          </div>

          {/* Legend */}
          <div className="mb-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="size-2.5 rounded-sm bg-emerald-500" />
              Occupied ({unitStatusData.occupied})
            </div>
            <div className="flex items-center gap-1.5">
              <div className="size-2.5 rounded-sm bg-red-500" />
              Vacant ({unitStatusData.vacant})
            </div>
            <div className="flex items-center gap-1.5">
              <div className="size-2.5 rounded-sm bg-amber-500" />
              Maintenance ({unitStatusData.maintenance})
            </div>
            <div className="flex items-center gap-1.5">
              <div className="size-2.5 rounded-sm bg-[#76FB91]" />
              Reserved ({unitStatusData.reserved})
            </div>
          </div>

          {/* Mini colored boxes grid */}
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: unitStatusData.occupied }).map((_, i) => (
              <div
                key={`occ-${i}`}
                className="size-3 rounded-[3px] bg-emerald-500/80 transition-colors hover:bg-emerald-400"
              />
            ))}
            {Array.from({ length: unitStatusData.reserved }).map((_, i) => (
              <div
                key={`res-${i}`}
                className="size-3 rounded-[3px] bg-[#76FB91]/80 transition-colors hover:bg-[#5CE07A]"
              />
            ))}
            {Array.from({ length: unitStatusData.maintenance }).map((_, i) => (
              <div
                key={`maint-${i}`}
                className="size-3 rounded-[3px] bg-amber-500/80 transition-colors hover:bg-amber-400"
              />
            ))}
            {Array.from({ length: unitStatusData.vacant }).map((_, i) => (
              <div
                key={`vac-${i}`}
                className="size-3 rounded-[3px] bg-red-500/80 transition-colors hover:bg-red-400"
              />
            ))}
          </div>
        </GlassCard>

        {/* Revenue by Unit Type */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Revenue by Unit Type</h3>
            <span className="text-xs text-muted-foreground font-mono">$789,000 /mo</span>
          </div>
          <div className="space-y-4">
            {revenueByType.map((item) => (
              <div key={item.label}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground">{item.label}</span>
                  <span className="text-muted-foreground font-mono">
                    ${(item.amount / 1000).toFixed(0)}k ({item.pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${item.pct}%`,
                      background: `rgba(118, 251, 145, ${0.3 + item.pct * 0.007})`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Move-ins / Move-outs Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Upcoming Move-ins */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ArrowDownLeft className="size-4 text-emerald-500" />
              <h3 className="text-sm font-semibold text-foreground">Upcoming Move-ins</h3>
            </div>
            <Badge variant="secondary" className="text-xs">
              {upcomingMoveIns.length} scheduled
            </Badge>
          </div>
          <div className="space-y-3">
            {upcomingMoveIns.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/50"
              >
                <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-semibold text-emerald-600">
                  {item.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                  <p className="text-[0.65rem] text-muted-foreground">
                    Unit {item.unit} · {item.careLevel}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[0.65rem] text-muted-foreground shrink-0">
                  <Calendar className="size-3" />
                  {item.date}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Upcoming Move-outs */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ArrowUpRight className="size-4 text-amber-500" />
              <h3 className="text-sm font-semibold text-foreground">Upcoming Move-outs</h3>
            </div>
            <Badge variant="secondary" className="text-xs">
              {upcomingMoveOuts.length} scheduled
            </Badge>
          </div>
          <div className="space-y-3">
            {upcomingMoveOuts.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/50"
              >
                <div className="flex size-8 items-center justify-center rounded-full bg-amber-500/10 text-xs font-semibold text-amber-600">
                  {item.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                  <p className="text-[0.65rem] text-muted-foreground">
                    Unit {item.unit} · {item.reason}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[0.65rem] text-muted-foreground shrink-0">
                  <Calendar className="size-3" />
                  {item.date}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
