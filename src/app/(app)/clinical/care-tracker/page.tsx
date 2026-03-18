"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  DollarSign,
  ListTodo,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useCommunity } from "@/providers/community-provider"
import {
  getCareTrackerData,
  type CareServiceCategory,
  type CareServiceEvent,
  type CareTrackerResident,
} from "@/data/care-tracker"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"

type WingFilter = "all" | "al" | "mc"
type FocusFilter = "all" | "exceptions" | "unscheduled" | "revenue"

function StatChip({
  icon: Icon,
  value,
  label,
  tone,
}: {
  icon: React.ElementType
  value: number | string
  label: string
  tone: "red" | "amber" | "green" | "blue" | "muted"
}) {
  const valueColor =
    tone === "red"
      ? "text-red-600 dark:text-red-400"
      : tone === "amber"
        ? "text-amber-600 dark:text-amber-400"
        : tone === "green"
          ? "text-emerald-600 dark:text-emerald-400"
          : tone === "blue"
            ? "text-blue-600 dark:text-blue-400"
            : "text-[var(--muted-foreground)]"

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-2.5 py-1 text-[0.7rem] leading-none">
      <Icon className="size-3 text-[var(--muted-foreground)]" />
      <span className={cn("font-semibold tabular-nums", valueColor)}>{value}</span>
      <span className="text-[var(--muted-foreground)]">{label}</span>
    </span>
  )
}

function statusBadge(status: CareServiceEvent["status"]) {
  switch (status) {
    case "completed":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
    case "late":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    case "missed":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "partial":
      return "bg-orange-500/15 text-orange-600 dark:text-orange-400"
    case "scheduled":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
    default:
      return "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"
  }
}

function categoryBadge(category: CareServiceCategory) {
  switch (category) {
    case "adl":
      return "bg-[#76FB91]/10 text-[#33b857]"
    case "safety":
      return "bg-blue-500/10 text-blue-600 dark:text-blue-400"
    case "nutrition":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    case "med-support":
      return "bg-purple-500/10 text-purple-600 dark:text-purple-400"
    case "behavioral":
      return "bg-pink-500/10 text-pink-600 dark:text-pink-400"
    case "laundry":
      return "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
    case "housekeeping":
      return "bg-orange-500/10 text-orange-600 dark:text-orange-400"
    case "respiratory":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
  }
}

function categoryLabel(category: CareServiceCategory) {
  switch (category) {
    case "adl":
      return "ADL"
    case "safety":
      return "Safety"
    case "nutrition":
      return "Nutrition"
    case "med-support":
      return "Med Support"
    case "behavioral":
      return "Behavioral"
    case "laundry":
      return "Laundry"
    case "housekeeping":
      return "Housekeeping"
    case "respiratory":
      return "Respiratory"
  }
}

function eventMatchesFocus(event: CareServiceEvent, focus: FocusFilter) {
  if (focus === "all") return true
  if (focus === "exceptions") {
    return event.status === "late" || event.status === "missed" || event.status === "partial"
  }
  if (focus === "unscheduled") {
    return Boolean(event.isUnscheduled)
  }
  return Boolean(event.billableAmount)
}

function filterResident(resident: CareTrackerResident, wing: WingFilter, focus: FocusFilter) {
  const wingMatches =
    wing === "all" ||
    (wing === "al" && resident.careLevel === "AL") ||
    (wing === "mc" && resident.careLevel === "MC")

  if (!wingMatches) return false

  return resident.services.some((event) => eventMatchesFocus(event, focus))
}

export default function CareTrackerPage() {
  const { currentCommunity } = useCommunity()
  const data = getCareTrackerData(currentCommunity.id)
  const [wingFilter, setWingFilter] = useState<WingFilter>("all")
  const [focusFilter, setFocusFilter] = useState<FocusFilter>("all")

  const filteredResidents = useMemo(() => {
    return data.residents
      .filter((resident) => filterResident(resident, wingFilter, focusFilter))
      .map((resident) => ({
        ...resident,
        visibleServices: resident.services.filter((event) => eventMatchesFocus(event, focusFilter)),
      }))
  }, [data.residents, wingFilter, focusFilter])

  const visibleExceptionQueue = data.exceptionQueue.filter((item) => {
    const wingMatches =
      wingFilter === "all" ||
      (wingFilter === "al" && item.careLevel === "AL") ||
      (wingFilter === "mc" && item.careLevel === "MC")

    if (!wingMatches) return false
    return focusFilter === "revenue" ? Boolean(item.billableAmount) : true
  })

  const wingOptions: { value: WingFilter; label: string }[] = [
    { value: "all", label: "All residents" },
    { value: "al", label: "AL Wing" },
    { value: "mc", label: "MC Wing" },
  ]

  const focusOptions: { value: FocusFilter; label: string }[] = [
    { value: "all", label: "All services" },
    { value: "exceptions", label: "Exceptions" },
    { value: "unscheduled", label: "Unscheduled" },
    { value: "revenue", label: "Revenue-linked" },
  ]

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Care Tracker"
        description={`Point-of-care service capture for ${currentCommunity.name}`}
      >
        <Badge variant="secondary" className="gap-1.5">
          <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Shift in progress
        </Badge>
      </PageHeader>

      <div className="flex flex-wrap gap-2">
        <StatChip icon={ListTodo} value={data.summary.scheduledServices} label="scheduled" tone="muted" />
        <StatChip icon={CheckCircle2} value={data.summary.completedServices} label="completed" tone="green" />
        <StatChip icon={AlertTriangle} value={data.summary.exceptionCount} label="exceptions" tone="amber" />
        <StatChip icon={Clock} value={data.summary.unscheduledServices} label="unscheduled" tone="blue" />
        <StatChip icon={DollarSign} value={`$${data.summary.revenueCaptured}`} label="captured" tone="green" />
        <StatChip icon={DollarSign} value={`$${data.summary.revenuePendingReview}`} label="pending review" tone="amber" />
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2">
        <Sparkles className="size-3.5 shrink-0 text-blue-500" />
        <p className="text-xs text-[var(--foreground)]">{data.aiSignals.join(" · ")}</p>
      </div>

      <GlassCard className="!p-4 space-y-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-sm font-semibold text-[var(--foreground)]">Shift Filters</p>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              Narrow the board by wing or by the service problem you want to review.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {wingOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setWingFilter(option.value)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  wingFilter === option.value
                    ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {focusOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setFocusFilter(option.value)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                focusFilter === option.value
                  ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                  : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <GlassCard className="!p-4 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">Service Completion</h2>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">Scheduled care completion for the current operating day.</p>
            </div>
            <Badge className="h-6 border-0 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              {data.summary.completionPct}% complete
            </Badge>
          </div>

          <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-4">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-3xl font-bold tracking-tight text-[var(--foreground)]">
                  {data.summary.completedServices + data.summary.lateServices + data.summary.partialServices}
                </p>
                <p className="text-xs text-[var(--muted-foreground)]">
                  of {data.summary.scheduledServices} scheduled services documented
                </p>
              </div>
              <div className="text-right text-xs text-[var(--muted-foreground)]">
                <p>{data.summary.lateServices} late</p>
                <p>{data.summary.partialServices} partial</p>
                <p>{data.summary.missedServices} missed</p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {data.serviceMix.map((item) => (
              <div key={item.category}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-[var(--muted-foreground)]">{item.label}</span>
                  <span className="font-medium text-[var(--foreground)]">{item.count}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[var(--muted)]/40">
                  <div
                    className="h-1.5 rounded-full bg-[var(--primary)]"
                    style={{ width: `${Math.max((item.count / Math.max(data.summary.scheduledServices + data.summary.unscheduledServices, 1)) * 100, 8)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="!p-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">Exception Queue</h2>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">Late, missed, and partial services that need quick closure.</p>
            </div>
            <Badge className="h-6 border-0 bg-amber-500/10 text-amber-600 dark:text-amber-400">
              {visibleExceptionQueue.length}
            </Badge>
          </div>

          <div className="space-y-2.5">
            {visibleExceptionQueue.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border)]/70 bg-[var(--muted)]/20 px-4 py-6 text-center text-xs text-[var(--muted-foreground)]">
                No active care exceptions in this filter view.
              </div>
            ) : (
              visibleExceptionQueue.map((item) => (
                <div key={item.id} className="rounded-xl border border-[var(--border)]/40 px-3 py-3">
                  <div className="flex items-center gap-2">
                    <Link href={`/residents/${item.residentId}`} className="text-sm font-medium text-[var(--primary)] hover:underline">
                      {item.residentName}
                    </Link>
                    <span className="text-[0.7rem] text-[var(--muted-foreground)]">{item.room}</span>
                    <Badge className={cn("ml-auto h-5 border-0 text-[0.65rem]", statusBadge(item.status))}>
                      {item.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[var(--foreground)]">{item.serviceName}</p>
                  <p className="mt-0.5 text-[0.7rem] text-[var(--muted-foreground)]">
                    {item.windowLabel} · {item.assignedTo}
                  </p>
                  {item.note && (
                    <p className="mt-1 text-[0.7rem] leading-5 text-[var(--foreground)]">{item.note}</p>
                  )}
                </div>
              ))
            )}
          </div>
        </GlassCard>

        <GlassCard className="!p-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">Revenue Capture</h2>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">Unscheduled and above-routine services translated into billable support.</p>
            </div>
            <Badge className="h-6 border-0 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              ${data.summary.revenueCaptured + data.summary.revenuePendingReview}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
              <p className="text-[0.65rem] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">Captured</p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-[var(--foreground)]">${data.summary.revenueCaptured}</p>
            </div>
            <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
              <p className="text-[0.65rem] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">Pending Review</p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-[var(--foreground)]">${data.summary.revenuePendingReview}</p>
            </div>
          </div>

          <div className="space-y-2.5">
            {data.revenueSignals.map((signal) => (
              <div key={signal.id} className="rounded-xl border border-[var(--border)]/40 px-3 py-3">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-[var(--foreground)]">{signal.title}</p>
                  <Badge
                    className={cn(
                      "ml-auto h-5 border-0 text-[0.65rem]",
                      signal.status === "captured"
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    )}
                  >
                    {signal.status === "captured" ? "captured" : "pending review"}
                  </Badge>
                </div>
                <p className="mt-1 text-[0.7rem] leading-5 text-[var(--foreground)]">{signal.description}</p>
                <div className="mt-2 flex items-center justify-between text-[0.7rem] text-[var(--muted-foreground)]">
                  <span>{signal.residentName} · {signal.room}</span>
                  <span className="font-semibold text-[var(--foreground)]">${signal.amount}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[var(--foreground)]">Resident Service Board</h2>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              Each card shows what was documented, what slipped, and what still affects billing or clinical follow-up.
            </p>
          </div>
          <Badge variant="secondary" className="h-5 text-[0.65rem]">
            {filteredResidents.length} residents
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredResidents.map((resident) => (
            <GlassCard key={resident.id} className="!p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Link href={`/residents/${resident.residentId}`} className="text-sm font-semibold text-[var(--foreground)] hover:text-[var(--primary)] hover:underline">
                      {resident.residentName}
                    </Link>
                    <Badge variant="secondary" className="h-5 text-[0.65rem]">
                      {resident.room}
                    </Badge>
                    <Badge variant="secondary" className="h-5 text-[0.65rem]">
                      {resident.careLevel}
                    </Badge>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    {resident.riskFlags.map((flag) => (
                      <Badge key={flag} className="h-5 border-0 bg-[var(--muted)]/60 text-[0.65rem] text-[var(--foreground)]">
                        {flag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="text-right text-[0.7rem] text-[var(--muted-foreground)]">
                  <p>{resident.completedCount}/{resident.scheduledCount} documented</p>
                  <p>{resident.exceptionCount} exceptions</p>
                </div>
              </div>

              <div className="space-y-2">
                {resident.visibleServices.map((service) => (
                  <div key={service.id} className="rounded-xl border border-[var(--border)]/40 px-3 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-[var(--foreground)]">{service.serviceName}</p>
                      <Badge className={cn("h-5 border-0 text-[0.65rem]", statusBadge(service.status))}>
                        {service.status}
                      </Badge>
                      <Badge className={cn("h-5 border-0 text-[0.65rem]", categoryBadge(service.category))}>
                        {categoryLabel(service.category)}
                      </Badge>
                      {service.isUnscheduled && (
                        <Badge className="h-5 border-0 bg-purple-500/10 text-[0.65rem] text-purple-600 dark:text-purple-400">
                          unscheduled
                        </Badge>
                      )}
                      {service.billableAmount && (
                        <Badge
                          className={cn(
                            "h-5 border-0 text-[0.65rem]",
                            service.revenueStatus === "captured"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          )}
                        >
                          ${service.billableAmount}
                        </Badge>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.7rem] text-[var(--muted-foreground)]">
                      <span>{service.windowLabel}</span>
                      <span>{service.assignedTo}</span>
                    </div>
                    {service.note && (
                      <p className="mt-1 text-[0.7rem] leading-5 text-[var(--foreground)]">{service.note}</p>
                    )}
                  </div>
                ))}
              </div>

              <Link href={`/residents/${resident.residentId}/overview`} className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline">
                View resident
                <ArrowRight className="size-3" />
              </Link>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  )
}
