"use client"

import { useState } from "react"
import Link from "next/link"
import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getClinicalDashboardData } from "@/data/clinical-dashboard"
import {
  Pill,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  XCircle,
  Ban,
  AlertCircle,
} from "lucide-react"

type Wing = "all" | "al" | "mc"
type MedStatus = "administered" | "pending" | "missed" | "refused" | "delayed" | null

interface ResidentMeds {
  id: number
  residentId: string
  name: string
  room: string
  wing: "al" | "mc"
  schedule: Record<string, { status: MedStatus; count: number; note?: string }>
}

const timeSlots = ["6 AM", "8 AM", "12 PM", "2 PM", "6 PM", "9 PM"]

// ---------------------------------------------------------------------------
// Oxnard Vista residents — March 16, 2026
// "Today" context: morning and midday passes complete, afternoon in progress,
// evening/night still pending. MC evening shift short-staffed (med pass
// delayed ~25 min on Mar 15 — carry-over alert).
// ---------------------------------------------------------------------------
const residents: ResidentMeds[] = [
  // ── AL Wing ──────────────────────────────────────────────────────────────
  {
    // Margaret Thompson — Fall Risk: High — recovering from 2:30 AM fall
    // Morning meds administered early by on-call nurse after fall incident
    id: 1,
    residentId: "r-005",
    name: "Margaret Thompson",
    room: "214-B",
    wing: "al",
    schedule: {
      "6 AM": { status: "administered", count: 2, note: "Post-fall vitals stable — Amlodipine 5mg, Calcium+VitD given at 4:15 AM" },
      "8 AM": { status: "administered", count: 1, note: "Metoprolol 25mg — BP 128/78 post-fall recheck" },
      "12 PM": { status: "administered", count: 1 },
      "2 PM": { status: "pending", count: 1 },
      "6 PM": { status: "pending", count: 2 },
      "9 PM": { status: "pending", count: 1 },
    },
  },
  {
    // Robert Garcia — Furosemide dosage change pending pharmacy confirmation
    id: 2,
    residentId: "r-004",
    name: "Robert Garcia",
    room: "305-A",
    wing: "al",
    schedule: {
      "6 AM": { status: "administered", count: 1, note: "Furosemide 40mg — dosage change to 60mg pending pharmacy" },
      "8 AM": { status: null, count: 0 },
      "12 PM": { status: "administered", count: 1 },
      "2 PM": { status: "pending", count: 1, note: "Albuterol PRN — administer if SpO2 < 94%" },
      "6 PM": { status: "pending", count: 1 },
      "9 PM": { status: null, count: 0 },
    },
  },
  {
    // Eleanor Vance — New admission Mar 12 — dose adjustment under review
    id: 3,
    residentId: "r-001",
    name: "Eleanor Vance",
    room: "204-A",
    wing: "al",
    schedule: {
      "6 AM": { status: "administered", count: 1 },
      "8 AM": { status: "administered", count: 1, note: "Metformin 500mg — new admission, monitoring tolerance" },
      "12 PM": { status: "pending", count: 1 },
      "2 PM": { status: null, count: 0 },
      "6 PM": { status: "pending", count: 1, note: "Amlodipine 5mg — dose adjustment under review" },
      "9 PM": { status: "pending", count: 1 },
    },
  },
  {
    // Virginia Delgado — stable, routine meds
    id: 4,
    residentId: "r-015",
    name: "Virginia Delgado",
    room: "210-A",
    wing: "al",
    schedule: {
      "6 AM": { status: "administered", count: 1 },
      "8 AM": { status: "administered", count: 1 },
      "12 PM": { status: "administered", count: 1 },
      "2 PM": { status: null, count: 0 },
      "6 PM": { status: "pending", count: 1 },
      "9 PM": { status: "pending", count: 1 },
    },
  },
  {
    // George Yamamoto — Diabetes, morning/evening insulin + orals
    id: 5,
    residentId: "r-012",
    name: "George Yamamoto",
    room: "302-B",
    wing: "al",
    schedule: {
      "6 AM": { status: "administered", count: 1 },
      "8 AM": { status: "administered", count: 2, note: "Metformin 500mg + Glipizide — BG 142 mg/dL" },
      "12 PM": { status: "administered", count: 1 },
      "2 PM": { status: "pending", count: 1 },
      "6 PM": { status: "pending", count: 2 },
      "9 PM": { status: "pending", count: 1 },
    },
  },

  // ── MC Wing ──────────────────────────────────────────────────────────────
  {
    // Harold Mitchell — Memory Care — evening Trazodone delayed (staffing)
    id: 6,
    residentId: "r-002",
    name: "Harold Mitchell",
    room: "MC-12",
    wing: "mc",
    schedule: {
      "6 AM": { status: "administered", count: 2 },
      "8 AM": { status: "administered", count: 1, note: "Donepezil 10mg — taken with breakfast" },
      "12 PM": { status: "administered", count: 1 },
      "2 PM": { status: "administered", count: 1 },
      "6 PM": { status: "delayed", count: 2, note: "Memantine 10mg given — Trazodone 50mg delayed, MC evening short-staffed" },
      "9 PM": { status: "pending", count: 1, note: "Trazodone 50mg — rescheduled from 6 PM pass" },
    },
  },
  {
    // Dorothy Campbell — Parkinson's — strict timing on Carbidopa-Levodopa
    id: 7,
    residentId: "r-007",
    name: "Dorothy Campbell",
    room: "MC-08",
    wing: "mc",
    schedule: {
      "6 AM": { status: "administered", count: 2, note: "Carbidopa-Levodopa + Pramipexole — on schedule" },
      "8 AM": { status: null, count: 0 },
      "12 PM": { status: "administered", count: 1 },
      "2 PM": { status: "administered", count: 1 },
      "6 PM": { status: "missed", count: 1, note: "Carbidopa-Levodopa — MC evening pass delayed 25 min, outside admin window" },
      "9 PM": { status: "pending", count: 2 },
    },
  },
  {
    // Frances Kowalski — Memory Care — routine meds
    id: 8,
    residentId: "r-011",
    name: "Frances Kowalski",
    room: "MC-15",
    wing: "mc",
    schedule: {
      "6 AM": { status: "administered", count: 1 },
      "8 AM": { status: "administered", count: 1 },
      "12 PM": { status: "administered", count: 1 },
      "2 PM": { status: null, count: 0 },
      "6 PM": { status: "pending", count: 2, note: "Risperidone + Memantine — awaiting evening pass" },
      "9 PM": { status: null, count: 0 },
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
    case "delayed":
      return "bg-orange-500 shadow-[0_0_6px_rgba(249,115,22,0.4)]"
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
    case "delayed": return "Delayed"
    default: return ""
  }
}

export default function EmarPage() {
  const { currentCommunity } = useCommunity()
  const [wing, setWing] = useState<Wing>("all")
  const data = getClinicalDashboardData(currentCommunity.id)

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
  const delayed = allSlots
    .filter((s) => s.status === "delayed")
    .reduce((sum, s) => sum + s.count, 0)

  const wings: { label: string; value: Wing }[] = [
    { label: "All", value: "all" },
    { label: "AL Wing", value: "al" },
    { label: "MC Wing", value: "mc" },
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
            <span className="text-sm font-semibold text-foreground">Today &mdash; Mar 16, 2026</span>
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

      {/* Med Watch Summary */}
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-red-500" />
          <span className="text-[var(--muted-foreground)]">{data.medWatch.expiringMeds} meds expiring this week</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-amber-400" />
          <span className="text-[var(--muted-foreground)]">{data.medWatch.pendingPharmacy} pending pharmacy</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-orange-500" />
          <span className="text-[var(--muted-foreground)]">{data.medWatch.missedPasses} missed passes today</span>
        </span>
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
          <div className="size-2.5 rounded-full bg-orange-500" />
          Delayed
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
        <div className="flex items-center gap-1.5">
          <AlertCircle className="size-2.5 text-primary" />
          Has Note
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
                        <Link href={`/residents/${resident.residentId}`} className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] hover:underline truncate block">
                          {resident.name}
                        </Link>
                        <p className="text-[0.65rem] text-muted-foreground">
                          {resident.room} &middot; {resident.wing === "mc" ? "Memory Care" : "AL"}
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
                        className={`px-4 py-3 text-center${slot?.status === "missed" ? " bg-red-500/[0.04]" : slot?.status === "delayed" ? " bg-orange-500/[0.04]" : ""}`}
                      >
                        {slot && slot.status !== null ? (
                          <div
                            className="group/cell flex flex-col items-center gap-1.5 cursor-pointer rounded-lg p-2 transition-all hover:bg-muted/40 hover:scale-105"
                            title={slot.note ?? getStatusLabel(slot.status)}
                          >
                            <div className="relative">
                              <div
                                className={`size-3 rounded-full transition-transform ${getStatusDot(slot.status)}`}
                              />
                              {slot.note && (
                                <AlertCircle className="absolute -right-1.5 -top-1.5 size-2.5 text-primary" />
                              )}
                            </div>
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
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard
          title="Total Doses"
          value={totalDoses}
          subtitle="Scheduled today"
          icon={<Pill className="size-5" />}
        />
        <StatCard
          title="Administered"
          value={administered}
          subtitle={`${totalDoses > 0 ? Math.round((administered / totalDoses) * 100) : 0}% complete`}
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
          title="Delayed"
          value={delayed}
          subtitle="Behind schedule"
          icon={<AlertCircle className="size-5 text-orange-500" />}
          className="border-l-2 border-l-orange-500/40"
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
