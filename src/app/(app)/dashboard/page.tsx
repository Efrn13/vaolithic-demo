"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import {
  Activity,
  ArrowRight,
  Building2,
  CalendarRange,
  DollarSign,
  LayoutDashboard,
  SlidersHorizontal,
  Stethoscope,
} from "lucide-react"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useCommunity } from "@/providers/community-provider"
import {
  getDashboardControlCenterData,
  type DashboardDateRange,
  type DashboardDebtWidget,
  type DashboardDepartment,
  type DashboardMode,
  type DashboardOverviewPanel,
} from "@/data/dashboard-control-center"
import { getDemoStorylinesData } from "@/data/demo-storylines"
import { cn } from "@/lib/utils"
import { EDHome } from "@/components/dashboard/ed-home"
import { CDHome } from "@/components/dashboard/cd-home"
import { OverviewHome } from "@/components/dashboard/overview-home"
import { FinancialHome } from "@/components/dashboard/financial-home"
import { DemoStorylinesSection } from "@/components/shared/demo-storylines-section"

const modeOptions: {
  id: DashboardMode
  label: string
  icon: React.ElementType
}[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "operations", label: "Operations", icon: Activity },
  { id: "clinical", label: "Clinical", icon: Stethoscope },
  { id: "financial", label: "Financial", icon: DollarSign },
]

const dateRangeOptions: { id: DashboardDateRange; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "7d", label: "Last 7 Days" },
  { id: "30d", label: "Last 30 Days" },
]

const departmentOptions: {
  id: DashboardDepartment
  label: string
  modes: DashboardMode[]
}[] = [
  { id: "all", label: "All Signals", modes: ["overview", "operations", "clinical", "financial"] },
  { id: "operations", label: "Operations", modes: ["overview", "operations"] },
  { id: "clinical", label: "Clinical", modes: ["overview", "clinical"] },
  { id: "financial", label: "Financial", modes: ["overview", "financial"] },
  { id: "staffing", label: "Staffing", modes: ["overview", "operations"] },
  { id: "admissions", label: "Admissions", modes: ["overview", "operations", "financial"] },
  { id: "compliance", label: "Compliance", modes: ["overview", "operations", "clinical"] },
]

const modeDepartments: Record<DashboardMode, DashboardDepartment[]> = {
  overview: ["operations", "clinical", "financial", "staffing", "admissions", "compliance"],
  operations: ["operations", "staffing", "admissions", "compliance"],
  clinical: ["clinical", "compliance"],
  financial: ["financial", "admissions"],
}

function toneClasses(tone: DashboardDebtWidget["tone"]) {
  switch (tone) {
    case "red":
      return {
        border: "border-red-500/20",
        value: "text-red-600 dark:text-red-400",
        badge: "bg-red-500/10 text-red-600 dark:text-red-400",
      }
    case "amber":
      return {
        border: "border-amber-500/20",
        value: "text-amber-600 dark:text-amber-400",
        badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      }
    case "blue":
      return {
        border: "border-blue-500/20",
        value: "text-blue-600 dark:text-blue-400",
        badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      }
    case "green":
      return {
        border: "border-emerald-500/20",
        value: "text-emerald-600 dark:text-emerald-400",
        badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      }
    default:
      return {
        border: "border-[var(--border)]/40",
        value: "text-[var(--foreground)]",
        badge: "bg-[var(--muted)] text-[var(--muted-foreground)]",
      }
  }
}

function matchesDepartment(
  item: DashboardDebtWidget | DashboardOverviewPanel,
  mode: DashboardMode,
  department: DashboardDepartment,
) {
  if (department !== "all") {
    return item.departments.includes(department)
  }

  if (mode === "overview") {
    return true
  }

  const allowed = modeDepartments[mode]
  return item.departments.some(
    (value) => value !== "all" && allowed.includes(value)
  )
}

export default function DashboardPage() {
  const { currentCommunity } = useCommunity()
  const controlData = useMemo(
    () => getDashboardControlCenterData(currentCommunity.id),
    [currentCommunity.id]
  )
  const storylineData = useMemo(
    () => getDemoStorylinesData(currentCommunity.id),
    [currentCommunity.id]
  )
  const [mode, setMode] = useState<DashboardMode>("overview")
  const [dateRange, setDateRange] = useState<DashboardDateRange>("today")
  const [department, setDepartment] = useState<DashboardDepartment>("all")

  const availableDepartments = useMemo(
    () => departmentOptions.filter((option) => option.modes.includes(mode)),
    [mode]
  )
  const activeDepartment = availableDepartments.some(
    (option) => option.id === department
  )
    ? department
    : "all"

  const activeMode = controlData.modeBriefs[mode]
  const selectedDateRange = dateRangeOptions.find((option) => option.id === dateRange)?.label ?? "Today"
  const selectedDepartment = availableDepartments.find((option) => option.id === activeDepartment)?.label ?? "All Signals"

  const visibleWidgets = useMemo(
    () => controlData.widgets.filter((item) => matchesDepartment(item, mode, activeDepartment)),
    [activeDepartment, controlData.widgets, mode]
  )

  const visiblePanels = useMemo(
    () => controlData.overviewPanels.filter((item) => matchesDepartment(item, mode, activeDepartment)),
    [activeDepartment, controlData.overviewPanels, mode]
  )

  return (
    <div className="flex flex-col h-full">
      <div className="space-y-6 px-6 pt-6 sm:px-8 sm:pt-8">
        <PageHeader
          title="Dashboard"
          description={`${currentCommunity.name} · ${activeMode.description}`}
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1.5 py-1 bg-[var(--secondary)] rounded-full">
              <div className="size-1.5 rounded-full bg-[var(--primary)] animate-pulse" />
              Live
            </Badge>
            <Button variant="outline" size="sm" className="rounded-xl border-[var(--border)] bg-[var(--card)] hover:bg-[var(--secondary)]">
              <CalendarRange className="mr-1.5 size-3.5" />
              {selectedDateRange}
            </Button>
          </div>
        </PageHeader>

        <GlassCard className="!p-4 space-y-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                  <SlidersHorizontal className="size-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[var(--foreground)]">
                    {activeMode.title}
                  </h2>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Control-center filters stay synced to the live Oxnard dataset.
                  </p>
                </div>
              </div>
              <details className="max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--secondary)]/40 px-3 py-2.5">
                <summary className="cursor-pointer list-none text-xs font-semibold text-[var(--foreground)]">
                  What’s happening right now
                </summary>
                <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                  Switch lenses to see the same underlying signals framed for executive, operations, clinical, and financial decisions.
                </p>
              </details>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="h-6 rounded-full px-2.5 text-[0.65rem]">
                <Building2 className="mr-1 size-3" />
                {currentCommunity.name}
              </Badge>
              <Badge variant="secondary" className="h-6 rounded-full px-2.5 text-[0.65rem]">
                <CalendarRange className="mr-1 size-3" />
                {selectedDateRange}
              </Badge>
              <Badge variant="secondary" className="h-6 rounded-full px-2.5 text-[0.65rem]">
                <SlidersHorizontal className="mr-1 size-3" />
                {selectedDepartment}
              </Badge>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="mb-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                Dashboard Mode
              </p>
              <div className="flex flex-wrap gap-2">
                {modeOptions.map((option) => {
                  const Icon = option.icon
                  const isActive = option.id === mode
                  return (
                    <button
                      key={option.id}
                      onClick={() => setMode(option.id)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-all cursor-pointer",
                        isActive
                          ? "border-[var(--primary)] bg-[var(--primary)] text-white shadow-sm"
                          : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      )}
                    >
                      <Icon className="size-4" />
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
              <div>
                <p className="mb-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                  Date Range
                </p>
                <div className="flex flex-wrap gap-2">
                  {dateRangeOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setDateRange(option.id)}
                      className={cn(
                        "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        option.id === dateRange
                          ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                          : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                  Department Lens
                </p>
                <div className="flex flex-wrap gap-2">
                  {availableDepartments.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setDepartment(option.id)}
                      className={cn(
                        "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        option.id === activeDepartment
                          ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                          : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        <DemoStorylinesSection
          title="Guided Demo Paths"
          description={storylineData.summary}
          storylines={storylineData.storylines}
          stepLimit={3}
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
          {visibleWidgets.map((widget) => {
            const tone = toneClasses(widget.tone)
            return (
              <Link
                key={widget.id}
                href={widget.href}
                className={cn(
                  "rounded-xl border bg-[var(--card)]/75 p-4 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]",
                  tone.border
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                      {widget.label}
                    </p>
                    <p className={cn("mt-2 text-2xl font-semibold tracking-tight", tone.value)}>
                      {widget.value}
                    </p>
                  </div>
                  <Badge className={cn("border-0 rounded-full px-2.5", tone.badge)}>
                    Active
                  </Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                  {widget.detail}
                </p>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)]">
                  Open module
                  <ArrowRight className="size-3" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {mode === "overview" && (
        <OverviewHome
          panels={visiblePanels}
          widgets={visibleWidgets}
          dateRangeLabel={selectedDateRange}
          departmentLabel={selectedDepartment}
        />
      )}
      {mode === "operations" && <EDHome showHeader={false} />}
      {mode === "clinical" && <CDHome showHeader={false} />}
      {mode === "financial" && <FinancialHome {...controlData.financial} />}
    </div>
  )
}
