"use client"

import { useState } from "react"
import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Pill,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  XCircle,
  Ban,
} from "lucide-react"

type Wing = "all" | "wing-a" | "wing-b" | "mc"
type MedStatus = "administered" | "pending" | "missed" | "refused" | null

interface ResidentMeds {
  id: number
  name: string
  room: string
  wing: Wing
  schedule: Record<string, { status: MedStatus; count: number }>
}

const timeSlots = ["6 AM", "8 AM", "12 PM", "2 PM", "6 PM", "9 PM"]

const residents: ResidentMeds[] = [
  {
    id: 1, name: "Margaret Johnson", room: "A-101", wing: "wing-a",
    schedule: {
      "6 AM": { status: "administered", count: 3 },
      "8 AM": { status: "administered", count: 2 },
      "12 PM": { status: "administered", count: 1 },
      "2 PM": { status: "pending", count: 2 },
      "6 PM": { status: "pending", count: 3 },
      "9 PM": { status: "pending", count: 1 },
    },
  },
  {
    id: 2, name: "Robert Williams", room: "A-105", wing: "wing-a",
    schedule: {
      "6 AM": { status: "administered", count: 4 },
      "8 AM": { status: "administered", count: 1 },
      "12 PM": { status: "missed", count: 2 },
      "2 PM": { status: null, count: 0 },
      "6 PM": { status: "pending", count: 3 },
      "9 PM": { status: "pending", count: 2 },
    },
  },
  {
    id: 3, name: "Eleanor Davis", room: "A-112", wing: "wing-a",
    schedule: {
      "6 AM": { status: "administered", count: 2 },
      "8 AM": { status: "administered", count: 3 },
      "12 PM": { status: "administered", count: 1 },
      "2 PM": { status: "administered", count: 1 },
      "6 PM": { status: "pending", count: 2 },
      "9 PM": { status: "pending", count: 1 },
    },
  },
  {
    id: 4, name: "Harold Martinez", room: "B-201", wing: "wing-b",
    schedule: {
      "6 AM": { status: "administered", count: 3 },
      "8 AM": { status: "refused", count: 1 },
      "12 PM": { status: "administered", count: 2 },
      "2 PM": { status: "pending", count: 1 },
      "6 PM": { status: "pending", count: 2 },
      "9 PM": { status: null, count: 0 },
    },
  },
  {
    id: 5, name: "Dorothy Chen", room: "B-208", wing: "wing-b",
    schedule: {
      "6 AM": { status: "administered", count: 2 },
      "8 AM": { status: "administered", count: 2 },
      "12 PM": { status: "administered", count: 3 },
      "2 PM": { status: "pending", count: 1 },
      "6 PM": { status: "pending", count: 2 },
      "9 PM": { status: "pending", count: 1 },
    },
  },
  {
    id: 6, name: "James Thompson", room: "B-215", wing: "wing-b",
    schedule: {
      "6 AM": { status: "administered", count: 1 },
      "8 AM": { status: "administered", count: 3 },
      "12 PM": { status: "missed", count: 1 },
      "2 PM": { status: "administered", count: 2 },
      "6 PM": { status: "pending", count: 1 },
      "9 PM": { status: "pending", count: 2 },
    },
  },
  {
    id: 7, name: "Patricia Brown", room: "MC-301", wing: "mc",
    schedule: {
      "6 AM": { status: "administered", count: 4 },
      "8 AM": { status: "administered", count: 2 },
      "12 PM": { status: "administered", count: 2 },
      "2 PM": { status: "administered", count: 1 },
      "6 PM": { status: "pending", count: 3 },
      "9 PM": { status: "pending", count: 2 },
    },
  },
  {
    id: 8, name: "George Wilson", room: "MC-308", wing: "mc",
    schedule: {
      "6 AM": { status: "administered", count: 2 },
      "8 AM": { status: "refused", count: 2 },
      "12 PM": { status: "administered", count: 1 },
      "2 PM": { status: null, count: 0 },
      "6 PM": { status: "pending", count: 2 },
      "9 PM": { status: "pending", count: 3 },
    },
  },
]

function getStatusDot(status: MedStatus) {
  switch (status) {
    case "administered":
      return "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.4)]"
    case "pending":
      return "bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.4)]"
    case "missed":
      return "bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.4)]"
    case "refused":
      return "bg-neutral-400 shadow-[0_0_6px_rgba(163,163,163,0.4)]"
    default:
      return ""
  }
}

function getStatusLabel(status: MedStatus) {
  switch (status) {
    case "administered": return "Administered"
    case "pending": return "Pending"
    case "missed": return "Missed"
    case "refused": return "Refused"
    default: return ""
  }
}

export default function EmarPage() {
  const { currentCommunity } = useCommunity()
  const [wing, setWing] = useState<Wing>("all")

  const filteredResidents = residents.filter(
    (r) => wing === "all" || r.wing === wing
  )

  // Calculate summary stats
  const allSlots = residents.flatMap((r) =>
    Object.values(r.schedule).filter((s) => s.status !== null)
  )
  const totalDoses = allSlots.reduce((sum, s) => sum + s.count, 0)
  const administered = allSlots
    .filter((s) => s.status === "administered")
    .reduce((sum, s) => sum + s.count, 0)
  const pending = allSlots
    .filter((s) => s.status === "pending")
    .reduce((sum, s) => sum + s.count, 0)
  const missed = allSlots
    .filter((s) => s.status === "missed")
    .reduce((sum, s) => sum + s.count, 0)
  const refused = allSlots
    .filter((s) => s.status === "refused")
    .reduce((sum, s) => sum + s.count, 0)

  const wings: { label: string; value: Wing }[] = [
    { label: "All", value: "all" },
    { label: "Wing A", value: "wing-a" },
    { label: "Wing B", value: "wing-b" },
    { label: "MC", value: "mc" },
  ]

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="eMAR"
        description="Electronic Medication Administration Record"
      >
        <Badge variant="secondary" className="gap-1">
          <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </Badge>
      </PageHeader>

      {/* Date Selector + Wing Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Date Navigator */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm">
            <ChevronLeft className="size-4" />
          </Button>
          <div className="glass-card flex items-center gap-2 px-4 py-1.5">
            <Calendar className="size-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">Today &mdash; Jan 2, 2025</span>
          </div>
          <Button variant="outline" size="icon-sm">
            <ChevronRight className="size-4" />
          </Button>
        </div>

        {/* Wing Filters */}
        <div className="flex items-center gap-2">
          {wings.map((w) => (
            <Button
              key={w.value}
              variant={wing === w.value ? "default" : "outline"}
              size="sm"
              onClick={() => setWing(w.value)}
            >
              {w.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <div className="size-2.5 rounded-full bg-emerald-500" />
          Administered
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-2.5 rounded-full bg-amber-400" />
          Pending
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-2.5 rounded-full bg-red-500" />
          Missed
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-2.5 rounded-full bg-neutral-400" />
          Refused
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-2.5 rounded-full border border-border/60 bg-muted" />
          No Medication
        </div>
      </div>

      {/* eMAR Grid */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="sticky left-0 z-10 bg-muted/30 backdrop-blur-sm px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground min-w-[200px]">
                  Resident
                </th>
                {timeSlots.map((time) => (
                  <th
                    key={time}
                    className="px-4 py-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground min-w-[100px]"
                  >
                    {time}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/20">
              {filteredResidents.map((resident) => (
                <tr
                  key={resident.id}
                  className="transition-colors hover:bg-muted/20"
                >
                  {/* Resident Name Cell */}
                  <td className="sticky left-0 z-10 bg-background/80 backdrop-blur-sm px-4 py-3 border-r border-border/30">
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-[0.6rem] font-bold text-primary shrink-0">
                        {resident.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {resident.name}
                        </p>
                        <p className="text-[0.65rem] text-muted-foreground">
                          {resident.room}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Time Slot Cells */}
                  {timeSlots.map((time) => {
                    const slot = resident.schedule[time]
                    return (
                      <td
                        key={time}
                        className="px-4 py-3 text-center"
                      >
                        {slot && slot.status !== null ? (
                          <div className="group/cell flex flex-col items-center gap-1.5 cursor-pointer rounded-lg p-2 transition-all hover:bg-muted/40 hover:scale-105">
                            <div
                              className={`size-3 rounded-full transition-transform ${getStatusDot(slot.status)}`}
                              title={getStatusLabel(slot.status)}
                            />
                            <span className="text-[0.6rem] font-medium text-muted-foreground group-hover/cell:text-foreground transition-colors">
                              {slot.count} med{slot.count !== 1 ? "s" : ""}
                            </span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1.5 p-2">
                            <div className="size-3 rounded-full border border-border/40 bg-muted/30" />
                            <span className="text-[0.6rem] text-muted-foreground/50">&mdash;</span>
                          </div>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Summary Stats Row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard
          title="Total Doses"
          value={totalDoses}
          subtitle="Scheduled today"
          icon={<Pill className="size-5" />}
        />
        <StatCard
          title="Administered"
          value={administered}
          subtitle={`${Math.round((administered / totalDoses) * 100)}% complete`}
          icon={<CheckCircle2 className="size-5 text-emerald-500" />}
          className="border-l-2 border-l-emerald-500/40"
        />
        <StatCard
          title="Pending"
          value={pending}
          subtitle="Upcoming doses"
          icon={<Clock className="size-5 text-amber-500" />}
          className="border-l-2 border-l-amber-400/40"
        />
        <StatCard
          title="Missed"
          value={missed}
          subtitle="Requires attention"
          icon={<XCircle className="size-5 text-red-500" />}
          className="border-l-2 border-l-red-500/40"
        />
        <StatCard
          title="Refused"
          value={refused}
          subtitle="Documented refusals"
          icon={<Ban className="size-5 text-neutral-500" />}
          className="border-l-2 border-l-neutral-400/40"
        />
      </div>
    </div>
  )
}
