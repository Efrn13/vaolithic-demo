"use client"

import Link from "next/link"
import {
  AlertTriangle, Sparkles, Wrench, Clock, ShieldAlert,
  DollarSign, ArrowRight, CheckCircle2, XCircle,
  ClipboardCheck, Building2, Hammer, Shield,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getOperationsData } from "@/data/operations"
import type { WorkOrderPriority, WorkOrderStatus } from "@/data/operations"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { cn } from "@/lib/utils"

/* --- Severity dot ------------------------------------------------------- */
function SeverityDot({ level }: { level: string }) {
  const bg =
    level === "critical" ? "bg-red-500"
      : level === "high" ? "bg-amber-400"
        : level === "medium" ? "bg-blue-400"
          : "bg-emerald-500"
  return <span className={cn("mt-[5px] inline-block size-1.5 shrink-0 rounded-full", bg)} />
}

/* --- Stat chip ---------------------------------------------------------- */
function StatChip({
  icon: Icon,
  count,
  label,
  tone,
}: {
  icon: React.ElementType
  count: number | string
  label: string
  tone: "red" | "amber" | "muted"
}) {
  const countColor =
    tone === "red" && count !== 0
      ? "text-red-600 dark:text-red-400"
      : tone === "amber" && count !== 0
        ? "text-amber-600 dark:text-amber-400"
        : "text-[var(--muted-foreground)]"

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-2.5 py-1 text-[0.7rem] leading-none">
      <Icon className="size-3 text-[var(--muted-foreground)]" />
      <span className={cn("font-semibold tabular-nums", countColor)}>{count}</span>
      <span className="text-[var(--muted-foreground)]">{label}</span>
    </span>
  )
}

/* --- Card header -------------------------------------------------------- */
function CardHeader({
  icon: Icon,
  title,
  badgeCount,
  badgeTone,
}: {
  icon: React.ElementType
  title: string
  badgeCount: number
  badgeTone?: "red" | "amber" | "neutral"
}) {
  const badgeBg =
    badgeTone === "red" && badgeCount > 0
      ? "bg-red-500/15 text-red-600 dark:text-red-400"
      : badgeTone === "amber" && badgeCount > 0
        ? "bg-amber-400/15 text-amber-600 dark:text-amber-400"
        : "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"

  return (
    <div className="flex items-center gap-2">
      <Icon className="size-4 text-[var(--muted-foreground)]" />
      <span className="text-sm font-semibold text-[var(--foreground)]">{title}</span>
      <span className={cn("ml-auto inline-flex h-5 items-center rounded-full px-1.5 text-[0.65rem] font-semibold tabular-nums", badgeBg)}>
        {badgeCount}
      </span>
    </div>
  )
}

/* --- Footer CTA --------------------------------------------------------- */
function FooterCTA({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline">
      <span>{label}</span>
      <ArrowRight className="size-3" />
    </Link>
  )
}

/* --- Priority badge ----------------------------------------------------- */
function PriorityBadge({ priority }: { priority: WorkOrderPriority }) {
  const styles: Record<WorkOrderPriority, string> = {
    critical: "bg-red-500/10 text-red-600 dark:text-red-400",
    high: "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    medium: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    low: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  }
  const labels: Record<WorkOrderPriority, string> = {
    critical: "Critical",
    high: "High",
    medium: "Medium",
    low: "Low",
  }
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[priority])}>
      {labels[priority]}
    </span>
  )
}

/* --- Status badge ------------------------------------------------------- */
function StatusBadge({ status }: { status: WorkOrderStatus }) {
  const styles: Record<WorkOrderStatus, string> = {
    open: "bg-red-500/10 text-red-600 dark:text-red-400",
    "in-progress": "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    "waiting-parts": "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    "waiting-vendor": "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    completed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  }
  const labels: Record<WorkOrderStatus, string> = {
    open: "Open",
    "in-progress": "In Progress",
    "waiting-parts": "Waiting Parts",
    "waiting-vendor": "Waiting Vendor",
    completed: "Completed",
  }
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[status])}>
      {labels[status]}
    </span>
  )
}

/* --- Category badge ----------------------------------------------------- */
function CategoryBadge({ category }: { category: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[var(--foreground)]/5 px-1.5 py-0.5 text-[0.6rem] font-medium text-[var(--muted-foreground)]">
      {category}
    </span>
  )
}

/* --- Compliance status badge -------------------------------------------- */
function ComplianceStatusBadge({ status }: { status: "overdue" | "due-soon" | "ok" }) {
  const styles = {
    overdue: "bg-red-500/10 text-red-600 dark:text-red-400",
    "due-soon": "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    ok: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  }
  const labels = { overdue: "Overdue", "due-soon": "Due Soon", ok: "OK" }
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[status])}>
      {labels[status]}
    </span>
  )
}

/* --- Unit status badge -------------------------------------------------- */
function UnitStatusBadge({ status }: { status: "blocked" | "ready" | "in-prep" }) {
  const styles = {
    blocked: "bg-red-500/10 text-red-600 dark:text-red-400",
    "in-prep": "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    ready: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  }
  const labels = { blocked: "Blocked", "in-prep": "In Prep", ready: "Ready" }
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[status])}>
      {labels[status]}
    </span>
  )
}

/* --- Readiness check ---------------------------------------------------- */
function ReadinessCheck({ label, value }: { label: string; value: boolean }) {
  return value ? (
    <span className="inline-flex items-center gap-0.5 text-[0.55rem] text-emerald-600 dark:text-emerald-400">
      <CheckCircle2 className="size-2.5" />
      {label}
    </span>
  ) : (
    <span className="inline-flex items-center gap-0.5 text-[0.55rem] text-red-600 dark:text-red-400">
      <XCircle className="size-2.5" />
      {label}
    </span>
  )
}

/* === Page Component ===================================================== */
export default function OperationsDashboardPage() {
  const { currentCommunity } = useCommunity()
  const data = getOperationsData(currentCommunity.id)

  const sortedWorkOrders = [...data.workOrders].sort((a, b) => {
    const order: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 }
    return (order[a.priority] ?? 4) - (order[b.priority] ?? 4)
  })

  return (
    <div className="space-y-6 p-6">
      {/* 1. Header */}
      <PageHeader title="Operations" description={currentCommunity.name} />

      {/* 2. Summary stat chips */}
      <div className="flex flex-wrap gap-2">
        <StatChip icon={Wrench} count={data.summary.openWorkOrders} label="open work orders" tone="amber" />
        <StatChip icon={AlertTriangle} count={data.summary.criticalCount} label="critical" tone="red" />
        <StatChip icon={Shield} count={data.summary.complianceOverdue} label="compliance overdue" tone="red" />
        <StatChip icon={ShieldAlert} count={data.summary.blockedUnits} label="blocked unit" tone="red" />
        <StatChip icon={DollarSign} count={`$${data.summary.revenueAtRisk.toLocaleString()}`} label="at risk/mo" tone="red" />
        <StatChip icon={Clock} count={`${data.summary.avgResolutionDays}d`} label="avg resolution" tone="muted" />
      </div>

      {/* 3. AI Signal Strip */}
      {data.aiSignals.length > 0 && (
        <div className="flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2">
          <Sparkles className="size-3.5 shrink-0 text-amber-500" />
          <p className="text-xs text-[var(--foreground)]">
            {data.aiSignals.join(" · ")}
          </p>
        </div>
      )}

      {/* 4. Priority Work Orders */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={Hammer} title="Priority Work Orders" badgeCount={sortedWorkOrders.length} badgeTone="red" />
        <div className="divide-y divide-[var(--border)]/30">
          {sortedWorkOrders.map((wo) => (
            <div key={wo.id} className="flex items-start gap-2 py-2.5 text-xs">
              <SeverityDot level={wo.priority} />
              <div className="min-w-0 flex-1">
                {/* Row 1: Unit + Issue + Badges */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-medium text-[var(--foreground)]">{wo.unit}</span>
                  <span className="text-[var(--muted-foreground)]">{wo.issue}</span>
                  <PriorityBadge priority={wo.priority} />
                  <StatusBadge status={wo.status} />
                  <CategoryBadge category={wo.category} />
                  <span className="ml-auto shrink-0 text-[0.65rem] text-[var(--muted-foreground)]">
                    <Clock className="mr-0.5 inline size-2.5" />
                    {wo.daysPending}d pending
                  </span>
                </div>

                {/* Row 2: Move-in blocker flag */}
                {wo.blocksMoveIn && (
                  <p className="mt-0.5 text-[0.6rem] font-medium text-red-600 dark:text-red-400">
                    Blocks move-in: {wo.moveInResident}
                    {wo.revenueImpact ? ` · $${wo.revenueImpact.toLocaleString()}/mo revenue at risk` : ""}
                  </p>
                )}

                {/* Row 3: Assignee + Next action + AI pill */}
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                  <span>
                    <span className="text-[var(--muted-foreground)]">Assigned </span>
                    <span className="font-medium text-[var(--foreground)]">{wo.assignee}</span>
                  </span>
                  <span>
                    <span className="text-[var(--muted-foreground)]">Next </span>
                    <span className="text-[var(--foreground)]">{wo.nextAction}</span>
                  </span>
                  {wo.aiAction && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/8 px-2 py-0.5 text-[0.6rem] font-medium text-amber-600 dark:text-amber-400">
                      <Sparkles className="size-2.5" />
                      {wo.aiAction.label}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 5. Compliance Tracker */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={Shield} title="Compliance Tracker" badgeCount={data.compliance.filter((c) => c.status === "overdue").length} badgeTone="red" />
        <div className="divide-y divide-[var(--border)]/30">
          {data.compliance.map((item) => (
            <div key={item.id} className="flex items-start gap-2 py-2.5 text-xs">
              <SeverityDot level={item.status === "overdue" ? "critical" : item.status === "due-soon" ? "medium" : "low"} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-medium text-[var(--foreground)]">{item.title}</span>
                  <ComplianceStatusBadge status={item.status} />
                  <CategoryBadge category={item.category} />
                  <span className="text-[var(--muted-foreground)]">{item.area}</span>
                  <span className="ml-auto shrink-0 text-[0.65rem]">
                    {item.status === "overdue" ? (
                      <span className="font-medium text-red-600 dark:text-red-400">
                        Due {item.dueDate} · {item.daysOverdue}d overdue
                      </span>
                    ) : (
                      <span className="text-[var(--muted-foreground)]">
                        Due {item.dueDate}
                      </span>
                    )}
                  </span>
                </div>
                <p className="mt-0.5 text-[var(--muted-foreground)]">
                  <span className="text-[var(--muted-foreground)]">Next </span>
                  <span className="text-[var(--foreground)]">{item.nextAction}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[0.65rem] text-[var(--muted-foreground)]">
          Annual state survey expected <span className="font-medium text-amber-600 dark:text-amber-400">April 2026</span>
          {" — "}all overdue items must be resolved before inspection
        </p>
      </GlassCard>

      {/* 6. Unit Readiness */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={Building2} title="Unit Readiness" badgeCount={data.unitReadiness.length} badgeTone="neutral" />
        <div className="divide-y divide-[var(--border)]/30">
          {data.unitReadiness.map((unit) => (
            <div key={unit.id} className="flex items-start gap-2 py-2.5 text-xs">
              <SeverityDot level={unit.status === "blocked" ? "critical" : unit.status === "in-prep" ? "medium" : "low"} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-medium text-[var(--foreground)]">Rm {unit.unit}</span>
                  <UnitStatusBadge status={unit.status} />
                  <span className="inline-flex items-center rounded-full bg-[var(--foreground)]/5 px-1.5 py-0.5 text-[0.6rem] font-medium text-[var(--muted-foreground)]">
                    {unit.careLevel}
                  </span>
                  {unit.residentName ? (
                    <span className="text-[var(--muted-foreground)]">{unit.residentName}</span>
                  ) : (
                    <span className="text-[var(--muted-foreground)] italic">Available</span>
                  )}
                  {unit.moveInDate && (
                    <span className="ml-auto shrink-0 text-[0.65rem] text-[var(--muted-foreground)]">
                      <Clock className="mr-0.5 inline size-2.5" />
                      Move-in {unit.moveInDate}
                    </span>
                  )}
                </div>

                {unit.blockers.length > 0 && (
                  <p className="mt-0.5 text-[0.6rem] font-medium text-red-600 dark:text-red-400">
                    {unit.blockers.join(" · ")}
                  </p>
                )}

                <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                  <ReadinessCheck label="Room" value={unit.checklist.roomReady} />
                  <ReadinessCheck label="Maint." value={unit.checklist.maintenanceComplete} />
                  <ReadinessCheck label="Docs" value={unit.checklist.paperworkSigned} />
                  <ReadinessCheck label="Clinical" value={unit.checklist.clinicalAssessment} />
                  <ReadinessCheck label="Pharmacy" value={unit.checklist.pharmacySetup} />
                  <ReadinessCheck label="Family Orient." value={unit.checklist.familyOrientation} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 7. Operations Handoff */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={ClipboardCheck} title="Operations Handoff" badgeCount={data.handoff.length} badgeTone="neutral" />
        <div className="space-y-2">
          {data.handoff.map((item) => (
            <div key={item.id} className="flex items-start gap-2 text-xs">
              <span className="mt-[5px] inline-block size-1.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-[var(--foreground)]">{item.text}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 pt-1">
          <FooterCTA href="/property/maintenance" label="Work Order Management" />
        </div>
      </GlassCard>
    </div>
  )
}
