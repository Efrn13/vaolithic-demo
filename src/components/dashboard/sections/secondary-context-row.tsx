"use client"

import Link from "next/link"
import {
  Calendar,
  ArrowUpDown,
  Layers,
  DollarSign,
  ArrowRight,
  AlertTriangle,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SecondaryContextRowProps {
  todaySchedule: {
    events: {
      id: string
      time: string
      title: string
      completed: boolean
      isNext?: boolean
    }[]
  }
  shiftHandoff: {
    shiftName: string
    timeRange: string
    date: string
    items: { id: string; color: string; text: string }[]
    preparedBy: string
  }
  recentAdmissions: {
    id: string
    name: string
    unit: string
    careLevel: string
    date: string
  }[]
  moveOuts?: {
    items: {
      id: string
      name: string
      unit: string
      careLevel: string
      date: string
      reason: string
    }[]
  }
  crossDeptEscalations?: {
    items: {
      id: string
      title: string
      departments: string[]
      daysPending: number
      severity: "high" | "medium"
    }[]
  }
  revenueAtRisk?: {
    totalAtRisk: number
    items: {
      id: string
      description: string
      amount: number
      category: "move-in-delay" | "billing-gap" | "service-pending"
    }[]
  }
}

const fmt = (n: number) =>
  n >= 1000 ? "$" + (n / 1000).toFixed(1) + "k" : "$" + n

function CardShell({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--shadow-card)] flex flex-col",
        className
      )}
    >
      {children}
    </div>
  )
}

function CardHeader({
  icon: Icon,
  label,
  muted = false,
  badge,
}: {
  icon: React.ElementType
  label: string
  muted?: boolean
  badge?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-1.5">
        <Icon
          className={cn(
            "size-4",
            muted ? "text-[var(--muted-foreground)]" : "text-[var(--primary)]"
          )}
        />
        <span
          className={cn(
            "text-sm font-semibold",
            muted ? "text-[var(--muted-foreground)]" : "text-[var(--foreground)]"
          )}
        >
          {label}
        </span>
      </div>
      {badge}
    </div>
  )
}

function CardFooterCTA({
  label,
  href,
  muted = false,
}: {
  label: string
  href?: string
  muted?: boolean
}) {
  const classes = cn(
    "mt-auto pt-3 text-xs font-medium flex items-center gap-1 transition-colors",
    muted
      ? "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
      : "text-[var(--primary)] hover:text-[var(--primary-dark)]"
  )

  if (href) {
    return (
      <Link href={href} className={classes}>
        {label}
        <ArrowRight className="size-3" />
      </Link>
    )
  }

  return (
    <button type="button" className={classes}>
      {label}
      <ArrowRight className="size-3" />
    </button>
  )
}

/* ------------------------------------------------------------------ */
/*  Card 1: Schedule & Handoffs                                       */
/* ------------------------------------------------------------------ */
function ScheduleCard({
  todaySchedule,
  shiftHandoff,
}: Pick<SecondaryContextRowProps, "todaySchedule" | "shiftHandoff">) {
  const upcoming = todaySchedule.events
    .filter((e) => !e.completed)
    .slice(0, 3)

  const handoffItems = shiftHandoff.items.slice(0, 2)

  return (
    <CardShell>
      <CardHeader icon={Calendar} label="Schedule" />

      {/* Upcoming events */}
      <div className="space-y-1.5">
        {upcoming.map((evt) => (
          <div key={evt.id} className="flex items-start gap-2">
            {/* Green dot for isNext */}
            <span
              className={cn(
                "mt-[5px] size-1.5 shrink-0 rounded-full",
                evt.isNext ? "bg-[var(--primary)]" : "bg-transparent"
              )}
            />
            <div className="min-w-0">
              <span className="text-[11px] font-medium text-[var(--muted-foreground)]">
                {evt.time}
              </span>
              <p className="text-[13px] text-[var(--foreground)] truncate leading-tight">
                {evt.title}
              </p>
            </div>
          </div>
        ))}
        {upcoming.length === 0 && (
          <p className="text-[11px] text-[var(--muted-foreground)]">
            No upcoming events
          </p>
        )}
      </div>

      {/* Divider */}
      <div className="my-3 border-t border-[var(--border)]" />

      {/* Last Shift Handoff (condensed) */}
      <div>
        <span className="text-[11px] font-medium text-[var(--muted-foreground)]">
          {shiftHandoff.shiftName}
        </span>
        <div className="mt-1 space-y-1">
          {handoffItems.map((item) => (
            <div key={item.id} className="flex items-center gap-1.5">
              <span
                className="size-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-[11px] text-[var(--foreground)] truncate">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      <CardFooterCTA label="View Schedule" href="/staff" />
    </CardShell>
  )
}

/* ------------------------------------------------------------------ */
/*  Card 2: Move-ins & Move-outs                                      */
/* ------------------------------------------------------------------ */
function TransitionsCard({
  recentAdmissions,
  moveOuts,
}: Pick<SecondaryContextRowProps, "recentAdmissions" | "moveOuts">) {
  const moveIns = recentAdmissions.slice(0, 2)
  const departures = moveOuts?.items?.slice(0, 2) ?? []

  return (
    <CardShell>
      <CardHeader icon={ArrowUpDown} label="Transitions" />

      {/* Move-ins */}
      <div>
        <span className="text-[11px] font-semibold uppercase text-[var(--muted-foreground)] tracking-wide">
          Recent Admissions
        </span>
        <div className="mt-1 space-y-1">
          {moveIns.map((a) => (
            <div
              key={a.id}
              className="flex items-baseline justify-between gap-2"
            >
              <span className="text-[13px] text-[var(--foreground)] truncate">
                {a.name}
                <span className="text-[var(--muted-foreground)]">
                  {" "}
                  &middot; {a.unit}
                </span>
              </span>
              <span className="shrink-0 text-[11px] text-[var(--muted-foreground)]">
                {a.date}
              </span>
            </div>
          ))}
          {moveIns.length === 0 && (
            <p className="text-[11px] text-[var(--muted-foreground)]">
              None scheduled
            </p>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="my-3 border-t border-[var(--border)]" />

      {/* Move-outs */}
      <div>
        <span className="text-[11px] font-semibold uppercase text-[var(--muted-foreground)] tracking-wide">
          Departures
        </span>
        <div className="mt-1 space-y-1">
          {departures.length > 0 ? (
            departures.map((d) => (
              <div
                key={d.id}
                className="flex items-baseline justify-between gap-2"
              >
                <span className="text-[13px] text-[var(--foreground)] truncate">
                  {d.name}
                  <span className="text-[var(--muted-foreground)]">
                    {" "}
                    &middot; {d.unit}
                  </span>
                </span>
                <span className="shrink-0 text-[11px] text-[var(--muted-foreground)]">
                  {d.reason}
                </span>
              </div>
            ))
          ) : (
            <p className="text-[11px] text-[var(--muted-foreground)]">
              None scheduled
            </p>
          )}
        </div>
      </div>

      <CardFooterCTA label="View Admissions" href="/referrals" />
    </CardShell>
  )
}

/* ------------------------------------------------------------------ */
/*  Card 3: Cross-Department Escalation Inbox                         */
/* ------------------------------------------------------------------ */
function CrossDeptEscalationsCard({
  crossDeptEscalations,
}: Pick<SecondaryContextRowProps, "crossDeptEscalations">) {
  const items = crossDeptEscalations?.items?.slice(0, 4) ?? []
  const highCount = items.filter((i) => i.severity === "high").length

  return (
    <CardShell>
      <CardHeader
        icon={Layers}
        label="Escalations"
        badge={
          highCount > 0 ? (
            <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold leading-tight bg-red-50 text-red-700">
              {highCount} urgent
            </span>
          ) : undefined
        }
      />

      {items.length > 0 ? (
        <div className="space-y-2 flex-1">
          {items.map((esc) => (
            <div key={esc.id} className="flex items-start gap-2">
              <span
                className={cn(
                  "mt-[5px] size-2 shrink-0 rounded-full",
                  esc.severity === "high" ? "bg-red-500" : "bg-amber-400"
                )}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] text-[var(--foreground)] leading-snug truncate">
                  {esc.title}
                </p>
                <p className="text-[10px] text-[var(--muted-foreground)]">
                  {esc.departments.join(" + ")}
                  {esc.daysPending > 0 && ` · ${esc.daysPending}d open`}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex items-center gap-2 py-4">
          <span className="text-[13px] text-[var(--muted-foreground)]">
            No cross-department escalations
          </span>
        </div>
      )}

      <CardFooterCTA label="View Escalations" href="/clinical" />
    </CardShell>
  )
}

/* ------------------------------------------------------------------ */
/*  Card 4: Revenue At Risk                                           */
/* ------------------------------------------------------------------ */
function RevenueAtRiskCard({
  revenueAtRisk,
}: Pick<SecondaryContextRowProps, "revenueAtRisk">) {
  if (!revenueAtRisk) {
    return (
      <CardShell>
        <CardHeader icon={DollarSign} label="Revenue At Risk" muted />
        <div className="flex-1 flex items-center py-4">
          <span className="text-[13px] text-[var(--muted-foreground)]">
            No revenue at risk
          </span>
        </div>
        <CardFooterCTA label="View Billing" href="/billing" muted />
      </CardShell>
    )
  }

  const visibleItems = revenueAtRisk.items.slice(0, 3)

  return (
    <CardShell>
      <CardHeader
        icon={AlertTriangle}
        label="Revenue At Risk"
        muted
        badge={
          <span className="text-[11px] font-semibold text-red-600 tabular-nums">
            {fmt(revenueAtRisk.totalAtRisk)}
          </span>
        }
      />

      <div className="space-y-1.5 flex-1">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-2"
          >
            <p className="text-[11px] text-[var(--muted-foreground)] leading-snug flex-1 min-w-0 truncate">
              {item.description}
            </p>
            <span className="shrink-0 text-[11px] font-medium text-red-600 tabular-nums">
              {fmt(item.amount)}
            </span>
          </div>
        ))}
      </div>

      <CardFooterCTA label="View Billing" href="/billing" muted />
    </CardShell>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Export                                                        */
/* ------------------------------------------------------------------ */
export function SecondaryContextRow({
  todaySchedule,
  shiftHandoff,
  recentAdmissions,
  moveOuts,
  crossDeptEscalations,
  revenueAtRisk,
}: SecondaryContextRowProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <ScheduleCard
        todaySchedule={todaySchedule}
        shiftHandoff={shiftHandoff}
      />
      <TransitionsCard
        recentAdmissions={recentAdmissions}
        moveOuts={moveOuts}
      />
      <CrossDeptEscalationsCard crossDeptEscalations={crossDeptEscalations} />
      <RevenueAtRiskCard revenueAtRisk={revenueAtRisk} />
    </div>
  )
}
