"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useCommunity } from "@/providers/community-provider"
import { getArchivesData } from "@/data/archives"
import { getResidents } from "@/data/residents"
import { getAllResidentClinicalSignals, type ResidentClinicalSignals } from "@/data/resident-clinical-signals"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table"
import {
  Archive,
  Users,
  Search,
  ArrowRight,
  UserPlus,
  Filter,
  ShieldAlert,
  ClipboardCheck,
  AlertTriangle,
  ArrowUpDown,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type ResidentFilter = "All" | "IL" | "AL" | "MC" | "High Risk" | "Open Work"
type SortOption = "name" | "acuity" | "fall-risk" | "open-work"

/* ------------------------------------------------------------------ */
/*  Lookup maps                                                        */
/* ------------------------------------------------------------------ */

const careLevelShortMap: Record<string, "IL" | "AL" | "MC"> = {
  "Independent Living": "IL",
  "Assisted Living": "AL",
  "Memory Care": "MC",
}

const acuityOrder: Record<string, number> = { High: 0, Medium: 1, Low: 2 }
const fallRiskOrder: Record<string, number> = { High: 0, Moderate: 1, Low: 2 }

const acuityColors: Record<string, string> = {
  Low: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  Medium: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  High: "bg-red-500/15 text-red-700 dark:text-red-400",
}

const fallRiskDotColor: Record<string, string> = {
  Low: "bg-emerald-500",
  Moderate: "bg-amber-500",
  High: "bg-red-500",
}

const flagColors: Record<string, string> = {
  critical: "bg-red-500/15 text-red-700 dark:text-red-400",
  warning: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  info: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
}

/* ------------------------------------------------------------------ */
/*  Badge helpers                                                      */
/* ------------------------------------------------------------------ */

function getCareLevelBadgeClasses(careLevel: string): string {
  switch (careLevel) {
    case "Independent Living":
      return "bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20"
    case "Assisted Living":
      return "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/20"
    case "Memory Care":
      return "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20"
    default:
      return "bg-muted text-muted-foreground"
  }
}

function getStatusBadgeClasses(status: string): string {
  switch (status) {
    case "Active":
      return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20"
    case "Hospital":
      return "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20"
    case "On Leave":
    case "LOA":
      return "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20"
    case "Discharged":
      return "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20"
    default:
      return "bg-muted text-muted-foreground"
  }
}

function getStatusDot(status: string): string {
  switch (status) {
    case "Active":
      return "bg-emerald-500"
    case "Hospital":
      return "bg-red-500 animate-pulse"
    case "On Leave":
    case "LOA":
      return "bg-amber-500"
    case "Discharged":
      return "bg-gray-400"
    default:
      return "bg-gray-400"
  }
}

/* ------------------------------------------------------------------ */
/*  Page Component                                                     */
/* ------------------------------------------------------------------ */

export default function ResidentsPage() {
  const { currentCommunity } = useCommunity()
  const residents = getResidents(currentCommunity.id)
  const archives = getArchivesData(currentCommunity.id)

  const allSignals = useMemo(
    () => getAllResidentClinicalSignals(currentCommunity.id),
    [currentCommunity.id]
  )

  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState<ResidentFilter>("All")
  const [sortOption, setSortOption] = useState<SortOption>("name")

  /* ---------- Derived counts for stat cards ----------------------- */

  const stats = useMemo(() => {
    const total = residents.length
    const active = residents.filter((r) => r.status === "Active").length

    let highRiskCount = 0
    let criticalCount = 0
    let totalOverdue = 0
    let totalDueToday = 0
    let totalOpenWork = 0
    let residentsWithOpenWork = 0

    allSignals.forEach((signals) => {
      if (signals.isHighRisk) {
        highRiskCount++
        if (signals.highRiskSeverity === "critical") criticalCount++
      }
      totalOverdue += signals.overdueAssessments
      totalDueToday += signals.assessmentsDueToday
      totalOpenWork += signals.openClinicalWorkCount
      if (signals.openClinicalWorkCount > 0) residentsWithOpenWork++
    })

    return {
      total,
      active,
      highRiskCount,
      criticalCount,
      assessmentsDue: totalOverdue + totalDueToday,
      assessmentsOverdue: totalOverdue,
      totalOpenWork,
      residentsWithOpenWork,
    }
  }, [residents, allSignals])

  /* ---------- Care level counts for filter badges ----------------- */

  const careCounts = useMemo(() => {
    const il = residents.filter((r) => r.careLevel === "Independent Living").length
    const al = residents.filter((r) => r.careLevel === "Assisted Living").length
    const mc = residents.filter((r) => r.careLevel === "Memory Care").length
    return { il, al, mc }
  }, [residents])

  /* ---------- Filter + Sort --------------------------------------- */

  const filteredAndSorted = useMemo(() => {
    // 1. Filter
    const filtered = residents.filter((resident) => {
      const fullName = `${resident.firstName} ${resident.lastName}`.toLowerCase()
      const matchesSearch =
        searchQuery === "" || fullName.includes(searchQuery.toLowerCase())

      if (!matchesSearch) return false

      const residentShort = careLevelShortMap[resident.careLevel] ?? "IL"
      const signals = allSignals.get(resident.id)

      switch (activeFilter) {
        case "All":
          return true
        case "IL":
        case "AL":
        case "MC":
          return residentShort === activeFilter
        case "High Risk":
          return signals?.isHighRisk === true
        case "Open Work":
          return (signals?.openClinicalWorkCount ?? 0) > 0
        default:
          return true
      }
    })

    // 2. Sort
    const sorted = [...filtered].sort((a, b) => {
      const sigA = allSignals.get(a.id)
      const sigB = allSignals.get(b.id)

      switch (sortOption) {
        case "name":
          return a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName)
        case "acuity":
          return (acuityOrder[a.acuityLevel] ?? 2) - (acuityOrder[b.acuityLevel] ?? 2)
        case "fall-risk":
          return (fallRiskOrder[a.fallRisk] ?? 2) - (fallRiskOrder[b.fallRisk] ?? 2)
        case "open-work":
          return (sigB?.openClinicalWorkCount ?? 0) - (sigA?.openClinicalWorkCount ?? 0)
        default:
          return 0
      }
    })

    return sorted
  }, [residents, searchQuery, activeFilter, sortOption, allSignals])

  /* ---------- Filter & sort options ------------------------------- */

  const filterOptions: ResidentFilter[] = [
    "All",
    "IL",
    "AL",
    "MC",
    "High Risk",
    "Open Work",
  ]

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: "name", label: "Name" },
    { value: "acuity", label: "Acuity" },
    { value: "fall-risk", label: "Fall Risk" },
    { value: "open-work", label: "Open Work" },
  ]

  function getFilterCount(filter: ResidentFilter): number | undefined {
    switch (filter) {
      case "IL":
        return careCounts.il
      case "AL":
        return careCounts.al
      case "MC":
        return careCounts.mc
      case "High Risk":
        return stats.highRiskCount
      case "Open Work":
        return stats.residentsWithOpenWork
      default:
        return undefined
    }
  }

  /* ---------------------------------------------------------------- */
  /*  Render                                                           */
  /* ---------------------------------------------------------------- */

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Residents"
        description={currentCommunity.name}
      >
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1 text-xs">
            <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {stats.active} Active of {stats.total} on roster
          </Badge>
          <Link href="/residents/archives">
            <Button variant="outline" size="sm">
              <Archive className="size-3.5 mr-1.5" />
              {archives.summary.archivedCount} Archived
            </Button>
          </Link>
          <Button variant="default" size="sm">
            <UserPlus className="size-3.5 mr-1.5" />
            Add Resident
          </Button>
        </div>
      </PageHeader>

      {/* Clinical Summary Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Resident Roster"
          value={stats.total}
          subtitle={`${stats.active} active residents`}
          icon={<Users className="size-5" />}
        />
        <StatCard
          title="High Risk"
          value={stats.highRiskCount}
          subtitle={`${stats.criticalCount} critical`}
          icon={<ShieldAlert className="size-5" />}
        />
        <StatCard
          title="Assessments Due"
          value={stats.assessmentsDue}
          subtitle={`${stats.assessmentsOverdue} overdue`}
          icon={<ClipboardCheck className="size-5" />}
        />
        <StatCard
          title="Open Clinical Work"
          value={stats.totalOpenWork}
          subtitle={`across ${stats.residentsWithOpenWork} residents`}
          icon={<AlertTriangle className="size-5" />}
        />
      </div>

      {/* Search, Filter, and Sort Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search residents by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {/* Filter pills */}
          <div className="flex items-center gap-1.5">
            <Filter className="size-3.5 text-muted-foreground mr-1" />
            {filterOptions.map((filter) => {
              const count = getFilterCount(filter)
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    activeFilter === filter
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {filter}
                  {count !== undefined && (
                    <span className="ml-1 opacity-70">{count}</span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Sort pills */}
          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="size-3.5 text-muted-foreground mr-1" />
            {sortOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSortOption(opt.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  sortOption === opt.value
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Residents Table */}
      <GlassCard className="p-0 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="pl-6">Resident</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Care Level</TableHead>
              <TableHead>Acuity / Risk</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Clinical Signals</TableHead>
              <TableHead className="pr-6 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSorted.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  <div className="flex flex-col items-center gap-2">
                    <Users className="size-8 text-muted-foreground/50" />
                    <p className="text-sm">No residents found matching your criteria.</p>
                    <button
                      onClick={() => {
                        setSearchQuery("")
                        setActiveFilter("All")
                        setSortOption("name")
                      }}
                      className="text-xs text-primary hover:underline"
                    >
                      Clear filters
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredAndSorted.map((resident) => {
                const initials = `${resident.firstName.charAt(0)}${resident.lastName.charAt(0)}`
                const shortCare = careLevelShortMap[resident.careLevel] ?? "IL"
                const statusLabel =
                  resident.status === "LOA" ? "On Leave" : resident.status
                const signals = allSignals.get(resident.id)

                return (
                  <TableRow
                    key={resident.id}
                    className="group cursor-pointer border-border/30 transition-colors hover:bg-primary/[0.03]"
                  >
                    {/* Resident Name with Avatar */}
                    <TableCell className="pl-6">
                      <Link
                        href={`/residents/${resident.id}/overview`}
                        className="flex items-center gap-3"
                      >
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary ring-1 ring-primary/10">
                          {initials}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {resident.firstName} {resident.lastName}
                          </p>
                          {resident.preferredName && (
                            <p className="text-[0.65rem] text-muted-foreground">
                              &quot;{resident.preferredName}&quot;
                            </p>
                          )}
                        </div>
                      </Link>
                    </TableCell>

                    {/* Room */}
                    <TableCell>
                      <span className="text-sm text-foreground font-mono">
                        {resident.unitNumber}
                      </span>
                    </TableCell>

                    {/* Care Level Badge */}
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[0.7rem] font-medium ${getCareLevelBadgeClasses(
                          resident.careLevel
                        )}`}
                      >
                        {shortCare}
                      </span>
                    </TableCell>

                    {/* Acuity / Risk */}
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge
                          className={`text-[0.6rem] h-4 border-0 ${
                            acuityColors[resident.acuityLevel]
                          }`}
                        >
                          {resident.acuityLevel}
                        </Badge>
                        <span
                          className={`size-1.5 rounded-full ${
                            fallRiskDotColor[resident.fallRisk]
                          }`}
                          title={`Fall Risk: ${resident.fallRisk}`}
                        />
                      </div>
                    </TableCell>

                    {/* Status Badge */}
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[0.7rem] font-medium ${getStatusBadgeClasses(
                          resident.status
                        )}`}
                      >
                        <span
                          className={`size-1.5 rounded-full ${getStatusDot(
                            resident.status
                          )}`}
                        />
                        {statusLabel}
                      </span>
                    </TableCell>

                    {/* Clinical Signals */}
                    <TableCell>
                      <ClinicalSignalsCell signals={signals} />
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="pr-6 text-right">
                      <Link href={`/residents/${resident.id}/overview`}>
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <ArrowRight className="size-3.5" />
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>

        {/* Table Footer */}
        {filteredAndSorted.length > 0 && (
          <div className="flex items-center justify-between border-t border-border/50 px-6 py-3">
            <p className="text-xs text-muted-foreground">
              Showing {filteredAndSorted.length} of {residents.length} on roster
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                {residents.filter((r) => r.status === "Active").length} Active
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-red-500" />
                {residents.filter((r) => r.status === "Hospital").length} Hospital
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-amber-500" />
                {residents.filter((r) => r.status === "LOA").length} On Leave
              </span>
            </div>
          </div>
        )}
      </GlassCard>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Clinical Signals Cell                                              */
/* ------------------------------------------------------------------ */

function ClinicalSignalsCell({
  signals,
}: {
  signals: ResidentClinicalSignals | undefined
}) {
  if (!signals) {
    return <span className="text-xs text-muted-foreground/60">&mdash;</span>
  }

  const flags = signals.priorityFlags
  const openWork = signals.openClinicalWorkCount

  // No flags and no open work: stable
  if (flags.length === 0 && openWork === 0) {
    return <span className="text-xs text-muted-foreground/60">Stable</span>
  }

  // Has priority flags
  if (flags.length > 0) {
    const firstFlag = flags[0]
    const remainingCount = flags.length - 1

    return (
      <div className="flex items-center gap-1.5">
        <span
          className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[0.6rem] font-medium ${
            flagColors[firstFlag.severity] ?? ""
          }`}
        >
          {firstFlag.label}
        </span>
        {remainingCount > 0 && (
          <span className="inline-flex items-center justify-center rounded-full bg-muted px-1.5 py-0.5 text-[0.6rem] font-medium text-muted-foreground">
            +{remainingCount}
          </span>
        )}
      </div>
    )
  }

  // No flags but has open work
  return (
    <span className="text-[0.65rem] text-muted-foreground">
      {openWork} open item{openWork !== 1 ? "s" : ""}
    </span>
  )
}
