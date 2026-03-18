"use client"

import Link from "next/link"
import { useState } from "react"
import {
  ClipboardList,
  TrendingDown,
  ArrowUpDown,
  Activity,
  ArrowRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

interface ClinicalContextRowProps {
  carePlans: {
    overdueReviews: number
    pendingUpdates: number
    items: {
      id: string
      residentName: string
      room: string
      reason: string
      dueDate: string
    }[]
  }
  declineWatch: {
    items: {
      id: string
      residentName: string
      room: string
      reason: string
      status: "returned" | "declining" | "monitoring"
      daysSince: number
    }[]
  }
  clinicalHandoff: {
    shiftName: string
    preparedBy: string
    items: { id: string; color: string; text: string }[]
  }
  censusMix: {
    total: number
    byLevel: { level: string; count: number; pct: number }[]
    highAcuity: number
    avgAcuityScore: number
  }
}

/* -------------------------------------------------------------------------- */
/*  Shared helpers                                                            */
/* -------------------------------------------------------------------------- */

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
  iconClassName,
  muted = false,
  badge,
}: {
  icon: React.ElementType
  label: string
  iconClassName?: string
  muted?: boolean
  badge?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-1.5">
        <Icon
          className={cn(
            "size-4",
            iconClassName ??
              (muted
                ? "text-[var(--muted-foreground)]"
                : "text-[var(--primary)]")
          )}
        />
        <span
          className={cn(
            "text-sm font-semibold",
            muted
              ? "text-[var(--muted-foreground)]"
              : "text-[var(--foreground)]"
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

/* -------------------------------------------------------------------------- */
/*  Status helpers                                                            */
/* -------------------------------------------------------------------------- */

const statusStyles: Record<
  "returned" | "declining" | "monitoring",
  string
> = {
  returned: "bg-blue-50 text-blue-700",
  declining: "bg-red-50 text-red-700",
  monitoring: "bg-amber-50 text-amber-700",
}

const statusLabels: Record<
  "returned" | "declining" | "monitoring",
  string
> = {
  returned: "Returned",
  declining: "Declining",
  monitoring: "Monitoring",
}

const levelDotColors = [
  "bg-[var(--primary)]",
  "bg-amber-400",
  "bg-red-400",
]

/* -------------------------------------------------------------------------- */
/*  Card 1: Care Plans                                                        */
/* -------------------------------------------------------------------------- */

function CarePlansCard({
  carePlans,
}: {
  carePlans: ClinicalContextRowProps["carePlans"]
}) {
  const visibleItems = carePlans.items.slice(0, 3)
  const [renderTimestamp] = useState(() => Date.now())

  return (
    <CardShell>
      <CardHeader
        icon={ClipboardList}
        label="Care Plans"
        badge={
          carePlans.overdueReviews > 0 ? (
            <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold leading-none bg-red-100 text-red-700">
              {carePlans.overdueReviews} overdue
            </span>
          ) : undefined
        }
      />

      {/* Summary counts */}
      <div className="flex items-center gap-3 mb-2">
        <span className="text-[13px] text-[var(--foreground)]">
          <span className="font-semibold">{carePlans.overdueReviews}</span>{" "}
          overdue reviews
        </span>
        <span className="text-[13px] text-[var(--muted-foreground)]">
          <span className="font-semibold">{carePlans.pendingUpdates}</span>{" "}
          pending
        </span>
      </div>

      {/* Item list */}
      <div className="space-y-1.5 flex-1">
        {visibleItems.map((item) => {
          const isOverdue =
            new Date(item.dueDate).getTime() < renderTimestamp

          return (
            <div
              key={item.id}
              className="flex items-start justify-between gap-2"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-[var(--foreground)] leading-snug truncate">
                  {item.residentName}
                  <span className="text-[var(--muted-foreground)]">
                    {" "}
                    &middot; {item.room}
                  </span>
                </p>
                <p className="text-[11px] text-[var(--muted-foreground)] truncate">
                  {item.reason}
                </p>
              </div>
              <span
                className={cn(
                  "shrink-0 text-[11px] mt-0.5 whitespace-nowrap",
                  isOverdue
                    ? "text-red-600 font-semibold"
                    : "text-[var(--muted-foreground)]"
                )}
              >
                {item.dueDate}
              </span>
            </div>
          )
        })}
      </div>

      <CardFooterCTA label="View Care Plans" href="/clinical/care-plans" />
    </CardShell>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 2: Decline Watch                                                     */
/* -------------------------------------------------------------------------- */

function DeclineWatchCard({
  declineWatch,
}: {
  declineWatch: ClinicalContextRowProps["declineWatch"]
}) {
  const visibleItems = declineWatch.items.slice(0, 3)

  return (
    <CardShell>
      <CardHeader
        icon={TrendingDown}
        label="Decline Watch"
        iconClassName="text-amber-500"
      />

      {visibleItems.length > 0 ? (
        <div className="space-y-2 flex-1">
          {visibleItems.map((item) => (
            <div key={item.id} className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-[var(--foreground)] leading-snug truncate">
                  {item.residentName}
                  <span className="text-[var(--muted-foreground)]">
                    {" "}
                    &middot; {item.room}
                  </span>
                </p>
                <p className="text-[11px] text-[var(--muted-foreground)] truncate">
                  {item.reason}
                </p>
              </div>

              <div className="shrink-0 flex flex-col items-end gap-0.5 mt-0.5">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold leading-none",
                    statusStyles[item.status]
                  )}
                >
                  {statusLabels[item.status]}
                </span>
                <span className="text-[10px] text-[var(--muted-foreground)]">
                  {item.daysSince}d ago
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex items-center py-4">
          <span className="text-[13px] text-[var(--muted-foreground)]">
            No residents on decline watch
          </span>
        </div>
      )}

      <CardFooterCTA label="View Residents" href="/residents" />
    </CardShell>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 3: Shift Handoff                                                     */
/* -------------------------------------------------------------------------- */

function ShiftHandoffCard({
  clinicalHandoff,
}: {
  clinicalHandoff: ClinicalContextRowProps["clinicalHandoff"]
}) {
  const visibleItems = clinicalHandoff.items.slice(0, 4)

  return (
    <CardShell>
      <CardHeader
        icon={ArrowUpDown}
        label="Shift Handoff"
        iconClassName="text-[var(--muted-foreground)]"
      />

      {/* Shift label */}
      <span className="text-[11px] font-medium text-[var(--muted-foreground)] mb-1.5">
        {clinicalHandoff.shiftName}
      </span>

      {/* Items */}
      <div className="space-y-1.5 flex-1">
        {visibleItems.map((item) => (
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

      {/* Prepared by */}
      <p className="text-[10px] text-[var(--muted-foreground)] mt-2">
        Prepared by {clinicalHandoff.preparedBy}
      </p>

      <CardFooterCTA label="View Full Handoff" href="/staff" />
    </CardShell>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 4: Census / Care Mix                                                 */
/* -------------------------------------------------------------------------- */

function CensusMixCard({
  censusMix,
}: {
  censusMix: ClinicalContextRowProps["censusMix"]
}) {
  return (
    <CardShell>
      <CardHeader
        icon={Activity}
        label="Census / Care Mix"
        muted
      />

      {/* Big number */}
      <p className="text-2xl font-bold text-[var(--foreground)] leading-none">
        {censusMix.total}
      </p>
      <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5">
        total residents
      </p>

      {/* Care level breakdown */}
      <div className="flex flex-wrap items-center gap-2 mt-2">
        {censusMix.byLevel.map((lvl, i) => (
          <span
            key={lvl.level}
            className="inline-flex items-center gap-1 text-[11px] text-[var(--foreground)]"
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                levelDotColors[i] ?? "bg-gray-400"
              )}
            />
            {lvl.level} {lvl.count}
            <span className="text-[var(--muted-foreground)]">
              ({lvl.pct}%)
            </span>
          </span>
        ))}
      </div>

      {/* Secondary stats */}
      <div className="mt-2 space-y-0.5 flex-1">
        <p className="text-[11px] text-[var(--foreground)]">
          <span className="font-semibold">{censusMix.highAcuity}</span>{" "}
          <span className="text-[var(--muted-foreground)]">high acuity</span>
        </p>
        <p className="text-[11px] text-[var(--foreground)]">
          <span className="font-semibold">{censusMix.avgAcuityScore}</span>{" "}
          <span className="text-[var(--muted-foreground)]">
            avg acuity score
          </span>
        </p>
      </div>

      <CardFooterCTA label="View Residents" href="/residents" muted />
    </CardShell>
  )
}

/* -------------------------------------------------------------------------- */
/*  Main Export                                                                */
/* -------------------------------------------------------------------------- */

export function ClinicalContextRow({
  carePlans,
  declineWatch,
  clinicalHandoff,
  censusMix,
}: ClinicalContextRowProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <CarePlansCard carePlans={carePlans} />
      <DeclineWatchCard declineWatch={declineWatch} />
      <ShiftHandoffCard clinicalHandoff={clinicalHandoff} />
      <CensusMixCard censusMix={censusMix} />
    </div>
  )
}
