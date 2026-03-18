"use client"

import Link from "next/link"
import {
  UserCog,
  ClipboardList,
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
  Check,
  X as XIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

interface StaffingSnapshot {
  shiftName: string
  timeRange: string
  roles: { id: string; role: string; onShift: number; needed: number }[]
  shortSummary: string
}

interface LaborPressure {
  overtimeRiskPct: number
  agencyShifts: number
  uncoveredShifts: number
  laborTrendVsPlan: number
  topPressureArea: string
}

interface MoveInReadiness {
  pendingMoveIns: number
  blockedMoveIns: number
  blockedReasons: {
    id: string
    unit: string
    reason: string
    daysBlocked: number
  }[]
  nextMoveIn: { name: string; unit: string; date: string } | null
  checklist?: {
    roomReady: boolean
    maintenanceComplete: boolean
    paperworkSigned: boolean
    assessmentComplete: boolean
    pharmacyReady: boolean
    familyOrientation: boolean
  }
}

interface Alert {
  id: string
  type: "warning" | "info" | "critical"
  title: string
  description: string
  time: string
}

interface ComplianceRisk {
  totalOverdue: number
  upcomingSurvey: { type: string; expectedDate: string } | null
  riskLevel: "high" | "moderate" | "low"
  items: {
    id: string
    title: string
    dueDate: string
    status: "overdue" | "due-soon"
  }[]
}

export interface PriorityActionRowProps {
  staffingSnapshot: StaffingSnapshot
  laborPressure?: LaborPressure
  moveInReadiness?: MoveInReadiness
  alerts: Alert[]
  complianceRisk?: ComplianceRisk
}

/* -------------------------------------------------------------------------- */
/*  Shared helpers                                                            */
/* -------------------------------------------------------------------------- */

const cardClass =
  "rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--shadow-card)]"

function CardHeader({
  icon: Icon,
  title,
  badge,
}: {
  icon: React.ElementType
  title: string
  badge?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-1.5">
        <Icon className="size-4 text-[var(--muted-foreground)]" />
        <span className="text-sm font-semibold text-[var(--foreground)]">
          {title}
        </span>
      </div>
      {badge}
    </div>
  )
}

function CardCta({ href, label }: { href: string; label: string }) {
  return (
    <div className="mt-3 pt-2 border-t border-[var(--border)]">
      <Link
        href={href}
        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:text-[var(--primary-dark)] transition-colors"
      >
        {label}
        <ArrowRight className="size-3" />
      </Link>
    </div>
  )
}

function StatusBadge({
  label,
  variant,
}: {
  label: string
  variant: "green" | "amber" | "red"
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold leading-tight",
        variant === "green" && "bg-emerald-50 text-emerald-700",
        variant === "amber" && "bg-amber-50 text-amber-700",
        variant === "red" && "bg-red-50 text-red-700"
      )}
    >
      {label}
    </span>
  )
}

function SeverityDot({ type }: { type: "critical" | "warning" | "info" }) {
  return (
    <span
      className={cn(
        "mt-1 size-2 shrink-0 rounded-full",
        type === "critical" && "bg-red-500",
        type === "warning" && "bg-amber-500",
        type === "info" && "bg-blue-500"
      )}
    />
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 1 — Staffing + Labor Pressure                                        */
/* -------------------------------------------------------------------------- */

function StaffingCard({
  data,
  labor,
}: {
  data: StaffingSnapshot
  labor?: LaborPressure
}) {
  const totalShort = data.roles.reduce(
    (acc, r) => acc + Math.max(0, r.needed - r.onShift),
    0
  )
  const isShort = totalShort > 0
  const visibleRoles = data.roles.slice(0, 3)

  return (
    <div className={cardClass}>
      <CardHeader
        icon={UserCog}
        title="Staffing"
        badge={
          isShort ? (
            <StatusBadge label={`Short ${totalShort} staff`} variant="red" />
          ) : (
            <StatusBadge label="Fully Staffed" variant="green" />
          )
        }
      />

      <p className="text-[10px] text-[var(--muted-foreground)] mb-2">
        {data.shiftName} &middot; {data.timeRange}
      </p>

      <ul className="space-y-1">
        {visibleRoles.map((r) => {
          const short = r.onShift < r.needed
          return (
            <li
              key={r.id}
              className="flex items-center justify-between text-xs"
            >
              <span className="text-[var(--foreground)] truncate">
                {r.role}
              </span>
              <span
                className={cn(
                  "font-medium tabular-nums",
                  short
                    ? "text-amber-600"
                    : "text-[var(--muted-foreground)]"
                )}
              >
                {r.onShift}/{r.needed}
              </span>
            </li>
          )
        })}
      </ul>

      {/* Labor pressure strip */}
      {labor && (
        <div className="mt-2 pt-2 border-t border-[var(--border)] space-y-0.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[var(--muted-foreground)]">Labor vs plan</span>
            <span
              className={cn(
                "font-medium tabular-nums",
                labor.laborTrendVsPlan > 5
                  ? "text-red-600"
                  : labor.laborTrendVsPlan > 0
                    ? "text-amber-600"
                    : "text-[var(--muted-foreground)]"
              )}
            >
              +{labor.laborTrendVsPlan}%
            </span>
          </div>
          {labor.agencyShifts > 0 && (
            <p className="text-[11px] text-amber-600">
              {labor.agencyShifts} shifts likely need agency
            </p>
          )}
          {labor.uncoveredShifts > 0 && (
            <p className="text-[11px] text-red-600">
              {labor.uncoveredShifts} shifts uncovered
            </p>
          )}
        </div>
      )}

      <CardCta href="/staff" label="View Schedule" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 2 — Move-In Readiness                                                */
/* -------------------------------------------------------------------------- */

const checklistLabels: { key: string; label: string }[] = [
  { key: "roomReady", label: "Room ready" },
  { key: "maintenanceComplete", label: "Maintenance" },
  { key: "paperworkSigned", label: "Paperwork" },
  { key: "assessmentComplete", label: "Assessment" },
  { key: "pharmacyReady", label: "Pharmacy" },
  { key: "familyOrientation", label: "Family orientation" },
]

function MoveInCard({ data }: { data?: MoveInReadiness }) {
  if (!data) {
    return (
      <div className={cardClass}>
        <CardHeader icon={ClipboardList} title="Move-In Readiness" />
        <p className="text-xs text-[var(--muted-foreground)]">
          No pipeline data
        </p>
        <CardCta href="/referrals" label="View Pipeline" />
      </div>
    )
  }

  const checklist = data.checklist
  const completedCount = checklist
    ? Object.values(checklist).filter(Boolean).length
    : 0
  const totalChecks = checklist ? Object.keys(checklist).length : 0
  const allReady = checklist && completedCount === totalChecks

  return (
    <div className={cardClass}>
      <CardHeader
        icon={ClipboardList}
        title="Move-In Readiness"
        badge={
          data.blockedMoveIns > 0 ? (
            <StatusBadge label={`${data.blockedMoveIns} blocked`} variant="red" />
          ) : allReady ? (
            <StatusBadge label="Ready" variant="green" />
          ) : undefined
        }
      />

      {data.nextMoveIn && (
        <p className="text-[11px] text-[var(--foreground)] mb-2 truncate">
          <span className="font-medium">{data.nextMoveIn.name}</span>
          <span className="text-[var(--muted-foreground)]">
            {" "}&middot; {data.nextMoveIn.unit} &middot; {data.nextMoveIn.date}
          </span>
        </p>
      )}

      {checklist && (
        <ul className="space-y-1">
          {checklistLabels.map(({ key, label }) => {
            const done = checklist[key as keyof typeof checklist]
            return (
              <li
                key={key}
                className="flex items-center gap-1.5 text-[11px]"
              >
                {done ? (
                  <Check className="size-3 text-[var(--primary)] shrink-0" />
                ) : (
                  <XIcon className="size-3 text-red-400 shrink-0" />
                )}
                <span
                  className={cn(
                    done
                      ? "text-[var(--muted-foreground)]"
                      : "text-[var(--foreground)] font-medium"
                  )}
                >
                  {label}
                </span>
              </li>
            )
          })}
        </ul>
      )}

      {!checklist && (
        <div className="flex items-center gap-3 text-xs mb-2">
          <span className="font-medium text-emerald-700">
            {data.pendingMoveIns} pending
          </span>
          {data.blockedMoveIns > 0 && (
            <span className="font-medium text-red-600">
              {data.blockedMoveIns} blocked
            </span>
          )}
        </div>
      )}

      <CardCta href="/referrals" label="View Pipeline" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 3 — Watchlist                                                         */
/* -------------------------------------------------------------------------- */

function AlertsCard({ data }: { data: Alert[] }) {
  const criticalCount = data.filter((a) => a.type === "critical").length
  const visibleAlerts = data.slice(0, 3)

  return (
    <div className={cardClass}>
      <CardHeader
        icon={AlertTriangle}
        title="Watchlist"
        badge={
          criticalCount > 0 ? (
            <StatusBadge label={`${criticalCount} critical`} variant="red" />
          ) : undefined
        }
      />

      {visibleAlerts.length === 0 ? (
        <p className="text-xs text-[var(--muted-foreground)]">
          No active alerts
        </p>
      ) : (
        <ul className="space-y-1.5">
          {visibleAlerts.map((alert) => (
            <li key={alert.id} className="flex items-start gap-2 text-xs">
              <SeverityDot type={alert.type} />
              <div className="min-w-0 flex-1">
                <span className="text-[var(--foreground)] truncate block">
                  {alert.title}
                </span>
                <span className="text-[10px] text-[var(--muted-foreground)]">
                  {alert.time}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      <CardCta href="/clinical" label="View Clinical" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 4 — Compliance Risk                                                  */
/* -------------------------------------------------------------------------- */

function ComplianceCard({ data }: { data?: ComplianceRisk }) {
  if (!data) {
    return (
      <div className={cardClass}>
        <CardHeader icon={ShieldCheck} title="Compliance" />
        <p className="text-xs text-[var(--muted-foreground)]">
          No compliance data
        </p>
        <CardCta href="/compliance" label="View Compliance" />
      </div>
    )
  }

  const riskVariant: "red" | "amber" | "green" =
    data.riskLevel === "high"
      ? "red"
      : data.riskLevel === "moderate"
        ? "amber"
        : "green"

  const visibleItems = data.items.slice(0, 2)

  return (
    <div className={cardClass}>
      <CardHeader
        icon={ShieldCheck}
        title="Compliance"
        badge={
          <StatusBadge
            label={data.riskLevel.charAt(0).toUpperCase() + data.riskLevel.slice(1)}
            variant={riskVariant}
          />
        }
      />

      <p className="text-xs font-medium text-red-600 mb-2">
        {data.totalOverdue} overdue
      </p>

      {visibleItems.length > 0 && (
        <ul className="space-y-1 mb-2">
          {visibleItems.map((item) => (
            <li key={item.id} className="flex items-start gap-2 text-xs">
              <span
                className={cn(
                  "mt-1 size-2 shrink-0 rounded-full",
                  item.status === "overdue" ? "bg-red-500" : "bg-amber-500"
                )}
              />
              <div className="min-w-0 flex-1">
                <span className="text-[var(--foreground)] truncate block">
                  {item.title}
                </span>
                <span className="text-[10px] text-[var(--muted-foreground)]">
                  {item.dueDate}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {data.upcomingSurvey && (
        <p className="text-[10px] text-[var(--muted-foreground)] truncate">
          Survey: {data.upcomingSurvey.type} &mdash;{" "}
          {data.upcomingSurvey.expectedDate}
        </p>
      )}

      <CardCta href="/compliance" label="View Compliance" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Main Export                                                               */
/* -------------------------------------------------------------------------- */

export function PriorityActionRow({
  staffingSnapshot,
  laborPressure,
  moveInReadiness,
  alerts,
  complianceRisk,
}: PriorityActionRowProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StaffingCard data={staffingSnapshot} labor={laborPressure} />
      <MoveInCard data={moveInReadiness} />
      <AlertsCard data={alerts} />
      <ComplianceCard data={complianceRisk} />
    </div>
  )
}
