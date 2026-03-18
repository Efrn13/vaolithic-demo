"use client"

import Link from "next/link"
import {
  ShieldAlert,
  Pill,
  ClipboardCheck,
  FileWarning,
  ArrowRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

interface ClinicalPriorityRowProps {
  highRiskResidents: {
    items: {
      id: string
      residentId: string
      name: string
      room: string
      riskReason: string
      tags: string[]
      severity: "critical" | "elevated"
    }[]
  }
  medWatch: {
    expiringMeds: number
    missedPasses: number
    pendingPharmacy: number
    residentsAffected: number
    items: {
      id: string
      description: string
      urgency: "high" | "medium"
    }[]
  }
  assessmentsDue: {
    totalOverdue: number
    dueToday: number
    dueSoon: number
    items: {
      id: string
      residentName: string
      room: string
      assessmentType: string
      dueDate: string
      status: "overdue" | "due-today" | "due-soon"
    }[]
  }
  documentationRisk: {
    unsignedOrders: number
    overdueCarePlans: number
    missingDocumentation: number
    items: {
      id: string
      description: string
      severity: "high" | "medium"
      dueDate: string
    }[]
  }
}

/* -------------------------------------------------------------------------- */
/*  Shared helpers                                                            */
/* -------------------------------------------------------------------------- */

const cardBase =
  "rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--shadow-card)] flex flex-col"

function CardHeader({
  icon: Icon,
  label,
  iconClass,
  badge,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  iconClass?: string
  badge?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-1.5">
        <Icon className={cn("size-4", iconClass ?? "text-[var(--primary)]")} />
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
        className="inline-flex items-center gap-0.5 text-xs font-medium text-[var(--primary)] hover:text-[var(--primary-dark)] transition-colors"
      >
        {label}
        <ArrowRight className="size-3" />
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

/** Map common risk tags to pill colour schemes */
function tagColor(tag: string) {
  const t = tag.toLowerCase()
  if (t.includes("fall") || t.includes("incident"))
    return "bg-red-50 text-red-700"
  if (
    t.includes("watch") ||
    t.includes("change") ||
    t.includes("decline")
  )
    return "bg-amber-50 text-amber-700"
  if (
    t.includes("new") ||
    t.includes("monitor") ||
    t.includes("admit")
  )
    return "bg-blue-50 text-blue-700"
  return "bg-gray-100 text-gray-600"
}

/* -------------------------------------------------------------------------- */
/*  Card 1 -- High-Risk Residents                                            */
/* -------------------------------------------------------------------------- */

function HighRiskResidentsCard({
  data,
}: {
  data: ClinicalPriorityRowProps["highRiskResidents"]
}) {
  const criticalCount = data.items.filter(
    (i) => i.severity === "critical"
  ).length
  const visible = data.items.slice(0, 3)

  return (
    <div className={cardBase}>
      <CardHeader
        icon={ShieldAlert}
        label="High-Risk Residents"
        iconClass="text-red-500"
        badge={
          criticalCount > 0 ? (
            <StatusBadge text={`${criticalCount} critical`} variant="red" />
          ) : undefined
        }
      />

      <div className="flex flex-col gap-2 flex-1">
        {visible.length === 0 && (
          <p className="text-xs text-[var(--muted-foreground)]">
            No high-risk residents
          </p>
        )}

        {visible.map((item) => (
          <div key={item.id} className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1 text-[13px] leading-snug">
              <Link
                href={`/residents/${item.residentId}`}
                className="font-semibold text-[var(--primary)] hover:underline truncate"
              >
                {item.name}
              </Link>
              <span className="text-[var(--muted-foreground)] shrink-0">
                &middot; {item.room}
              </span>
            </div>

            <p className="text-[11px] text-[var(--muted-foreground)] leading-snug truncate">
              {item.riskReason}
            </p>

            {item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-0.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className={cn(
                      "rounded-full px-1.5 py-px text-[10px] font-medium leading-tight",
                      tagColor(tag)
                    )}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <FooterCTA label="View Residents" href="/residents" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 2 -- Med Watch                                                       */
/* -------------------------------------------------------------------------- */

function MedWatchCard({
  data,
}: {
  data: ClinicalPriorityRowProps["medWatch"]
}) {
  const visible = data.items.slice(0, 3)

  return (
    <div className={cardBase}>
      <CardHeader
        icon={Pill}
        label="Med Watch"
        badge={
          data.expiringMeds > 0 ? (
            <StatusBadge
              text={`${data.expiringMeds} expiring`}
              variant="amber"
            />
          ) : undefined
        }
      />

      {/* Compact 3-stat summary */}
      <div className="flex items-center gap-3 mb-2">
        <div className="text-center">
          <p className="text-sm font-bold text-[var(--foreground)] leading-none">
            {data.expiringMeds}
          </p>
          <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">
            Expiring
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-[var(--foreground)] leading-none">
            {data.missedPasses}
          </p>
          <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">
            Missed
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-[var(--foreground)] leading-none">
            {data.pendingPharmacy}
          </p>
          <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">
            Pending
          </p>
        </div>
      </div>

      {/* Item list */}
      <div className="flex flex-col gap-1.5 flex-1">
        {visible.length === 0 && (
          <p className="text-xs text-[var(--muted-foreground)]">
            No med alerts
          </p>
        )}

        {visible.map((item) => (
          <div key={item.id} className="flex items-start gap-2 text-[13px]">
            <span
              className={cn(
                "mt-[5px] size-2 shrink-0 rounded-full",
                item.urgency === "high" ? "bg-red-500" : "bg-amber-400"
              )}
            />
            <span className="text-[var(--foreground)] leading-snug truncate">
              {item.description}
            </span>
          </div>
        ))}
      </div>

      <FooterCTA label="View eMAR" href="/clinical/emar" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 3 -- Assessments Due                                                 */
/* -------------------------------------------------------------------------- */

function AssessmentsDueCard({
  data,
}: {
  data: ClinicalPriorityRowProps["assessmentsDue"]
}) {
  const visible = data.items.slice(0, 3)

  return (
    <div className={cardBase}>
      <CardHeader
        icon={ClipboardCheck}
        label="Assessments"
        badge={
          data.totalOverdue > 0 ? (
            <StatusBadge
              text={`${data.totalOverdue} overdue`}
              variant="red"
            />
          ) : undefined
        }
      />

      {/* Compact summary */}
      <div className="flex items-center gap-3 mb-2">
        <div className="text-center">
          <p className="text-sm font-bold text-red-600 leading-none">
            {data.totalOverdue}
          </p>
          <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">
            Overdue
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-amber-600 leading-none">
            {data.dueToday}
          </p>
          <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">
            Today
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-[var(--muted-foreground)] leading-none">
            {data.dueSoon}
          </p>
          <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">
            Soon
          </p>
        </div>
      </div>

      {/* Item list */}
      <div className="flex flex-col gap-1.5 flex-1">
        {visible.length === 0 && (
          <p className="text-xs text-[var(--muted-foreground)]">
            No pending assessments
          </p>
        )}

        {visible.map((item) => (
          <div key={item.id} className="flex items-start gap-2">
            <span
              className={cn(
                "mt-[5px] size-2 shrink-0 rounded-full",
                item.status === "overdue" && "bg-red-500",
                item.status === "due-today" && "bg-amber-400",
                item.status === "due-soon" && "bg-gray-300"
              )}
            />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] text-[var(--foreground)] leading-snug truncate">
                <span className="font-semibold">{item.residentName}</span>
                <span className="text-[var(--muted-foreground)]">
                  {" "}&middot; {item.room}
                </span>
              </p>
              <p className="text-[11px] text-[var(--muted-foreground)] truncate">
                {item.assessmentType} &middot; {item.dueDate}
              </p>
            </div>
          </div>
        ))}
      </div>

      <FooterCTA label="View Assessments" href="/clinical/assessments" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Card 4 -- Documentation Risk                                             */
/* -------------------------------------------------------------------------- */

function DocumentationRiskCard({
  data,
}: {
  data: ClinicalPriorityRowProps["documentationRisk"]
}) {
  const totalGaps =
    data.unsignedOrders + data.overdueCarePlans + data.missingDocumentation
  const visible = data.items.slice(0, 3)

  return (
    <div className={cardBase}>
      <CardHeader
        icon={FileWarning}
        label="Documentation"
        iconClass="text-amber-500"
        badge={
          totalGaps > 0 ? (
            <StatusBadge text={`${totalGaps} gaps`} variant="amber" />
          ) : undefined
        }
      />

      {/* Labeled number summary */}
      <div className="flex items-center gap-3 mb-2">
        <div className="text-center">
          <p className="text-sm font-bold text-[var(--foreground)] leading-none">
            {data.unsignedOrders}
          </p>
          <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">
            Unsigned
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-[var(--foreground)] leading-none">
            {data.overdueCarePlans}
          </p>
          <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">
            Overdue CP
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-[var(--foreground)] leading-none">
            {data.missingDocumentation}
          </p>
          <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">
            Missing
          </p>
        </div>
      </div>

      {/* Item list */}
      <div className="flex flex-col gap-1.5 flex-1">
        {visible.length === 0 && (
          <p className="text-xs text-[var(--muted-foreground)]">
            No documentation issues
          </p>
        )}

        {visible.map((item) => (
          <div key={item.id} className="flex items-start gap-2">
            <span
              className={cn(
                "mt-[5px] size-2 shrink-0 rounded-full",
                item.severity === "high" ? "bg-red-500" : "bg-amber-400"
              )}
            />
            <div className="min-w-0 flex-1">
              <span className="text-[13px] text-[var(--foreground)] leading-snug truncate block">
                {item.description}
              </span>
              <span className="text-[10px] text-[var(--muted-foreground)]">
                {item.dueDate}
              </span>
            </div>
          </div>
        ))}
      </div>

      <FooterCTA label="View Clinical" href="/clinical" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Main Export                                                               */
/* -------------------------------------------------------------------------- */

export function ClinicalPriorityRow({
  highRiskResidents,
  medWatch,
  assessmentsDue,
  documentationRisk,
}: ClinicalPriorityRowProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <HighRiskResidentsCard data={highRiskResidents} />
      <MedWatchCard data={medWatch} />
      <AssessmentsDueCard data={assessmentsDue} />
      <DocumentationRiskCard data={documentationRisk} />
    </div>
  )
}
