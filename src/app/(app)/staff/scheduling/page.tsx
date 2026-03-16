"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
} from "lucide-react"

type ShiftType = "morning" | "afternoon" | "night" | "off"

const shiftColors: Record<ShiftType, { bg: string; text: string; label: string }> = {
  morning: { bg: "bg-[#76FB91]/15 border-[#76FB91]/30", text: "text-[#76FB91]", label: "6A-2P" },
  afternoon: { bg: "bg-emerald-500/15 border-emerald-500/30", text: "text-emerald-600", label: "2P-10P" },
  night: { bg: "bg-purple-500/15 border-purple-500/30", text: "text-purple-600", label: "10P-6A" },
  off: { bg: "bg-muted/30 border-border/30", text: "text-muted-foreground", label: "Off" },
}

const days = ["Mon 10", "Tue 11", "Wed 12", "Thu 13", "Fri 14", "Sat 15", "Sun 16"]

const staffSchedule: { name: string; role: string; shifts: ShiftType[] }[] = [
  { name: "Jennifer Adams", role: "DON", shifts: ["morning", "morning", "morning", "morning", "morning", "off", "off"] },
  { name: "Michael Torres", role: "LPN", shifts: ["morning", "morning", "off", "morning", "morning", "morning", "off"] },
  { name: "Sarah Johnson", role: "CNA", shifts: ["morning", "morning", "morning", "off", "off", "afternoon", "afternoon"] },
  { name: "Emily Chen", role: "CNA", shifts: ["afternoon", "afternoon", "afternoon", "afternoon", "off", "off", "morning"] },
  { name: "Mark Davis", role: "Maint.", shifts: ["morning", "morning", "morning", "morning", "morning", "off", "off"] },
  { name: "Robert Brown", role: "Chef", shifts: ["morning", "morning", "off", "morning", "morning", "morning", "off"] },
]

export default function SchedulingPage() {
  const [weekOffset] = useState(0)
  const weekLabel = weekOffset === 0 ? "This Week" : weekOffset === 1 ? "Next Week" : `Week +${weekOffset}`

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Staff Scheduling"
        description="Manage shifts and assignments"
      >
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm">
            <ChevronLeft className="size-4" />
          </Button>
          <Badge variant="secondary" className="gap-1 px-3">
            <Calendar className="size-3" />
            {weekLabel}: Mar 10 - 16, 2025
          </Badge>
          <Button variant="outline" size="icon-sm">
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </PageHeader>

      {/* Legend */}
      <div className="flex flex-wrap gap-3">
        {(Object.entries(shiftColors) as [ShiftType, typeof shiftColors[ShiftType]][]).map(([key, val]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div className={`size-3 rounded border ${val.bg}`} />
            <span className="text-xs text-muted-foreground capitalize">{key} ({val.label})</span>
          </div>
        ))}
      </div>

      {/* Schedule Grid */}
      <GlassCard className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="pb-3 pr-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground" style={{ minWidth: 160 }}>
                Staff Member
              </th>
              {days.map((day) => (
                <th
                  key={day}
                  className={`pb-3 text-center text-xs font-medium uppercase tracking-wider ${
                    day.includes("13") ? "text-primary" : "text-muted-foreground"
                  }`}
                  style={{ minWidth: 100 }}
                >
                  {day}
                </th>
              ))}
              <th className="pb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground" style={{ minWidth: 60 }}>
                Hours
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {staffSchedule.map((staff) => {
              const workedShifts = staff.shifts.filter(s => s !== "off").length
              const hours = workedShifts * 8
              return (
                <tr key={staff.name} className="transition-colors hover:bg-muted/20">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {staff.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{staff.name}</p>
                        <p className="text-[0.65rem] text-muted-foreground">{staff.role}</p>
                      </div>
                    </div>
                  </td>
                  {staff.shifts.map((shift, i) => {
                    const style = shiftColors[shift]
                    return (
                      <td key={i} className="py-3 px-1">
                        <div
                          className={`rounded-md border px-2 py-1.5 text-center text-xs font-medium ${style.bg} ${style.text}`}
                        >
                          {style.label}
                        </div>
                      </td>
                    )
                  })}
                  <td className="py-3 text-center">
                    <span className={`text-sm font-mono font-medium ${
                      hours > 40 ? "text-amber-500" : "text-foreground"
                    }`}>
                      {hours}h
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </GlassCard>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Total Scheduled Hours</p>
          <p className="mt-2 text-2xl font-bold text-foreground font-mono">232</p>
          <p className="mt-1 text-xs text-muted-foreground">This week</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Open Shifts</p>
          <p className="mt-2 text-2xl font-bold text-amber-500 font-mono">3</p>
          <p className="mt-1 text-xs text-muted-foreground">Need coverage</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Overtime Risk</p>
          <p className="mt-2 text-2xl font-bold text-foreground font-mono">1</p>
          <p className="mt-1 text-xs text-muted-foreground">Staff approaching 40h</p>
        </GlassCard>
      </div>
    </div>
  )
}
