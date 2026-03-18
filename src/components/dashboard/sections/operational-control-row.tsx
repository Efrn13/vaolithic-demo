"use client"

import Link from "next/link"
import {
  CheckSquare,
  MessageSquare,
  Wrench,
  Building2,
  ArrowRight,
  TrendingUp,
  TrendingDown,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

interface OperationalControlRowProps {
  tasks: {
    id: string
    title: string
    assignee: string
    priority: "high" | "medium" | "low"
    dueDate: string
    completed: boolean
  }[]
  familyEngagement: {
    pendingMessages: number
    visitsToday: number
    satisfactionScore: number
    satisfactionTrend: "up" | "down" | "flat"
    recentMessages: {
      id: string
      from: string
      regarding: string
      room: string
      preview: string
      timeAgo: string
    }[]
  }
  operationsBlockers?: {
    openWorkOrders: number
    criticalWorkOrders: number
    blockedUnits: number
    avgResolutionDays: number
    items: {
      id: string
      unit: string
      issue: string
      daysPending: number
      priority: "critical" | "standard"
    }[]
  }
  occupancy: { occupied: number; total: number }
  census: { total: number; il: number; al: number; mc: number }
  occupancyForecast: {
    data: { period: string; occupancy: number }[]
    target: number
    moveIns: number
    moveOuts: number
  }
}

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

const cardBase =
  "rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--shadow-card)] flex flex-col"

const priorityDot: Record<"high" | "medium" | "low", string> = {
  high: "bg-red-500",
  medium: "bg-amber-400",
  low: "bg-gray-300",
}

function CardHeader({
  icon: Icon,
  label,
  badge,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  badge?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-1.5">
        <Icon className="size-4 text-[var(--primary)]" />
        <span className="text-sm font-semibold text-[var(--foreground)]">
          {label}
        </span>
      </div>
      {badge}
    </div>
  )
}

function FooterCTA({
  label,
  href,
}: {
  label: string
  href?: string
}) {
  const inner = (
    <span className="flex items-center gap-0.5 text-xs font-medium text-[var(--primary)] hover:text-[var(--primary-dark)] transition-colors cursor-pointer">
      {label} <ArrowRight className="size-3" />
    </span>
  )

  return (
    <div className="mt-auto pt-3 border-t border-[var(--border)]">
      {href ? <Link href={href}>{inner}</Link> : inner}
    </div>
  )
}

function StatusBadge({
  text,
  variant,
}: {
  text: string
  variant: "amber" | "red"
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold leading-none",
        variant === "amber" && "bg-amber-100 text-amber-700",
        variant === "red" && "bg-red-100 text-red-700"
      )}
    >
      {text}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export function OperationalControlRow({
  tasks,
  familyEngagement,
  operationsBlockers,
  occupancy,
  census,
  occupancyForecast,
}: OperationalControlRowProps) {
  const incompleteTasks = tasks.filter((t) => !t.completed).slice(0, 4)

  const occupancyPct = Math.round((occupancy.occupied / occupancy.total) * 100)

  // Compute tiny trend from forecast data (last vs first entry)
  const forecastData = occupancyForecast.data
  let trendDelta = 0
  let trendDirection: "up" | "down" | "flat" = "flat"
  if (forecastData.length >= 2) {
    const recent = forecastData[forecastData.length - 1].occupancy
    const earlier = forecastData[0].occupancy
    trendDelta = recent - earlier
    trendDirection = trendDelta > 0 ? "up" : trendDelta < 0 ? "down" : "flat"
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* ------------------------------------------------------------------ */}
      {/*  Card 1 : Action Queue                                             */}
      {/* ------------------------------------------------------------------ */}
      <div className={cardBase}>
        <CardHeader icon={CheckSquare} label="Action Queue" />

        <div className="flex flex-col gap-1.5 flex-1">
          {incompleteTasks.length === 0 && (
            <p className="text-xs text-[var(--muted-foreground)]">
              All tasks completed
            </p>
          )}
          {incompleteTasks.map((task) => (
            <div key={task.id} className="flex items-start gap-2">
              {/* Decorative checkbox */}
              <span className="mt-[3px] size-3.5 shrink-0 rounded border border-[var(--border)] bg-[var(--secondary)]" />

              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-[var(--foreground)] leading-snug truncate">
                  {task.title}
                </p>
                <p className="text-[11px] text-[var(--muted-foreground)]">
                  {task.dueDate}
                </p>
              </div>

              <span
                className={cn(
                  "mt-[5px] size-2 shrink-0 rounded-full",
                  priorityDot[task.priority]
                )}
              />
            </div>
          ))}
        </div>

        <FooterCTA label="View All Tasks" href="/dashboard" />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*  Card 2 : Family Escalations                                       */}
      {/* ------------------------------------------------------------------ */}
      <div className={cardBase}>
        <CardHeader
          icon={MessageSquare}
          label="Family"
          badge={
            familyEngagement.pendingMessages > 0 ? (
              <StatusBadge
                text={`${familyEngagement.pendingMessages} pending`}
                variant="amber"
              />
            ) : undefined
          }
        />

        <div className="flex flex-col gap-2.5 flex-1">
          {familyEngagement.recentMessages.slice(0, 2).map((msg) => (
            <div key={msg.id} className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-[var(--foreground)] leading-snug truncate">
                  <span className="font-semibold">{msg.from}</span>
                  <span className="text-[var(--muted-foreground)]">
                    {" "}
                    re: {msg.regarding}
                  </span>
                </p>
                <p className="text-[11px] text-[var(--muted-foreground)] truncate">
                  {msg.preview}
                </p>
              </div>
              <span className="shrink-0 text-[11px] text-[var(--muted-foreground)] mt-0.5 whitespace-nowrap">
                {msg.timeAgo}
              </span>
            </div>
          ))}
          {familyEngagement.recentMessages.length === 0 && (
            <p className="text-xs text-[var(--muted-foreground)]">
              No recent messages
            </p>
          )}
        </div>

        <FooterCTA label="View Messages" href="/communications" />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*  Card 3 : Ops Blockers                                             */}
      {/* ------------------------------------------------------------------ */}
      <div className={cardBase}>
        <CardHeader
          icon={Wrench}
          label="Operations"
          badge={
            operationsBlockers && operationsBlockers.criticalWorkOrders > 0 ? (
              <StatusBadge
                text={`${operationsBlockers.criticalWorkOrders} critical`}
                variant="red"
              />
            ) : undefined
          }
        />

        {operationsBlockers ? (
          <div className="flex flex-col gap-1.5 flex-1">
            <p className="text-[13px] text-[var(--foreground)]">
              <span className="font-semibold">
                {operationsBlockers.openWorkOrders}
              </span>{" "}
              open work orders
            </p>

            {operationsBlockers.blockedUnits > 0 && (
              <p className="text-[13px] text-amber-600 font-medium">
                {operationsBlockers.blockedUnits} units blocked
              </p>
            )}

            <div className="mt-1 flex flex-col gap-1">
              {operationsBlockers.items.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-[11px]"
                >
                  <span className="text-[var(--foreground)] truncate">
                    {item.unit} &middot; {item.issue}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 ml-2",
                      item.priority === "critical"
                        ? "text-red-600 font-semibold"
                        : "text-[var(--muted-foreground)]"
                    )}
                  >
                    {item.daysPending}d
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-xs text-[var(--muted-foreground)]">
              No blockers
            </p>
          </div>
        )}

        <FooterCTA label="View Operations" href="/property" />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*  Card 4 : Occupancy Snapshot                                       */}
      {/* ------------------------------------------------------------------ */}
      <div className={cardBase}>
        <CardHeader icon={Building2} label="Occupancy" />

        <div className="flex flex-col flex-1">
          {/* Big number */}
          <p className="text-2xl font-bold text-[var(--foreground)] leading-none">
            {occupancyPct}%
          </p>
          <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
            {occupancy.occupied}/{occupancy.total} units
          </p>

          {/* Care level breakdown */}
          <div className="flex items-center gap-2 mt-2">
            <span className="inline-flex items-center gap-1 text-[11px] text-[var(--foreground)]">
              <span className="size-1.5 rounded-full bg-[var(--primary)]" />
              IL {census.il}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-[var(--foreground)]">
              <span className="size-1.5 rounded-full bg-amber-400" />
              AL {census.al}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-[var(--foreground)]">
              <span className="size-1.5 rounded-full bg-red-400" />
              MC {census.mc}
            </span>
          </div>

          {/* Compact trend signal */}
          {trendDirection !== "flat" && (
            <div className="flex items-center gap-1 mt-2">
              {trendDirection === "up" ? (
                <TrendingUp className="size-3 text-[var(--primary)]" />
              ) : (
                <TrendingDown className="size-3 text-red-500" />
              )}
              <span
                className={cn(
                  "text-[11px] font-medium",
                  trendDirection === "up"
                    ? "text-[var(--primary-dark)]"
                    : "text-red-600"
                )}
              >
                {trendDelta > 0 ? "+" : ""}
                {trendDelta}% vs last month
              </span>
            </div>
          )}

          {/* Move-ins / outs */}
          <div className="mt-1.5 space-y-0.5">
            <p className="text-[11px] text-[var(--primary-dark)]">
              {occupancyForecast.moveIns} move-in{occupancyForecast.moveIns !== 1 ? "s" : ""} scheduled
            </p>
            <p className="text-[11px] text-red-500">
              {occupancyForecast.moveOuts} move-out{occupancyForecast.moveOuts !== 1 ? "s" : ""} scheduled
            </p>
          </div>
        </div>

        <FooterCTA label="View Operations" href="/property" />
      </div>
    </div>
  )
}
