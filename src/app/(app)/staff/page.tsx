"use client"

import Link from "next/link"
import {
  AlertTriangle, Sparkles, Users, ShieldAlert, ArrowRightLeft,
  ArrowRight, TrendingUp, Activity, Clock,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getStaffingData } from "@/data/staffing"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { cn } from "@/lib/utils"

/* --- Severity dot ------------------------------------------------------- */
function SeverityDot({ level }: { level: string }) {
  const bg =
    level === "critical" || level === "high" ? "bg-red-500"
      : level === "medium" ? "bg-amber-400"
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

/* --- Coverage gap status badge ------------------------------------------ */
function GapStatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    unresolved: "bg-red-500/10 text-red-600 dark:text-red-400",
    "pending-agency": "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    "pending-approval": "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    covered: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  }
  const labels: Record<string, string> = {
    unresolved: "Unresolved",
    "pending-agency": "Agency Pending",
    "pending-approval": "Approval Pending",
    covered: "Covered",
  }
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[status] ?? "")}>
      {labels[status] ?? status}
    </span>
  )
}

/* --- Coverage state label ------------------------------------------------ */
function CoverageStateLabel({ severity, status }: { severity: string; status: string }) {
  if (severity === "critical" && status !== "covered") {
    return <span className="text-[0.6rem] font-semibold text-red-600 dark:text-red-400">Unsafe</span>
  }
  if ((severity === "high" || severity === "medium") && status !== "covered") {
    return <span className="text-[0.6rem] font-semibold text-amber-600 dark:text-amber-400">At Risk</span>
  }
  return <span className="text-[0.6rem] font-semibold text-emerald-600 dark:text-emerald-400">Safe</span>
}

/* --- Age pill ------------------------------------------------------------ */
function AgePill({ label }: { label: string }) {
  const isPending = label.toLowerCase().includes("pending")
  const color = isPending
    ? "text-amber-600 dark:text-amber-400"
    : "text-[var(--muted-foreground)]"
  return (
    <span className={cn("inline-flex items-center gap-0.5 text-[0.6rem] font-medium", color)}>
      <Clock className="size-2.5" />
      {label}
    </span>
  )
}

/* --- Overtime bar -------------------------------------------------------- */
function OvertimeBar({ hoursWorked, hoursLimit, riskLevel }: {
  hoursWorked: number; hoursLimit: number; riskLevel: string
}) {
  const pct = Math.min((hoursWorked / hoursLimit) * 100, 100)
  const barColor =
    riskLevel === "at-limit" ? "bg-red-500"
      : riskLevel === "approaching" ? "bg-amber-400"
        : "bg-emerald-500"
  return (
    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[var(--muted)]/40">
      <div className={cn("h-full rounded-full", barColor)} style={{ width: `${pct}%` }} />
    </div>
  )
}

/* === Page Component ===================================================== */
export default function StaffDashboardPage() {
  const { currentCommunity } = useCommunity()
  const data = getStaffingData(currentCommunity.id)

  return (
    <div className="space-y-6 p-6">
      {/* 1. Header */}
      <PageHeader title="Staffing" description={currentCommunity.name} />

      {/* 2. Summary stat chips */}
      <div className="flex flex-wrap gap-2">
        <StatChip icon={AlertTriangle} count={data.summary.openShifts} label="open shifts" tone="red" />
        <StatChip icon={Users} count={data.summary.callOuts} label="call-outs" tone="red" />
        <StatChip icon={TrendingUp} count={`${data.summary.overtimeRiskPct}%`} label="OT risk" tone="amber" />
        <StatChip icon={ArrowRightLeft} count={data.summary.agencyShifts} label="agency" tone="amber" />
        <StatChip icon={ShieldAlert} count={data.summary.atRiskAreas} label="at-risk areas" tone="red" />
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

      {/* 4. Coverage Gaps */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={AlertTriangle} title="Coverage Gaps" badgeCount={data.coverageGaps.length} badgeTone="red" />
        <div className="divide-y divide-[var(--border)]/30">
          {data.coverageGaps.map((gap) => (
            <div key={gap.id} className="flex items-start gap-2 py-2.5 text-xs">
              <SeverityDot level={gap.severity} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <CoverageStateLabel severity={gap.severity} status={gap.status} />
                  <span className="font-medium text-[var(--foreground)]">{gap.area}</span>
                  <span className="text-[var(--muted-foreground)]">&middot; {gap.role}</span>
                  <GapStatusBadge status={gap.status} />
                  {gap.openSince && <AgePill label={gap.openSince} />}
                  <span className="ml-auto shrink-0 text-[0.65rem] text-[var(--muted-foreground)]">{gap.shift}</span>
                </div>
                <div className="mt-0.5 text-[var(--foreground)]">
                  <span className="font-semibold tabular-nums">{gap.filled}</span>
                  <span className="text-[var(--muted-foreground)]">/{gap.needed} filled</span>
                  {gap.callOuts != null && gap.callOuts > 0 && (
                    <span className="text-[var(--muted-foreground)]">
                      {" "}&middot; {gap.callOuts} call-out{gap.callOuts > 1 ? "s" : ""}
                      {gap.callOutNames && ` (${gap.callOutNames.join(", ")})`}
                      {gap.callOutTime && ` at ${gap.callOutTime}`}
                    </span>
                  )}
                </div>
                {gap.impactNote && (
                  <p className="mt-0.5 text-[0.6rem] font-medium text-red-600 dark:text-red-400">{gap.impactNote}</p>
                )}
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                  <span>
                    <span className="text-[var(--muted-foreground)]">Owner </span>
                    <span className="font-medium text-[var(--foreground)]">{gap.owner}</span>
                  </span>
                  <span>
                    <span className="text-[var(--muted-foreground)]">Next </span>
                    <span className="text-[var(--foreground)]">{gap.nextAction}</span>
                  </span>
                  {gap.aiAction && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/8 px-2 py-0.5 text-[0.6rem] font-medium text-amber-600 dark:text-amber-400">
                      <Sparkles className="size-2.5" />
                      {gap.aiAction.label}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 5. Labor Pressure */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={TrendingUp} title="Labor Pressure" badgeCount={data.laborPressure.uncoveredShifts} badgeTone="amber" />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.7rem] leading-none">
          <span>
            <span className={cn("font-semibold tabular-nums", data.laborPressure.overtimeRiskPct > 5 ? "text-amber-600 dark:text-amber-400" : "text-[var(--muted-foreground)]")}>
              {data.laborPressure.overtimeRiskPct}%
            </span>{" "}
            <span className="text-[var(--muted-foreground)]">OT risk</span>
          </span>
          <span>
            <span className={cn("font-semibold tabular-nums", data.laborPressure.agencyShifts > 0 ? "text-amber-600 dark:text-amber-400" : "text-[var(--muted-foreground)]")}>
              {data.laborPressure.agencyShifts}
            </span>{" "}
            <span className="text-[var(--muted-foreground)]">agency shifts</span>
          </span>
          <span>
            <span className={cn("font-semibold tabular-nums", data.laborPressure.uncoveredShifts > 0 ? "text-red-600 dark:text-red-400" : "text-[var(--muted-foreground)]")}>
              {data.laborPressure.uncoveredShifts}
            </span>{" "}
            <span className="text-[var(--muted-foreground)]">uncovered</span>
          </span>
          <span>
            <span className={cn("font-semibold tabular-nums", data.laborPressure.laborTrendVsPlan > 5 ? "text-amber-600 dark:text-amber-400" : "text-[var(--muted-foreground)]")}>
              +{data.laborPressure.laborTrendVsPlan}%
            </span>{" "}
            <span className="text-[var(--muted-foreground)]">vs labor plan</span>
          </span>
        </div>
        <p className="text-xs text-[var(--muted-foreground)]">
          Top pressure: <span className="font-medium text-[var(--foreground)]">{data.laborPressure.topPressureArea}</span>
        </p>
        {data.laborPressure.atRiskStaff.length > 0 && (
          <div className="space-y-2">
            {data.laborPressure.atRiskStaff.map((staff) => (
              <div key={staff.id} className="flex items-center gap-2 text-xs">
                <span className="font-medium text-[var(--foreground)]">{staff.staffName}</span>
                <span className="text-[var(--muted-foreground)]">{staff.role}</span>
                <OvertimeBar hoursWorked={staff.hoursWorked} hoursLimit={staff.hoursLimit} riskLevel={staff.riskLevel} />
                <span className={cn("ml-auto tabular-nums font-semibold",
                  staff.riskLevel === "at-limit" ? "text-red-600 dark:text-red-400"
                    : staff.riskLevel === "approaching" ? "text-amber-600 dark:text-amber-400"
                      : "text-[var(--muted-foreground)]"
                )}>
                  {staff.hoursWorked}/{staff.hoursLimit}h
                </span>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      {/* 6. Acuity-Aware Coverage */}
      {data.acuityConcerns.length > 0 && (
        <GlassCard className="!p-4 space-y-3">
          <CardHeader icon={Activity} title="Acuity-Aware Coverage" badgeCount={data.acuityConcerns.length} badgeTone="amber" />
          <div className="space-y-3">
            {data.acuityConcerns.map((concern) => (
              <div key={concern.id} className="space-y-0.5 text-xs">
                <div className="flex items-center gap-2">
                  <SeverityDot level={concern.severity} />
                  <span className="font-medium text-[var(--foreground)]">{concern.area}</span>
                  <span className={cn(
                    "ml-auto inline-flex h-4 items-center rounded-full px-1.5 text-[0.6rem] font-semibold",
                    concern.severity === "high"
                      ? "bg-red-500/15 text-red-600 dark:text-red-400"
                      : "bg-amber-400/15 text-amber-600 dark:text-amber-400"
                  )}>
                    {concern.currentRatio} ratio
                  </span>
                </div>
                <p className="text-[var(--foreground)]">{concern.issue}</p>
                <p className="text-[var(--muted-foreground)]">
                  {concern.highAcuityResidents} high-acuity of {concern.totalResidents} residents &middot; target {concern.targetRatio}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* 7. Shift Overview & Handoff */}
      <GlassCard className="!p-4 space-y-3">
        <div className="flex items-center gap-2">
          <ArrowRightLeft className="size-4 text-[var(--muted-foreground)]" />
          <span className="text-sm font-semibold text-[var(--foreground)]">Shift Overview & Handoff</span>
          <span className="ml-auto inline-flex items-center rounded-full bg-[var(--muted)]/60 px-1.5 py-0.5 text-[0.6rem] font-medium text-[var(--muted-foreground)]">
            {data.shiftHandoff.currentShift.shiftName}
          </span>
        </div>

        {/* Current shift coverage */}
        <div className="space-y-1.5">
          {data.shiftHandoff.currentShift.roles.map((role) => {
            const isShort = role.onShift < role.needed
            return (
              <div key={role.id} className="flex items-center gap-2 text-xs">
                <span className="w-28 text-[var(--muted-foreground)]">{role.role}</span>
                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[var(--muted)]/40">
                  <div
                    className={cn("h-full rounded-full", isShort ? "bg-amber-400" : "bg-emerald-500")}
                    style={{ width: `${Math.min((role.onShift / role.needed) * 100, 100)}%` }}
                  />
                </div>
                <span className={cn("tabular-nums font-medium",
                  isShort ? "text-amber-600 dark:text-amber-400" : "text-[var(--foreground)]"
                )}>
                  {role.onShift}/{role.needed}
                </span>
              </div>
            )
          })}
          <p className="text-[0.65rem] text-[var(--muted-foreground)]">{data.shiftHandoff.currentShift.shortSummary}</p>
        </div>

        {/* Next shift risks */}
        {data.shiftHandoff.nextShiftRisks.length > 0 && (
          <div className="space-y-1">
            <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">Next Shift Risks</p>
            {data.shiftHandoff.nextShiftRisks.map((risk, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-[var(--foreground)]">
                <span className="mt-[5px] inline-block size-1.5 shrink-0 rounded-full bg-amber-400" />
                <span>{risk}</span>
              </div>
            ))}
          </div>
        )}

        {/* Handoff items */}
        <div className="space-y-1.5">
          {data.shiftHandoff.handoffItems.map((item) => (
            <div key={item.id} className="flex items-start gap-2 text-xs text-[var(--foreground)]">
              <span className="mt-[5px] inline-block size-1.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="leading-relaxed">{item.text}</span>
            </div>
          ))}
        </div>

        <p className="text-[0.65rem] text-[var(--muted-foreground)]">
          Prepared by {data.shiftHandoff.preparedBy}
        </p>

        {/* Footer CTAs to real sub-pages */}
        <div className="flex items-center gap-4 pt-1">
          <FooterCTA href="/staff/directory" label="Staff Directory" />
          <FooterCTA href="/staff/scheduling" label="Scheduling" />
          <FooterCTA href="/staff/training" label="Training" />
        </div>
      </GlassCard>
    </div>
  )
}
