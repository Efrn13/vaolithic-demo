"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle2,
  ClipboardList,
  Clock3,
  ShieldAlert,
  Sparkles,
  Users2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useCommunity } from "@/providers/community-provider"
import {
  getIncidentCenterData,
  type IncidentCategory,
  type IncidentFollowUp,
  type IncidentRecord,
} from "@/data/incidents"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"

type WingFilter = "all" | "al" | "mc"
type FocusFilter = "all" | "critical" | "follow-up" | "pending-notifications" | "care-tracker"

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

function categoryLabel(category: IncidentCategory) {
  switch (category) {
    case "fall":
      return "Fall"
    case "behavioral":
      return "Behavioral"
    case "care-variance":
      return "Care variance"
  }
}

function categoryBadge(category: IncidentCategory) {
  switch (category) {
    case "fall":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
    case "behavioral":
      return "bg-purple-500/10 text-purple-600 dark:text-purple-400"
    case "care-variance":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
  }
}

function severityBadge(severity: IncidentRecord["severity"]) {
  switch (severity) {
    case "critical":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "high":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    case "medium":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
  }
}

function followUpStatusBadge(status: IncidentFollowUp["status"]) {
  switch (status) {
    case "overdue":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "due-today":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    case "pending":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
  }
}

function sourceLabel(source: IncidentRecord["sourceModule"]) {
  switch (source) {
    case "care-tracker":
      return "Care Tracker"
    case "communications":
      return "Communications"
    case "clinical":
      return "Clinical"
  }
}

function incidentMatchesFocus(incident: IncidentRecord, focus: FocusFilter) {
  if (focus === "all") return true
  if (focus === "critical") return incident.severity === "critical"
  if (focus === "follow-up") {
    return incident.followUps.some((item) => item.status === "overdue" || item.status === "due-today")
  }
  if (focus === "pending-notifications") {
    return incident.notifications.some((item) => item.status === "pending")
  }
  return incident.sourceModule === "care-tracker"
}

function severityRank(severity: IncidentRecord["severity"]) {
  switch (severity) {
    case "critical":
      return 0
    case "high":
      return 1
    case "medium":
      return 2
  }
}

export default function IncidentCenterPage() {
  const { currentCommunity } = useCommunity()
  const data = getIncidentCenterData(currentCommunity.id)
  const [wingFilter, setWingFilter] = useState<WingFilter>("all")
  const [focusFilter, setFocusFilter] = useState<FocusFilter>("all")

  const filteredIncidents = useMemo(() => {
    return [...data.incidents]
      .filter((incident) => {
        const wingMatches =
          wingFilter === "all" ||
          (wingFilter === "al" && incident.careLevel === "AL") ||
          (wingFilter === "mc" && incident.careLevel === "MC")

        return wingMatches && incidentMatchesFocus(incident, focusFilter)
      })
      .sort((a, b) => severityRank(a.severity) - severityRank(b.severity) || a.daysOpen - b.daysOpen)
  }, [data.incidents, focusFilter, wingFilter])

  const visibleFocusQueue = useMemo(() => {
    return filteredIncidents
      .flatMap((incident) =>
        incident.followUps.map((followUp) => ({
          id: `${incident.id}-${followUp.id}`,
          incidentId: incident.id,
          residentId: incident.residentId,
          residentName: incident.residentName,
          room: incident.room,
          title: followUp.title,
          detail: incident.statusLabel,
          owner: followUp.owner,
          dueLabel: followUp.dueLabel,
          severity: incident.severity,
          status: followUp.status,
        })),
      )
      .sort((a, b) => {
        const statusRank = { overdue: 0, "due-today": 1, pending: 2 }
        return (
          (statusRank[a.status] ?? 3) - (statusRank[b.status] ?? 3) ||
          severityRank(a.severity) - severityRank(b.severity)
        )
      })
  }, [filteredIncidents])

  const visibleTypeBreakdown = useMemo(() => {
    const counts = filteredIncidents.reduce<Record<IncidentCategory, number>>(
      (acc, incident) => {
        acc[incident.category] += 1
        return acc
      },
      { fall: 0, behavioral: 0, "care-variance": 0 },
    )

    return (Object.entries(counts) as Array<[IncidentCategory, number]>)
      .filter(([, count]) => count > 0)
      .map(([category, count]) => ({
        category,
        label: categoryLabel(category),
        count,
      }))
  }, [filteredIncidents])

  const visibleLocationBreakdown = useMemo(() => {
    const counts = filteredIncidents.reduce<Record<string, number>>((acc, incident) => {
      acc[incident.locationLabel] = (acc[incident.locationLabel] ?? 0) + 1
      return acc
    }, {})

    return Object.entries(counts).map(([label, count]) => ({ label, count }))
  }, [filteredIncidents])

  const wingOptions: { value: WingFilter; label: string }[] = [
    { value: "all", label: "All incidents" },
    { value: "al", label: "AL wing" },
    { value: "mc", label: "MC wing" },
  ]

  const focusOptions: { value: FocusFilter; label: string }[] = [
    { value: "all", label: "All focus" },
    { value: "critical", label: "Critical only" },
    { value: "follow-up", label: "Follow-ups due" },
    { value: "pending-notifications", label: "Pending notifications" },
    { value: "care-tracker", label: "Care Tracker linked" },
  ]

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Incident Center"
        description={`Open incidents and follow-up workflow for ${currentCommunity.name}`}
      >
        <Badge variant="secondary" className="gap-1.5">
          <div className="size-1.5 rounded-full bg-red-500 animate-pulse" />
          {data.summary.openIncidents} open incidents
        </Badge>
      </PageHeader>

      <div className="flex flex-wrap gap-2">
        <StatChip icon={AlertTriangle} value={data.summary.openIncidents} label="open" tone="red" />
        <StatChip icon={ShieldAlert} value={data.summary.criticalIncidents} label="critical" tone="red" />
        <StatChip icon={ClipboardList} value={data.summary.followUpsDue} label="follow-ups due" tone="amber" />
        <StatChip icon={Bell} value={data.summary.pendingNotifications} label="pending notices" tone="amber" />
        <StatChip icon={Users2} value={data.summary.repeatResidents} label="repeat residents" tone="blue" />
        <StatChip icon={CheckCircle2} value={data.summary.resolvedLast7Days} label="resolved 7d" tone="green" />
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2">
        <Sparkles className="size-3.5 shrink-0 text-blue-500" />
        <p className="text-xs text-[var(--foreground)]">{data.aiSignals.join(" · ")}</p>
      </div>

      <GlassCard className="!p-4 space-y-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-sm font-semibold text-[var(--foreground)]">Incident Filters</p>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              Narrow the queue by wing or by the operational lens you want to review.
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
        <GlassCard className="!p-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">Follow-Up Queue</h2>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                Same-shift actions that keep incidents from drifting into the next handoff.
              </p>
            </div>
            <Badge className="h-6 border-0 bg-amber-500/10 text-amber-600 dark:text-amber-400">
              {visibleFocusQueue.length}
            </Badge>
          </div>

          <div className="space-y-2.5">
            {visibleFocusQueue.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border)]/70 bg-[var(--muted)]/20 px-4 py-6 text-center text-xs text-[var(--muted-foreground)]">
                No incident follow-ups in this filter view.
              </div>
            ) : (
              visibleFocusQueue.slice(0, 6).map((item) => (
                <div key={item.id} className="rounded-xl border border-[var(--border)]/40 px-3 py-3">
                  <div className="flex items-center gap-2">
                    <Link href={`/residents/${item.residentId}`} className="text-sm font-medium text-[var(--primary)] hover:underline">
                      {item.residentName}
                    </Link>
                    <span className="text-[0.7rem] text-[var(--muted-foreground)]">{item.room}</span>
                    <span className={cn("ml-auto inline-flex h-5 items-center rounded-full px-1.5 text-[0.6rem] font-semibold", followUpStatusBadge(item.status))}>
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--foreground)]">{item.title}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.7rem] text-[var(--muted-foreground)]">
                    <span>{item.detail}</span>
                    <span>&middot;</span>
                    <span>{item.owner}</span>
                    <span>&middot;</span>
                    <span>{item.dueLabel}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </GlassCard>

        <GlassCard className="!p-4 space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-[var(--foreground)]">Incident Mix</h2>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              Where the current incident load is clustering across category and location.
            </p>
          </div>

          <div className="space-y-3">
            {visibleTypeBreakdown.map((item) => (
              <div key={item.category}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-[var(--muted-foreground)]">{item.label}</span>
                  <span className="font-medium text-[var(--foreground)]">{item.count}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[var(--muted)]/40">
                  <div
                    className="h-1.5 rounded-full bg-[var(--primary)]"
                    style={{ width: `${Math.max((item.count / Math.max(filteredIncidents.length, 1)) * 100, 10)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
            <p className="text-xs font-medium text-[var(--foreground)]">By location</p>
            <div className="mt-3 space-y-2">
              {visibleLocationBreakdown.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">No locations in this filter view.</p>
              ) : (
                visibleLocationBreakdown.map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-xs">
                    <span className="text-[var(--muted-foreground)]">{item.label}</span>
                    <span className="font-medium text-[var(--foreground)]">{item.count}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </GlassCard>

        <GlassCard className="!p-4 space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-[var(--foreground)]">Notifications And Trend</h2>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              Pending notification debt plus a simple seven-day incident closure pattern.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
              <p className="text-2xl font-bold tracking-tight text-[var(--foreground)]">{data.summary.pendingNotifications}</p>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">notifications still pending</p>
            </div>
            <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
              <p className="text-2xl font-bold tracking-tight text-[var(--foreground)]">{data.summary.resolvedLast7Days}</p>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">incidents resolved in 7 days</p>
            </div>
          </div>

          <div className="flex h-28 items-end gap-2">
            {data.trend.map((point) => {
              const maxValue = Math.max(...data.trend.map((entry) => Math.max(entry.open, entry.resolved)), 1)
              return (
                <div key={point.label} className="flex flex-1 items-end gap-1">
                  <div className="flex flex-1 flex-col items-center gap-1">
                    <div className="flex h-20 w-full items-end gap-1">
                      <div
                        className="w-1/2 rounded-t-md bg-red-500/70"
                        style={{ height: `${Math.max((point.open / maxValue) * 100, point.open > 0 ? 12 : 0)}%` }}
                      />
                      <div
                        className="w-1/2 rounded-t-md bg-emerald-500/70"
                        style={{ height: `${Math.max((point.resolved / maxValue) * 100, point.resolved > 0 ? 12 : 0)}%` }}
                      />
                    </div>
                    <span className="text-[0.65rem] text-[var(--muted-foreground)]">{point.label}</span>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="text-[0.7rem] text-[var(--muted-foreground)]">
            Red bars show incidents opened; green bars show incidents resolved.
          </div>
        </GlassCard>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[var(--foreground)]">Incident Board</h2>
            <p className="text-xs text-[var(--muted-foreground)]">
              Active incident records with linked follow-up, notification, and prevention context.
            </p>
          </div>
          <Badge variant="secondary">{filteredIncidents.length} visible</Badge>
        </div>

        {filteredIncidents.length === 0 ? (
          <GlassCard className="!p-6 text-center text-sm text-[var(--muted-foreground)]">
            No incidents match the current filter set.
          </GlassCard>
        ) : (
          filteredIncidents.map((incident) => (
            <GlassCard key={incident.id} className="!p-4 space-y-4">
              <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/residents/${incident.residentId}`} className="text-sm font-semibold text-[var(--primary)] hover:underline">
                      {incident.residentName}
                    </Link>
                    <span className="text-xs text-[var(--muted-foreground)]">{incident.room}</span>
                    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium", categoryBadge(incident.category))}>
                      {categoryLabel(incident.category)}
                    </span>
                    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium", severityBadge(incident.severity))}>
                      {incident.severity}
                    </span>
                    <Badge variant="secondary" className="h-5 px-2 text-[0.6rem]">
                      {incident.statusLabel}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-[var(--foreground)]">{incident.summary}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.7rem] text-[var(--muted-foreground)]">
                    <span>{incident.occurredAt}</span>
                    <span>&middot;</span>
                    <span>{incident.locationLabel}</span>
                    <span>&middot;</span>
                    <span>{sourceLabel(incident.sourceModule)}</span>
                    <span>&middot;</span>
                    <span>{incident.daysOpen}d open</span>
                  </div>
                </div>

                <Link
                  href={`/residents/${incident.residentId}/clinical`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline"
                >
                  <span>Open Resident Clinical</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                <div className="rounded-xl border border-[var(--border)]/40 px-3 py-3">
                  <div className="mb-3 flex items-center gap-2">
                    <ClipboardList className="size-3.5 text-[var(--muted-foreground)]" />
                    <h3 className="text-xs font-semibold text-[var(--foreground)]">Follow-Up</h3>
                  </div>
                  <div className="space-y-2.5">
                    {incident.followUps.map((item) => (
                      <div key={item.id} className="rounded-lg border border-[var(--border)]/40 px-2.5 py-2">
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-medium text-[var(--foreground)]">{item.title}</p>
                          <span className={cn("ml-auto inline-flex h-5 items-center rounded-full px-1.5 text-[0.6rem] font-semibold", followUpStatusBadge(item.status))}>
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-1 text-[0.7rem] text-[var(--muted-foreground)]">
                          {item.owner} &middot; {item.dueLabel}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border)]/40 px-3 py-3">
                  <div className="mb-3 flex items-center gap-2">
                    <Bell className="size-3.5 text-[var(--muted-foreground)]" />
                    <h3 className="text-xs font-semibold text-[var(--foreground)]">Notifications</h3>
                  </div>
                  <div className="space-y-2.5">
                    {incident.notifications.map((item) => (
                      <div key={item.id} className="flex items-center justify-between rounded-lg border border-[var(--border)]/40 px-2.5 py-2 text-xs">
                        <div>
                          <p className="font-medium text-[var(--foreground)]">{item.audience}</p>
                          <p className="text-[var(--muted-foreground)]">{item.timeLabel}</p>
                        </div>
                        <Badge
                          className={cn(
                            "h-5 border-0 px-1.5 text-[0.6rem]",
                            item.status === "pending"
                              ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                              : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
                          )}
                        >
                          {item.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border)]/40 px-3 py-3">
                  <div className="mb-3 flex items-center gap-2">
                    <Clock3 className="size-3.5 text-[var(--muted-foreground)]" />
                    <h3 className="text-xs font-semibold text-[var(--foreground)]">Prevention Context</h3>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-[0.7rem] font-medium text-[var(--foreground)]">Interventions</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {incident.interventions.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--muted)]/20 px-2 py-1 text-[0.65rem] text-[var(--muted-foreground)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[0.7rem] font-medium text-[var(--foreground)]">Root cause tags</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {incident.rootCauseTags.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-[0.65rem] text-[var(--muted-foreground)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[0.7rem] font-medium text-[var(--foreground)]">Witnesses</p>
                      <p className="mt-1 text-[0.7rem] text-[var(--muted-foreground)]">{incident.witnesses.join(" · ")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))
        )}
      </div>
    </div>
  )
}
