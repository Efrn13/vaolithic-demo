"use client"

import { useMemo } from "react"
import { useParams, usePathname } from "next/navigation"
import Link from "next/link"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
import { getResidentClinicalSignals } from "@/data/resident-clinical-signals"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  LayoutDashboard,
  Stethoscope,
  Pill,
  Home,
  FileText,
  FolderOpen,
  Users,
  Activity,
  ClipboardList,
} from "lucide-react"

const tabs = [
  { label: "Overview", href: "overview", icon: LayoutDashboard },
  { label: "Face Sheet", href: "face-sheet", icon: FileText },
  { label: "Clinical", href: "clinical", icon: Stethoscope },
  { label: "Charting", href: "charting", icon: ClipboardList },
  { label: "Medications", href: "medications", icon: Pill },
  { label: "Housing", href: "housing", icon: Home },
  { label: "Documents", href: "documents", icon: FolderOpen },
  { label: "Family", href: "family", icon: Users },
  { label: "Activity", href: "activity", icon: Activity },
]

const careLevelColors: Record<string, string> = {
  "Independent Living": "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]",
  "Assisted Living": "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  "Memory Care": "bg-purple-500/15 text-purple-700 dark:text-purple-400",
}

const careLevelShort: Record<string, string> = {
  "Independent Living": "IL",
  "Assisted Living": "AL",
  "Memory Care": "MC",
}

const statusColors: Record<string, string> = {
  Active: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  LOA: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  Hospital: "bg-red-500/15 text-red-700 dark:text-red-400",
  Discharged: "bg-gray-500/15 text-gray-600 dark:text-gray-400",
}

const acuityColors: Record<string, string> = {
  Low: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  Medium: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  High: "bg-red-500/15 text-red-700 dark:text-red-400",
}

const fallRiskColors: Record<string, string> = {
  Low: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  Moderate: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  High: "bg-red-500/15 text-red-700 dark:text-red-400",
}

const flagColors: Record<string, string> = {
  critical: "bg-red-500/15 text-red-700 dark:text-red-400",
  warning: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  info: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
}

export default function ResidentLayout({ children }: { children: React.ReactNode }) {
  const params = useParams()
  const pathname = usePathname()
  const { currentCommunity } = useCommunity()

  const residentId = params.residentId as string
  const resident = getResident(currentCommunity.id, residentId)

  const signals = useMemo(
    () => getResidentClinicalSignals(currentCommunity.id, residentId),
    [currentCommunity.id, residentId],
  )

  if (!resident) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
        <div className="glass-card p-8 text-center max-w-md">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
            <Users className="size-7 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Resident Not Found</h2>
          <p className="text-sm text-muted-foreground mb-6">
            The resident profile you are looking for does not exist or may have been moved.
          </p>
          <Link href="/residents">
            <Button variant="outline" size="sm">
              <ArrowLeft className="size-3.5 mr-1.5" />
              Back to Residents
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const initials = `${resident.firstName[0]}${resident.lastName[0]}`
  const basePath = `/residents/${residentId}`
  const primaryContact = resident.emergencyContacts[0]
  const topDiagnoses = resident.diagnoses.slice(0, 2).join(", ")

  return (
    <div className="flex flex-col">
      {/* Resident Header */}
      <div className="border-b border-border/50 bg-background/60 backdrop-blur-sm">
        <div className="p-6 pb-0">
          {/* Back Link */}
          <Link
            href="/residents"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="size-3" />
            All Residents
          </Link>

          {/* Profile Row */}
          <div className="flex items-center gap-4 mb-5">
            {/* Avatar */}
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary ring-2 ring-primary/20">
              {initials}
            </div>

            {/* Name & Details */}
            <div className="flex-1 min-w-0">
              {/* Row 1 — Identity + Status */}
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-xl font-bold tracking-tight text-foreground">
                  {resident.firstName} {resident.lastName}
                </h1>
                <Badge className={`text-[0.65rem] h-5 border-0 ${careLevelColors[resident.careLevel] || ""}`}>
                  {careLevelShort[resident.careLevel] || resident.careLevel}
                </Badge>
                <Badge className={`text-[0.65rem] h-5 border-0 ${statusColors[resident.status] || ""}`}>
                  {resident.status === "LOA" ? "On Leave" : resident.status}
                </Badge>
                <Badge className={`text-[0.65rem] h-5 border-0 ${acuityColors[resident.acuityLevel] || ""}`}>
                  Acuity: {resident.acuityLevel}
                </Badge>
                <Badge className={`text-[0.65rem] h-5 border-0 ${fallRiskColors[resident.fallRisk] || ""}`}>
                  Fall Risk: {resident.fallRisk}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  Age {resident.age} &middot; {resident.primaryPhysician}
                </span>
              </div>

              {/* Row 2 — Key info */}
              <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                <span>Room {resident.unitNumber}</span>
                <span className="text-border">|</span>
                <span>{resident.careLevel}</span>
                <span className="text-border">|</span>
                <span>{resident.wing} Wing, Floor {resident.floor}</span>
                {topDiagnoses && (
                  <>
                    <span className="text-border">|</span>
                    <span>{topDiagnoses}</span>
                  </>
                )}
                {primaryContact && (
                  <>
                    <span className="text-border">|</span>
                    <span>{primaryContact.name} ({primaryContact.relation})</span>
                  </>
                )}
              </div>

              {/* Row 3 — Priority Flags ribbon */}
              {signals.priorityFlags.length > 0 && (
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  {signals.priorityFlags.map((flag) => (
                    <span
                      key={flag.label}
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${flagColors[flag.severity] || ""}`}
                    >
                      {flag.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Tab Navigation */}
          <nav className="flex gap-1 -mb-px overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => {
              const tabPath = `${basePath}/${tab.href}`
              const isActive = pathname === tabPath || pathname.startsWith(`${tabPath}/`)

              return (
                <Link
                  key={tab.href}
                  href={tabPath}
                  className={`
                    inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium whitespace-nowrap
                    border-b-2 transition-all
                    ${
                      isActive
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                    }
                  `}
                >
                  <tab.icon className="size-3.5" />
                  {tab.label}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1">{children}</div>
    </div>
  )
}
