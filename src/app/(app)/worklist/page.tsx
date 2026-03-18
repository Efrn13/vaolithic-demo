"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  ClipboardCheck,
  Clock,
  DollarSign,
  ListTodo,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  UserCog,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useCommunity } from "@/providers/community-provider"
import { getDemoStorylinesData } from "@/data/demo-storylines"
import { getWorklistData } from "@/data/worklist"
import type {
  WorkItem,
  WorkItemRoleView,
  WorkItemStatus,
  WorkItemType,
} from "@/types/workflows"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { DemoStorylinesSection } from "@/components/shared/demo-storylines-section"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Sparkline } from "@/components/charts/sparkline"
import { chartColors } from "@/lib/constants"

const roleOptions: { value: WorkItemRoleView; label: string }[] = [
  { value: "all", label: "All" },
  { value: "executive", label: "Executive" },
  { value: "clinical", label: "Clinical" },
  { value: "operations", label: "Operations" },
  { value: "billing", label: "Billing" },
  { value: "admissions", label: "Admissions" },
]

const statusOptions: { value: "all" | WorkItemStatus; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "overdue", label: "Overdue" },
  { value: "due-today", label: "Due today" },
  { value: "blocked", label: "Blocked" },
  { value: "awaiting-response", label: "Awaiting response" },
]

function StatChip({
  icon: Icon,
  count,
  label,
  tone,
}: {
  icon: React.ElementType
  count: number
  label: string
  tone: "red" | "amber" | "blue" | "muted"
}) {
  const sparkColor =
    tone === "red" ? "#E5484D" : tone === "amber" ? "#F5A524" : chartColors.primary
  const spark = useMemo(() => {
    // small deterministic series based on label + count
    const n = typeof count === "number" ? count : 0
    const base = 42 + Math.min(18, n * 3)
    return Array.from({ length: 14 }, (_, i) => Math.round(base + Math.sin(i * 0.9) * 6 + (n % 4)))
  }, [count, label])

  const countColor =
    tone === "red" && count > 0
      ? "text-red-600 dark:text-red-400"
      : tone === "amber" && count > 0
        ? "text-amber-600 dark:text-amber-400"
        : tone === "blue" && count > 0
          ? "text-blue-600 dark:text-blue-400"
          : "text-[var(--muted-foreground)]"

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-2.5 py-1 text-[0.7rem] leading-none">
      <Icon className="size-3 text-[var(--muted-foreground)]" />
      <span className={cn("font-semibold tabular-nums", countColor)}>{count}</span>
      <span className="text-[var(--muted-foreground)]">{label}</span>
      <span className="ml-1 w-14 opacity-85">
        <Sparkline data={spark} color={sparkColor} />
      </span>
    </span>
  )
}

function priorityBadge(priority: WorkItem["priority"]) {
  switch (priority) {
    case "critical":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "high":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    case "medium":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
    default:
      return "bg-[var(--muted)]/70 text-[var(--muted-foreground)]"
  }
}

function statusBadge(status: WorkItem["status"]) {
  switch (status) {
    case "overdue":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "blocked":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "due-today":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    case "awaiting-response":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400"
    case "in-progress":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
    case "scheduled":
      return "bg-purple-500/15 text-purple-600 dark:text-purple-400"
    default:
      return "bg-[var(--muted)]/70 text-[var(--muted-foreground)]"
  }
}

function typeMeta(type: WorkItemType) {
  switch (type) {
    case "care-service":
      return { label: "Care Service", icon: ListTodo }
    case "assessment":
      return { label: "Assessment", icon: ClipboardCheck }
    case "care-plan":
      return { label: "Care Plan", icon: ClipboardCheck }
    case "incident":
      return { label: "Incident", icon: ShieldAlert }
    case "order":
      return { label: "Order", icon: Stethoscope }
    case "family":
      return { label: "Family", icon: MessageSquare }
    case "move-in":
      return { label: "Move-In", icon: Building2 }
    case "transition":
      return { label: "Transition", icon: Building2 }
    case "work-order":
      return { label: "Work Order", icon: Building2 }
    case "compliance":
      return { label: "Compliance", icon: ShieldAlert }
    case "billing":
      return { label: "Billing", icon: DollarSign }
    case "staffing":
      return { label: "Staffing", icon: UserCog }
  }
}

function Section({
  title,
  description,
  items,
}: {
  title: string
  description: string
  items: WorkItem[]
}) {
  return (
    <GlassCard className="!p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[var(--foreground)]">{title}</h2>
          <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">{description}</p>
        </div>
        <Badge variant="secondary" className="h-5 text-[0.65rem]">
          {items.length}
        </Badge>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border)]/70 bg-[var(--muted)]/20 px-4 py-6 text-center text-xs text-[var(--muted-foreground)]">
          Nothing in this queue right now.
        </div>
      ) : (
        <div className="divide-y divide-[var(--border)]/30">
          {items.map((item) => {
            const type = typeMeta(item.type)
            const TypeIcon = type.icon

            return (
              <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "mt-1 flex size-8 shrink-0 items-center justify-center rounded-xl",
                      item.priority === "critical"
                        ? "bg-red-500/10 text-red-600 dark:text-red-400"
                        : item.priority === "high"
                          ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          : "bg-primary/10 text-primary"
                    )}
                  >
                    <TypeIcon className="size-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-[var(--foreground)]">{item.title}</p>
                      <Badge className={cn("h-5 border-0 text-[0.65rem]", priorityBadge(item.priority))}>
                        {item.priority}
                      </Badge>
                      <Badge className={cn("h-5 border-0 text-[0.65rem]", statusBadge(item.status))}>
                        {item.status.replace("-", " ")}
                      </Badge>
                      <Badge variant="secondary" className="h-5 text-[0.65rem]">
                        {type.label}
                      </Badge>
                      <Badge variant="secondary" className="h-5 text-[0.65rem]">
                        {item.department}
                      </Badge>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-[var(--foreground)]">{item.description}</p>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.7rem] text-[var(--muted-foreground)]">
                      <span>Owner {item.owner}</span>
                      <span>Due {item.dueLabel}</span>
                      {item.residentName && (
                        item.residentId ? (
                          <Link href={`/residents/${item.residentId}`} className="font-medium text-[var(--primary)] hover:underline">
                            {item.residentName}
                            {item.room ? ` · ${item.room}` : ""}
                          </Link>
                        ) : (
                          <span>{item.residentName}{item.room ? ` · ${item.room}` : ""}</span>
                        )
                      )}
                      {!item.residentName && item.room && <span>{item.room}</span>}
                    </div>

                    {(item.aiHint || item.impactText || item.tags.length > 0) && (
                      <div className="mt-2 space-y-2">
                        {item.aiHint && (
                          <div className="flex items-start gap-1.5 rounded-lg border border-blue-500/15 bg-blue-500/5 px-2.5 py-2 text-[0.7rem] text-[var(--foreground)]">
                            <Sparkles className="mt-0.5 size-3 shrink-0 text-blue-500" />
                            <span>{item.aiHint}</span>
                          </div>
                        )}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {item.impactText && (
                            <Badge className="h-5 border-0 bg-emerald-500/10 text-[0.65rem] text-emerald-600 dark:text-emerald-400">
                              {item.impactText}
                            </Badge>
                          )}
                          {item.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="h-5 text-[0.65rem]">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <Link
                    href={item.link}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "sm" }),
                      "shrink-0 gap-1 text-[var(--primary)]"
                    )}
                  >
                    {item.actionLabel ?? "Open"}
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </GlassCard>
  )
}

export default function WorklistPage() {
  const { currentCommunity } = useCommunity()
  const data = getWorklistData(currentCommunity.id)
  const storylineData = getDemoStorylinesData(currentCommunity.id)
  const [roleView, setRoleView] = useState<WorkItemRoleView>("all")
  const [statusView, setStatusView] = useState<"all" | WorkItemStatus>("all")

  const filteredItems = useMemo(() => {
    const statusFiltered = statusView === "all"
      ? data.items
      : data.items.filter((item) => item.status === statusView)

    const roleFiltered = roleView === "all"
      ? statusFiltered
      : statusFiltered.filter((item) => item.roleViews.includes(roleView))

    const priorityOrder: Record<WorkItem["priority"], number> = {
      critical: 0,
      high: 1,
      medium: 2,
      low: 3,
    }

    const statusOrder: Record<WorkItem["status"], number> = {
      overdue: 0,
      blocked: 1,
      "due-today": 2,
      "awaiting-response": 3,
      "in-progress": 4,
      "due-soon": 5,
      scheduled: 6,
    }

    return [...roleFiltered].sort((a, b) => {
      const byStatus = statusOrder[a.status] - statusOrder[b.status]
      if (byStatus !== 0) return byStatus
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    })
  }, [data.items, roleView, statusView])

  const urgentItems = filteredItems.filter(
    (item) => item.priority === "critical" || item.status === "overdue" || item.status === "blocked",
  )
  const dueTodayItems = filteredItems.filter(
    (item) =>
      !urgentItems.some((urgent) => urgent.id === item.id) &&
      (item.status === "due-today" || item.status === "awaiting-response"),
  )
  const upcomingItems = filteredItems.filter(
    (item) => !urgentItems.some((urgent) => urgent.id === item.id) && !dueTodayItems.some((due) => due.id === item.id),
  )

  return (
    <div className="space-y-6 p-6">
      <PageHeader title="Worklist" description={`${currentCommunity.name} daily action queue`}>
        <Badge variant="secondary" className="gap-1.5">
          <Sparkles className="size-3" />
          AI Triaged
        </Badge>
      </PageHeader>

      <div className="flex flex-wrap gap-2">
        <StatChip icon={ListTodo} count={data.summary.openCount} label="open items" tone="muted" />
        <StatChip icon={AlertTriangle} count={data.summary.criticalCount} label="critical" tone="red" />
        <StatChip icon={ShieldAlert} count={data.summary.overdueCount} label="overdue" tone="red" />
        <StatChip icon={Clock} count={data.summary.dueTodayCount} label="due today" tone="amber" />
        <StatChip icon={Building2} count={data.summary.blockedCount} label="blocked" tone="red" />
        <StatChip icon={MessageSquare} count={data.summary.awaitingResponseCount} label="awaiting response" tone="blue" />
      </div>

      {data.aiSignals.length > 0 && (
        <div className="flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2">
          <Sparkles className="size-3.5 shrink-0 text-blue-500" />
          <p className="text-xs text-[var(--foreground)]">{data.aiSignals.join(" · ")}</p>
        </div>
      )}

      <DemoStorylinesSection
        title="Run The Demo In Stories"
        description={storylineData.summary}
        storylines={storylineData.storylines}
      />

      <GlassCard className="!p-4 space-y-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-sm font-semibold text-[var(--foreground)]">Queue Filters</p>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              Start broad, then narrow by role or urgency.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {roleOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setRoleView(option.value)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  roleView === option.value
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
          {statusOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setStatusView(option.value)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                statusView === option.value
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
        <Section
          title="Needs Action Now"
          description="Critical, overdue, and blocked work that can break the day if it sits."
          items={urgentItems}
        />
        <Section
          title="Due Today"
          description="Time-sensitive items that still have a clean path to close today."
          items={dueTodayItems}
        />
        <Section
          title="Up Next"
          description="In-progress and upcoming work so the team can stay ahead, not react late."
          items={upcomingItems}
        />
      </div>
    </div>
  )
}
