"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useCommunity } from "@/providers/community-provider"
import { getResidents } from "@/data/residents"
import { formatCurrency } from "@/lib/formatters"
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
  Users,
  Search,
  Home,
  Brain,
  HeartPulse,
  Stethoscope,
  ArrowRight,
  UserPlus,
  Filter,
} from "lucide-react"

type CareFilter = "All" | "IL" | "AL" | "MC" | "SNF"

const careLevelShortMap: Record<string, CareFilter> = {
  "Independent Living": "IL",
  "Assisted Living": "AL",
  "Memory Care": "MC",
  "Skilled Nursing": "SNF",
}

const careLevelLabelMap: Record<CareFilter, string> = {
  All: "All Levels",
  IL: "Independent Living",
  AL: "Assisted Living",
  MC: "Memory Care",
  SNF: "Skilled Nursing",
}

function getCareLevelBadgeClasses(careLevel: string): string {
  switch (careLevel) {
    case "Independent Living":
      return "bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20"
    case "Assisted Living":
      return "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/20"
    case "Memory Care":
      return "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20"
    case "Skilled Nursing":
      return "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/20"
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

export default function ResidentsPage() {
  const { currentCommunity } = useCommunity()
  const residents = getResidents(currentCommunity.id)

  const [searchQuery, setSearchQuery] = useState("")
  const [careFilter, setCareFilter] = useState<CareFilter>("All")

  const filteredResidents = useMemo(() => {
    return residents.filter((resident) => {
      const fullName = `${resident.firstName} ${resident.lastName}`.toLowerCase()
      const matchesSearch = searchQuery === "" || fullName.includes(searchQuery.toLowerCase())

      const residentShort = careLevelShortMap[resident.careLevel] ?? "IL"
      const matchesCare = careFilter === "All" || residentShort === careFilter

      return matchesSearch && matchesCare
    })
  }, [residents, searchQuery, careFilter])

  const counts = useMemo(() => {
    const total = residents.length
    const il = residents.filter((r) => r.careLevel === "Independent Living").length
    const al = residents.filter((r) => r.careLevel === "Assisted Living").length
    const mc = residents.filter((r) => r.careLevel === "Memory Care").length
    const snf = residents.filter((r) => r.careLevel === "Skilled Nursing").length
    const active = residents.filter((r) => r.status === "Active").length
    const hospital = residents.filter((r) => r.status === "Hospital").length
    return { total, il, al, mc, snf, active, hospital }
  }, [residents])

  const filterOptions: CareFilter[] = ["All", "IL", "AL", "MC", "SNF"]

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Residents"
        description={`${counts.total} residents at ${currentCommunity.name}`}
      >
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {counts.active} Active
          </Badge>
          <Button variant="default" size="sm">
            <UserPlus className="size-3.5 mr-1.5" />
            Add Resident
          </Button>
        </div>
      </PageHeader>

      {/* Stat Cards Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Total Residents"
          value={counts.total}
          subtitle={`${counts.active} active`}
          icon={<Users className="size-5" />}
        />
        <StatCard
          title="Independent Living"
          value={counts.il}
          subtitle="IL residents"
          icon={<Home className="size-5" />}
        />
        <StatCard
          title="Assisted Living"
          value={counts.al}
          subtitle="AL residents"
          icon={<HeartPulse className="size-5" />}
        />
        <StatCard
          title="Memory Care"
          value={counts.mc}
          subtitle="MC residents"
          icon={<Brain className="size-5" />}
        />
        <StatCard
          title="Skilled Nursing"
          value={counts.snf}
          subtitle="SNF residents"
          icon={<Stethoscope className="size-5" />}
        />
      </div>

      {/* Search and Filter Bar */}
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
        <div className="flex items-center gap-1.5">
          <Filter className="size-3.5 text-muted-foreground mr-1" />
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setCareFilter(filter)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                careFilter === filter
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {filter}
              {filter !== "All" && (
                <span className="ml-1 opacity-70">
                  {filter === "IL" ? counts.il : filter === "AL" ? counts.al : filter === "MC" ? counts.mc : counts.snf}
                </span>
              )}
            </button>
          ))}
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
              <TableHead>Status</TableHead>
              <TableHead>Primary Diagnosis</TableHead>
              <TableHead>Physician</TableHead>
              <TableHead className="text-right">Monthly Rate</TableHead>
              <TableHead className="pr-6 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredResidents.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                  <div className="flex flex-col items-center gap-2">
                    <Users className="size-8 text-muted-foreground/50" />
                    <p className="text-sm">No residents found matching your criteria.</p>
                    <button
                      onClick={() => {
                        setSearchQuery("")
                        setCareFilter("All")
                      }}
                      className="text-xs text-primary hover:underline"
                    >
                      Clear filters
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredResidents.map((resident) => {
                const initials = `${resident.firstName.charAt(0)}${resident.lastName.charAt(0)}`
                const shortCare = careLevelShortMap[resident.careLevel] ?? "IL"
                const primaryDiagnosis = resident.diagnoses[0] ?? "N/A"
                const statusLabel = resident.status === "LOA" ? "On Leave" : resident.status

                return (
                  <TableRow
                    key={resident.id}
                    className="group cursor-pointer border-border/30 transition-colors hover:bg-primary/[0.03]"
                  >
                    {/* Name with Avatar */}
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

                    {/* Status Badge */}
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[0.7rem] font-medium ${getStatusBadgeClasses(
                          resident.status
                        )}`}
                      >
                        <span className={`size-1.5 rounded-full ${getStatusDot(resident.status)}`} />
                        {statusLabel}
                      </span>
                    </TableCell>

                    {/* Primary Diagnosis */}
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {primaryDiagnosis}
                      </span>
                    </TableCell>

                    {/* Physician */}
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {resident.primaryPhysician}
                      </span>
                    </TableCell>

                    {/* Monthly Rate */}
                    <TableCell className="text-right">
                      <span className="text-sm font-medium font-mono text-foreground">
                        {formatCurrency(resident.monthlyRate)}
                      </span>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="pr-6 text-right">
                      <Link href={`/residents/${resident.id}/overview`}>
                        <Button variant="ghost" size="icon-xs" className="opacity-0 group-hover:opacity-100 transition-opacity">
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
        {filteredResidents.length > 0 && (
          <div className="flex items-center justify-between border-t border-border/50 px-6 py-3">
            <p className="text-xs text-muted-foreground">
              Showing {filteredResidents.length} of {residents.length} residents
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
