"use client"

import Link from "next/link"
import {
  AlertTriangle, Sparkles, UserPlus, Clock, CalendarCheck,
  ShieldAlert, DollarSign, ClipboardCheck, ArrowRight,
  Building2, CheckCircle2, XCircle, Minus, Activity,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getAdmissionsData } from "@/data/admissions"
import type { AdmissionStage } from "@/data/admissions"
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

/* --- Stage badge -------------------------------------------------------- */
function StageBadge({ stage, blocked }: { stage: AdmissionStage; blocked: boolean }) {
  if (blocked) {
    return (
      <span className="inline-flex items-center rounded-full bg-red-500/10 px-1.5 py-0.5 text-[0.6rem] font-medium text-red-600 dark:text-red-400">
        Blocked
      </span>
    )
  }
  const styles: Record<AdmissionStage, string> = {
    inquiry: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    assessment: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    "approved-pending-docs": "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    "ready-for-move-in": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    "move-in-scheduled": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    "moved-in": "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  }
  const labels: Record<AdmissionStage, string> = {
    inquiry: "Inquiry",
    assessment: "Assessment",
    "approved-pending-docs": "Pending Docs",
    "ready-for-move-in": "Ready",
    "move-in-scheduled": "Scheduled",
    "moved-in": "Moved In",
  }
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[stage])}>
      {labels[stage]}
    </span>
  )
}

/* --- Readiness check ---------------------------------------------------- */
function ReadinessCheck({ label, value }: { label: string; value: boolean | null }) {
  if (value === null) {
    return (
      <span className="inline-flex items-center gap-0.5 text-[0.55rem] text-[var(--muted-foreground)]">
        <Minus className="size-2.5" />
        {label}
      </span>
    )
  }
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
export default function AdmissionsDashboardPage() {
  const { currentCommunity } = useCommunity()
  const data = getAdmissionsData(currentCommunity.id)

  const sortedProspects = [...data.prospects].sort((a, b) => {
    const order: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 }
    return (order[a.urgency] ?? 4) - (order[b.urgency] ?? 4)
  })

  const stageLabels: { key: AdmissionStage; label: string }[] = [
    { key: "inquiry", label: "Inquiry" },
    { key: "assessment", label: "Assessment" },
    { key: "approved-pending-docs", label: "Pending Docs" },
    { key: "ready-for-move-in", label: "Ready" },
    { key: "move-in-scheduled", label: "Scheduled" },
  ]
  const stageCounts = stageLabels.map((s) => ({
    ...s,
    count: data.prospects.filter((p) => p.stage === s.key).length,
  }))

  return (
    <div className="space-y-6 p-6">
      {/* 1. Header */}
      <PageHeader title="Admissions" description={currentCommunity.name} />

      {/* 2. Summary stat chips */}
      <div className="flex flex-wrap gap-2">
        <StatChip icon={UserPlus} count={data.summary.activeReferrals} label="active referrals" tone="muted" />
        <StatChip icon={CalendarCheck} count={data.summary.scheduledMoveIns} label="scheduled" tone="muted" />
        <StatChip icon={ShieldAlert} count={data.summary.blockedMoveIns} label="blocked" tone="red" />
        <StatChip icon={ClipboardCheck} count={data.summary.paperworkPending} label="paperwork pending" tone="amber" />
        <StatChip icon={AlertTriangle} count={data.summary.clinicalReviewPending} label="clinical pending" tone="amber" />
        <StatChip icon={DollarSign} count={`$${data.summary.revenueAtRisk.toLocaleString()}`} label="at risk/mo" tone="red" />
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

      {/* 4. Priority Move-In Queue */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={UserPlus} title="Priority Move-In Queue" badgeCount={sortedProspects.length} badgeTone="red" />
        <div className="divide-y divide-[var(--border)]/30">
          {sortedProspects.map((prospect) => (
            <div key={prospect.id} className="flex items-start gap-2 py-2.5 text-xs">
              <SeverityDot level={prospect.urgency} />
              <div className="min-w-0 flex-1">
                {/* Row 1: Name + Stage + Care Level + Unit + Move-in */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-medium text-[var(--foreground)]">{prospect.name}</span>
                  <StageBadge stage={prospect.stage} blocked={prospect.blocked} />
                  <span className="inline-flex items-center rounded-full bg-[var(--foreground)]/5 px-1.5 py-0.5 text-[0.6rem] font-medium text-[var(--muted-foreground)]">
                    {prospect.careLevel}
                  </span>
                  {prospect.unit && (
                    <span className="text-[var(--muted-foreground)]">Rm {prospect.unit}</span>
                  )}
                  {prospect.moveInDate && (
                    <span className="ml-auto shrink-0 text-[0.65rem] text-[var(--muted-foreground)]">
                      <Clock className="mr-0.5 inline size-2.5" />
                      Move-in {prospect.moveInDate}
                    </span>
                  )}
                </div>

                {/* Row 2: Blockers */}
                {prospect.blockers.length > 0 && (
                  <p className="mt-0.5 text-[0.6rem] font-medium text-red-600 dark:text-red-400">
                    {prospect.blockers.join(" · ")}
                  </p>
                )}

                {/* Row 3: Owner + Next action + AI pill */}
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                  <span>
                    <span className="text-[var(--muted-foreground)]">Owner </span>
                    <span className="font-medium text-[var(--foreground)]">{prospect.owner}</span>
                  </span>
                  <span>
                    <span className="text-[var(--muted-foreground)]">Next </span>
                    <span className="text-[var(--foreground)]">{prospect.nextAction}</span>
                  </span>
                  {prospect.aiAction && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/8 px-2 py-0.5 text-[0.6rem] font-medium text-amber-600 dark:text-amber-400">
                      <Sparkles className="size-2.5" />
                      {prospect.aiAction.label}
                    </span>
                  )}
                </div>

                {/* Row 4: Readiness checklist */}
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                  <ReadinessCheck label="Room" value={prospect.readiness.roomReady} />
                  <ReadinessCheck label="Maint." value={prospect.readiness.maintenanceComplete} />
                  <ReadinessCheck label="Docs" value={prospect.readiness.paperworkSigned} />
                  <ReadinessCheck label="Clinical" value={prospect.readiness.clinicalAssessment} />
                  <ReadinessCheck label="Physician" value={prospect.readiness.physicianForms} />
                  <ReadinessCheck label="Family Orient." value={prospect.readiness.familyOrientation} />
                  <ReadinessCheck label="Pharmacy" value={prospect.readiness.pharmacySetup} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 5. Pipeline Overview */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={Activity} title="Pipeline Overview" badgeCount={data.summary.activeReferrals} badgeTone="neutral" />
        <div className="flex gap-3">
          {stageCounts.map((s) => (
            <div key={s.key} className="flex-1 rounded-lg border border-[var(--border)]/50 px-3 py-2 text-center">
              <p className="text-lg font-bold tabular-nums text-[var(--foreground)]">{s.count}</p>
              <p className="text-[0.6rem] font-medium text-[var(--muted-foreground)]">{s.label}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 6. Recent Admissions */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={CheckCircle2} title="Recent Admissions" badgeCount={data.recentAdmissions.length} badgeTone="neutral" />
        <div className="divide-y divide-[var(--border)]/30">
          {data.recentAdmissions.map((admission) => (
            <div key={admission.id} className="flex items-start gap-2 py-2.5 text-xs">
              <span className="mt-[5px] inline-block size-1.5 shrink-0 rounded-full bg-emerald-500" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-medium text-[var(--foreground)]">{admission.name}</span>
                  <span className="inline-flex items-center rounded-full bg-[var(--foreground)]/5 px-1.5 py-0.5 text-[0.6rem] font-medium text-[var(--muted-foreground)]">
                    {admission.careLevel}
                  </span>
                  <span className="text-[var(--muted-foreground)]">Rm {admission.unit}</span>
                  <span className="ml-auto shrink-0 text-[0.65rem] text-[var(--muted-foreground)]">
                    Moved in {admission.moveInDate}
                  </span>
                </div>
                {admission.postAdmission && (
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[var(--muted-foreground)]">
                    {admission.postAdmission.carePlanDue && (
                      <span>
                        Care plan due{" "}
                        <span className="font-medium text-amber-600 dark:text-amber-400">
                          {admission.postAdmission.carePlanDue}
                        </span>
                      </span>
                    )}
                    {admission.postAdmission.cognitiveScreeningDue && (
                      <span>
                        MoCA due{" "}
                        <span className="font-medium text-amber-600 dark:text-amber-400">
                          {admission.postAdmission.cognitiveScreeningDue}
                        </span>
                      </span>
                    )}
                    {admission.postAdmission.portalAccessStatus &&
                      admission.postAdmission.portalAccessStatus !== "Active" && (
                        <span>
                          Portal:{" "}
                          <span className="font-medium text-amber-600 dark:text-amber-400">
                            {admission.postAdmission.portalAccessStatus}
                          </span>
                        </span>
                      )}
                    {admission.postAdmission.portalAccessStatus === "Active" && (
                      <span>
                        Portal:{" "}
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">Active</span>
                      </span>
                    )}
                  </div>
                )}
                {admission.aiAction && (
                  <div className="mt-1">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/8 px-2 py-0.5 text-[0.6rem] font-medium text-amber-600 dark:text-amber-400">
                      <Sparkles className="size-2.5" />
                      {admission.aiAction.label}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 7. Occupancy Impact */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={Building2} title="Occupancy Impact" badgeCount={data.prospects.filter((p) => p.stage === "move-in-scheduled" || p.stage === "ready-for-move-in").length} badgeTone="neutral" />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.7rem] leading-none">
          <span>
            <span className="font-semibold tabular-nums text-[var(--foreground)]">46/50</span>{" "}
            <span className="text-[var(--muted-foreground)]">occupied (92%)</span>
          </span>
          <span>
            <span className="font-semibold tabular-nums text-[var(--foreground)]">{data.summary.scheduledMoveIns}</span>{" "}
            <span className="text-[var(--muted-foreground)]">scheduled</span>
          </span>
          <span>
            <span className="font-semibold tabular-nums text-[var(--foreground)]">
              {data.prospects.filter((p) => p.stage === "ready-for-move-in").length}
            </span>{" "}
            <span className="text-[var(--muted-foreground)]">ready</span>
          </span>
          {data.summary.blockedMoveIns > 0 && (
            <span>
              <span className="font-semibold tabular-nums text-red-600 dark:text-red-400">{data.summary.blockedMoveIns}</span>{" "}
              <span className="text-[var(--muted-foreground)]">blocked</span>
            </span>
          )}
          {data.summary.revenueAtRisk > 0 && (
            <span>
              <span className="font-semibold tabular-nums text-red-600 dark:text-red-400">
                ${data.summary.revenueAtRisk.toLocaleString()}/mo
              </span>{" "}
              <span className="text-[var(--muted-foreground)]">revenue at risk from delays</span>
            </span>
          )}
        </div>
        <p className="text-xs text-[var(--muted-foreground)]">
          Sullivan 204-B delay:{" "}
          <span className="font-medium text-[var(--foreground)]">HVAC repair 3 days pending</span>
          {" · "}Projected 96% occupancy at month end if both near-term move-ins complete
        </p>
        <div className="flex items-center gap-4 pt-1">
          <FooterCTA href="/referrals/intake" label="AI Intake Processor" />
        </div>
      </GlassCard>
    </div>
  )
}
