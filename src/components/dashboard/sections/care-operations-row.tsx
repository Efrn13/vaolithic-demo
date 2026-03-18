"use client"

import Link from "next/link"
import {
  AlertTriangle,
  FileText,
  Users,
  Heart,
  ArrowRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

interface CareOperationsRowProps {
  incidentFollowUp: {
    openIncidents: number
    pendingFollowUp: number
    items: {
      id: string
      residentName: string
      room: string
      incidentType: string
      status: string
      daysOpen: number
    }[]
  }
  physicianOrders: {
    pendingSignatures: number
    expiringOrders: number
    newRecommendations: number
    items: {
      id: string
      description: string
      residentName: string
      urgency: "high" | "medium" | "routine"
    }[]
  }
  staffingByAcuity: {
    summary: string
    concernAreas: {
      id: string
      area: string
      issue: string
      severity: "high" | "medium"
    }[]
    nurseToResidentRatio: string
  }
  familyClinicalFollowUp: {
    pendingFollowUps: number
    items: {
      id: string
      familyMember: string
      residentName: string
      room: string
      reason: string
      timeAgo: string
    }[]
  }
}

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

const cardBase =
  "rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--shadow-card)] flex flex-col"

function CardHeader({
  icon: Icon,
  label,
  iconClassName,
  badge,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  iconClassName?: string
  badge?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-1.5">
        <Icon className={cn("size-4", iconClassName ?? "text-[var(--primary)]")} />
        <span className="text-sm font-semibold text-[var(--foreground)]">
          {label}
        </span>
      </div>
      {badge}
    </div>
  )
}

function FooterCTA({ label, href }: { label: string; href: string }) {
  return (
    <div className="mt-auto pt-3 border-t border-[var(--border)]">
      <Link
        href={href}
        className="flex items-center gap-0.5 text-xs font-medium text-[var(--primary)] hover:text-[var(--primary-dark)] transition-colors"
      >
        {label} <ArrowRight className="size-3" />
      </Link>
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
/*  Card 1 : Incident Follow-Up                                              */
/* -------------------------------------------------------------------------- */

function IncidentCard({
  data,
}: {
  data: CareOperationsRowProps["incidentFollowUp"]
}) {
  const visibleItems = data.items.slice(0, 3)

  return (
    <div className={cardBase}>
      <CardHeader
        icon={AlertTriangle}
        label="Incidents"
        iconClassName="text-red-500"
        badge={
          data.pendingFollowUp > 0 ? (
            <StatusBadge text={`${data.pendingFollowUp} open`} variant="red" />
          ) : undefined
        }
      />

      <div className="flex flex-col gap-1.5 flex-1">
        {visibleItems.length === 0 ? (
          <p className="text-xs text-[var(--muted-foreground)]">
            No open incidents
          </p>
        ) : (
          visibleItems.map((item) => {
            const isUrgent = item.daysOpen > 1
            return (
              <div key={item.id} className="flex items-start gap-2">
                <span
                  className={cn(
                    "mt-[5px] size-2 shrink-0 rounded-full",
                    isUrgent ? "bg-red-500" : "bg-amber-400"
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] text-[var(--foreground)] leading-snug truncate">
                    {item.residentName}
                    <span className="text-[var(--muted-foreground)]">
                      {" "}&middot; {item.room}
                    </span>
                  </p>
                  <p className="text-[11px] text-[var(--muted-foreground)] truncate">
                    {item.incidentType} &middot; {item.status}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 text-[11px] font-medium mt-0.5 whitespace-nowrap",
                    isUrgent ? "text-red-600" : "text-amber-600"
                  )}
                >
                  {item.daysOpen}d
                </span>
              </div>
            )
          })
        )}
      </div>

      <FooterCTA label="View Incidents" href="/clinical" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 2 : Physician Orders                                                */
/* -------------------------------------------------------------------------- */

function PhysicianOrdersCard({
  data,
}: {
  data: CareOperationsRowProps["physicianOrders"]
}) {
  const visibleItems = data.items.slice(0, 3)

  const urgencyDot: Record<"high" | "medium" | "routine", string> = {
    high: "bg-red-500",
    medium: "bg-amber-400",
    routine: "bg-[var(--primary)]",
  }

  return (
    <div className={cardBase}>
      <CardHeader
        icon={FileText}
        label="Physician Orders"
        badge={
          data.pendingSignatures > 0 ? (
            <StatusBadge
              text={`${data.pendingSignatures} pending`}
              variant="amber"
            />
          ) : undefined
        }
      />

      {/* Summary row */}
      <div className="flex items-center gap-3 text-[11px] text-[var(--muted-foreground)] mb-2">
        <span>
          <span className="font-semibold text-[var(--foreground)]">
            {data.pendingSignatures}
          </span>{" "}
          signatures
        </span>
        <span>
          <span className="font-semibold text-[var(--foreground)]">
            {data.expiringOrders}
          </span>{" "}
          expiring
        </span>
        <span>
          <span className="font-semibold text-[var(--foreground)]">
            {data.newRecommendations}
          </span>{" "}
          new
        </span>
      </div>

      <div className="flex flex-col gap-1.5 flex-1">
        {visibleItems.length === 0 ? (
          <p className="text-xs text-[var(--muted-foreground)]">
            No pending orders
          </p>
        ) : (
          visibleItems.map((item) => (
            <div key={item.id} className="flex items-start gap-2">
              <span
                className={cn(
                  "mt-[5px] size-2 shrink-0 rounded-full",
                  urgencyDot[item.urgency]
                )}
              />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-[var(--foreground)] leading-snug truncate">
                  {item.description}
                </p>
                <p className="text-[11px] text-[var(--muted-foreground)] truncate">
                  {item.residentName}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      <FooterCTA label="View Orders" href="/clinical/physician-orders" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 3 : Staffing by Acuity                                              */
/* -------------------------------------------------------------------------- */

function StaffingByAcuityCard({
  data,
}: {
  data: CareOperationsRowProps["staffingByAcuity"]
}) {
  return (
    <div className={cardBase}>
      <CardHeader icon={Users} label="Staffing / Acuity" />

      <div className="flex flex-col gap-2 flex-1">
        {/* Summary statement */}
        <p className="text-[13px] font-medium text-[var(--foreground)] leading-snug">
          {data.summary}
        </p>

        {/* Nurse-to-resident ratio */}
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-[var(--muted-foreground)]">
            Nurse-to-resident
          </span>
          <span className="font-semibold text-[var(--foreground)] tabular-nums">
            {data.nurseToResidentRatio}
          </span>
        </div>

        {/* Concern areas */}
        {data.concernAreas.length > 0 && (
          <div className="flex flex-col gap-1">
            {data.concernAreas.map((concern) => (
              <div key={concern.id} className="flex items-start gap-2">
                <span
                  className={cn(
                    "mt-[5px] size-2 shrink-0 rounded-full",
                    concern.severity === "high"
                      ? "bg-red-500"
                      : "bg-amber-400"
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] text-[var(--foreground)] leading-snug truncate">
                    {concern.area}
                  </p>
                  <p className="text-[11px] text-[var(--muted-foreground)] truncate">
                    {concern.issue}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <FooterCTA label="View Staffing" href="/staff" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 4 : Family / Clinical Follow-Up                                     */
/* -------------------------------------------------------------------------- */

function FamilyFollowUpCard({
  data,
}: {
  data: CareOperationsRowProps["familyClinicalFollowUp"]
}) {
  const visibleItems = data.items.slice(0, 3)

  return (
    <div className={cardBase}>
      <CardHeader
        icon={Heart}
        label="Family Follow-Up"
        badge={
          data.pendingFollowUps > 0 ? (
            <StatusBadge
              text={`${data.pendingFollowUps} pending`}
              variant="amber"
            />
          ) : undefined
        }
      />

      <div className="flex flex-col gap-2.5 flex-1">
        {visibleItems.length === 0 ? (
          <p className="text-xs text-[var(--muted-foreground)]">
            No pending follow-ups
          </p>
        ) : (
          visibleItems.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-2"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-[var(--foreground)] leading-snug truncate">
                  <span className="font-semibold">{item.familyMember}</span>
                  <span className="text-[var(--muted-foreground)]">
                    {" "}
                    re: {item.residentName}
                  </span>
                </p>
                <p className="text-[11px] text-[var(--muted-foreground)] truncate">
                  {item.reason}
                </p>
              </div>
              <span className="shrink-0 text-[11px] text-[var(--muted-foreground)] mt-0.5 whitespace-nowrap">
                {item.timeAgo}
              </span>
            </div>
          ))
        )}
      </div>

      <FooterCTA label="View Messages" href="/communications" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Main Export                                                               */
/* -------------------------------------------------------------------------- */

export function CareOperationsRow({
  incidentFollowUp,
  physicianOrders,
  staffingByAcuity,
  familyClinicalFollowUp,
}: CareOperationsRowProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <IncidentCard data={incidentFollowUp} />
      <PhysicianOrdersCard data={physicianOrders} />
      <StaffingByAcuityCard data={staffingByAcuity} />
      <FamilyFollowUpCard data={familyClinicalFollowUp} />
    </div>
  )
}
