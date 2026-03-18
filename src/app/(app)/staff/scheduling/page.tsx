"use client"

import { useMemo, useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useCommunity } from "@/providers/community-provider"
import { getDemoNursingScheduleWeek } from "@/data/staffing-schedules"
import { calculateCAWeeklyBreakdown } from "@/lib/pay-rules/ca-nursing"
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
} from "lucide-react"

const days = ["Mon 10", "Tue 11", "Wed 12", "Thu 13", "Fri 14", "Sat 15", "Sun 16"]

function addDaysISO(date: string, daysToAdd: number): string {
  const d = new Date(`${date}T00:00:00`)
  d.setDate(d.getDate() + daysToAdd)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `${yyyy}-${mm}-${dd}`
}

function formatTimeRange(start: string, end: string) {
  const to12 = (t: string) => {
    const [hh, mm] = t.split(":").map((v) => Number(v))
    const ap = hh >= 12 ? "P" : "A"
    const h12 = ((hh + 11) % 12) + 1
    return `${h12}${mm === 0 ? "" : `:${String(mm).padStart(2, "0")}`}${ap}`
  }
  return `${to12(start)}-${to12(end)}`
}

function shiftPillStyle(hours: number) {
  if (hours <= 0) {
    return { bg: "bg-muted/30 border-border/30", text: "text-muted-foreground", label: "Off" }
  }
  if (hours > 12) {
    return { bg: "bg-red-500/12 border-red-500/25", text: "text-red-600", label: "DT" }
  }
  if (hours > 8) {
    return { bg: "bg-amber-500/12 border-amber-500/25", text: "text-amber-700", label: "OT" }
  }
  return { bg: "bg-emerald-500/10 border-emerald-500/25", text: "text-emerald-700", label: "Reg" }
}

function DailyRiskBar({ maxDailyHours }: { maxDailyHours: number }) {
  const max = 14
  const pct = (h: number) => `${Math.max(0, Math.min(100, (h / max) * 100))}%`
  const reg = Math.min(8, maxDailyHours)
  const ot = Math.min(4, Math.max(0, maxDailyHours - 8))
  const dt = Math.max(0, maxDailyHours - 12)

  return (
    <div className="relative h-2 w-[140px] overflow-hidden rounded-full bg-muted/50">
      <div className="absolute inset-y-0 left-0 bg-emerald-500/70" style={{ width: pct(reg) }} />
      <div className="absolute inset-y-0 left-0 bg-amber-400/80" style={{ width: pct(reg + ot) }} />
      <div className="absolute inset-y-0 left-0 bg-red-500/70" style={{ width: pct(reg + ot + dt) }} />
      <div className="absolute inset-y-0 left-[57.1428%] w-px bg-foreground/20" aria-hidden="true" />
      <div className="absolute inset-y-0 left-[85.7142%] w-px bg-foreground/20" aria-hidden="true" />
    </div>
  )
}

export default function SchedulingPage() {
  const { currentCommunity } = useCommunity()
  const [weekOffset] = useState(0)
  const weekLabel = weekOffset === 0 ? "This Week" : weekOffset === 1 ? "Next Week" : `Week +${weekOffset}`
  const weekStartDate = "2025-03-10"

  const staffRows = useMemo(() => {
    const schedule = getDemoNursingScheduleWeek({
      communityId: currentCommunity.id,
      weekStartDate,
    })

    return schedule.map((s) => {
      const breakdown = calculateCAWeeklyBreakdown(s)
      const byDate = new Map(breakdown.dayBreakdown.map((d) => [d.date, d]))
      const maxDailyHours = breakdown.dayBreakdown.reduce((m, d) => Math.max(m, d.totalHours), 0)
      return { schedule: s, breakdown, byDate, maxDailyHours }
    })
  }, [currentCommunity.id, weekStartDate])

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
        <div className="flex items-center gap-1.5">
          <div className="size-3 rounded border bg-emerald-500/10 border-emerald-500/25" />
          <span className="text-xs text-muted-foreground">Regular (≤ 8h)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-3 rounded border bg-amber-500/12 border-amber-500/25" />
          <span className="text-xs text-muted-foreground">OT (8–12h)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-3 rounded border bg-red-500/12 border-red-500/25" />
          <span className="text-xs text-muted-foreground">DT (&gt; 12h)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-3 rounded border bg-muted/30 border-border/30" />
          <span className="text-xs text-muted-foreground">Off</span>
        </div>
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
              <th className="pb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground" style={{ minWidth: 180 }}>
                OT/DT Risk
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {staffRows.map((row) => {
              const breakdown = row.breakdown
              const hours = breakdown.regularHours + breakdown.otHours + breakdown.dtHours
              return (
                <tr key={row.schedule.staffId} className="transition-colors hover:bg-muted/20">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {row.schedule.staffName.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{row.schedule.staffName}</p>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-[0.65rem] text-muted-foreground">{row.schedule.role}</p>
                          {breakdown.seventhDayTriggered && (
                            <Badge variant="secondary" className="h-4 rounded-full px-1.5 text-[0.6rem] bg-purple-500/10 text-purple-600">
                              7th day
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  {Array.from({ length: 7 }).map((_, i) => {
                    const date = addDaysISO(weekStartDate, i)
                    const day = row.byDate.get(date)
                    const total = day?.totalHours ?? 0
                    const style = shiftPillStyle(total)

                    const start = "06:00"
                    const end = day
                      ? (() => {
                        const mins = Math.round(day.totalHours * 60)
                        const endTotal = 6 * 60 + mins
                        const hh = String(Math.floor(endTotal / 60)).padStart(2, "0")
                        const mm = String(endTotal % 60).padStart(2, "0")
                        return `${hh}:${mm}`
                      })()
                      : "06:00"

                    return (
                      <td key={i} className="py-3 px-1">
                        <div
                          className={`rounded-md border px-2 py-1.5 text-center text-xs font-medium ${style.bg} ${style.text}`}
                        >
                          {total <= 0 ? "Off" : formatTimeRange(start, end)}
                        </div>
                      </td>
                    )
                  })}
                  <td className="py-3 text-center">
                    <span className={`text-sm font-mono font-medium ${
                      breakdown.dtHours > 0 ? "text-red-600" : breakdown.otHours > 0 ? "text-amber-600" : "text-foreground"
                    }`}>
                      {hours}h
                    </span>
                    <div className="mt-1 flex items-center justify-center gap-1 text-[0.6rem] text-muted-foreground">
                      <span className="tabular-nums">R {breakdown.regularHours}</span>
                      <span className="tabular-nums">· OT {breakdown.otHours}</span>
                      <span className="tabular-nums">· DT {breakdown.dtHours}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <div className="flex flex-col items-center gap-1.5">
                      <DailyRiskBar maxDailyHours={row.maxDailyHours} />
                      <div className="flex w-[140px] items-center justify-between text-[0.6rem] text-muted-foreground">
                        <span>0h</span>
                        <span className="tabular-nums">8</span>
                        <span className="tabular-nums">12</span>
                        <span>14h</span>
                      </div>
                      <div className="text-[0.65rem] text-muted-foreground">
                        Max day: <span className="font-mono font-medium text-foreground tabular-nums">{row.maxDailyHours}h</span>
                      </div>
                    </div>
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
          <p className="mt-2 text-2xl font-bold text-foreground font-mono">
            {staffRows.reduce((sum, r) => sum + r.breakdown.regularHours + r.breakdown.otHours + r.breakdown.dtHours, 0)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">This week</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Open Shifts</p>
          <p className="mt-2 text-2xl font-bold text-amber-500 font-mono">3</p>
          <p className="mt-1 text-xs text-muted-foreground">Need coverage</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Overtime Risk</p>
          <p className="mt-2 text-2xl font-bold text-foreground font-mono">
            {staffRows.filter((r) => r.breakdown.otHours > 0 || r.breakdown.dtHours > 0 || r.breakdown.seventhDayTriggered).length}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Staff with OT/DT premium</p>
        </GlassCard>
      </div>
    </div>
  )
}
