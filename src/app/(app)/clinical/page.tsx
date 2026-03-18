"use client"

import Link from "next/link"
import {
  Pill, ClipboardCheck, ClipboardList, FileText, AlertTriangle,
  FileWarning, ShieldAlert, ArrowRightLeft, ArrowRight, Eye, Users,
  FileEdit, Activity, Building2, TestTubes, Sparkles,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getCareTrackerData } from "@/data/care-tracker"
import { getClinicalDashboardData } from "@/data/clinical-dashboard"
import { getIncidentCenterData } from "@/data/incidents"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

/* --- Tag color mapping -------------------------------------------------- */
function tagColor(tag: string) {
  switch (tag) {
    case "Fall Risk":
    case "Post-Incident":
      return "bg-red-500/15 text-red-600 dark:text-red-400"
    case "Decline Watch":
    case "High Acuity":
      return "bg-amber-400/15 text-amber-600 dark:text-amber-400"
    case "Med Change":
      return "bg-purple-500/15 text-purple-600 dark:text-purple-400"
    case "New Admission":
    case "BP Watch":
      return "bg-blue-400/15 text-blue-600 dark:text-blue-400"
    default:
      return "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"
  }
}

/* --- Urgency dot -------------------------------------------------------- */
function UrgencyDot({ level }: { level: string }) {
  const bg =
    level === "high" || level === "critical"
      ? "bg-red-500"
      : level === "medium" || level === "elevated"
        ? "bg-amber-400"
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
  count: number
  label: string
  tone: "red" | "amber" | "muted"
}) {
  const countColor =
    tone === "red" && count > 0
      ? "text-red-600 dark:text-red-400"
      : tone === "amber" && count > 0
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

/* --- Mini stat ---------------------------------------------------------- */
function MiniStat({ value, label, tone }: { value: number; label: string; tone?: "red" | "amber" }) {
  const color =
    tone === "red" && value > 0
      ? "text-red-600 dark:text-red-400"
      : tone === "amber" && value > 0
        ? "text-amber-600 dark:text-amber-400"
        : "text-[var(--muted-foreground)]"
  return (
    <span className="text-[0.65rem] leading-none">
      <span className={cn("font-semibold tabular-nums", color)}>{value}</span>{" "}
      <span className="text-[var(--muted-foreground)]">{label}</span>
    </span>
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

/* === Page Component ===================================================== */
export default function ClinicalPage() {
  const { currentCommunity } = useCommunity()
  const data = getClinicalDashboardData(currentCommunity.id)
  const careTracker = getCareTrackerData(currentCommunity.id)
  const incidentCenter = getIncidentCenterData(currentCommunity.id)

  const totalDocGaps =
    data.documentationRisk.unsignedOrders +
    data.documentationRisk.overdueCarePlans +
    data.documentationRisk.missingDocumentation

  const criticalHighRisk = data.highRiskResidents.items.filter(
    (r) => r.severity === "critical"
  ).length

  const sortedAssessments = [...data.assessmentsDue.items].sort((a, b) => {
    const order: Record<string, number> = { overdue: 0, "due-today": 1, "due-soon": 2 }
    return (order[a.status] ?? 3) - (order[b.status] ?? 3)
  })

  return (
    <div className="space-y-6 p-6">
      {/* 1. Page Header */}
      <PageHeader title="Clinical Operations" description={currentCommunity.name}>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-400/10 px-2.5 py-1 text-[0.7rem] font-medium text-blue-600 dark:text-blue-400">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-blue-500" />
          </span>
          Live
        </span>
      </PageHeader>

      {/* 2. Clinical Summary Row */}
      <div className="flex flex-wrap gap-2">
        <StatChip icon={AlertTriangle} count={data.assessmentsDue.totalOverdue} label="overdue" tone="red" />
        <StatChip icon={ShieldAlert} count={incidentCenter.summary.openIncidents} label="incidents" tone="red" />
        <StatChip icon={ArrowRightLeft} count={careTracker.summary.exceptionCount} label="care exceptions" tone="amber" />
        <StatChip icon={FileText} count={data.physicianOrders.pendingSignatures} label="pending signatures" tone="amber" />
        <StatChip icon={FileWarning} count={totalDocGaps} label="doc gaps" tone="amber" />
        <StatChip icon={Eye} count={data.declineWatch.items.length} label="decline watch" tone="amber" />
        <StatChip icon={Users} count={data.censusMix.total} label="census" tone="muted" />
      </div>

      {/* 3. Primary Work Queues */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {/* Card A: Med Watch */}
        <GlassCard className="!p-4 space-y-3">
          <CardHeader icon={Pill} title="Med Watch" badgeCount={data.medWatch.residentsAffected} badgeTone="amber" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <MiniStat value={data.medWatch.expiringMeds} label="expiring" tone="amber" />
            <MiniStat value={data.medWatch.missedPasses} label="missed" tone="red" />
            <MiniStat value={data.medWatch.pendingPharmacy} label="pending pharmacy" />
          </div>
          <ul className="space-y-2">
            {data.medWatch.items.slice(0, 3).map((item) => (
              <li key={item.id} className="flex items-start gap-2 text-xs text-[var(--foreground)]">
                <UrgencyDot level={item.urgency} />
                <span className="line-clamp-1">{item.description}</span>
              </li>
            ))}
          </ul>
          <FooterCTA href="/clinical/emar" label="View eMAR" />
        </GlassCard>

        {/* Card B: Assessments Due */}
        <GlassCard className="!p-4 space-y-3">
          <CardHeader icon={ClipboardCheck} title="Assessments" badgeCount={data.assessmentsDue.totalOverdue} badgeTone="red" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <MiniStat value={data.assessmentsDue.totalOverdue} label="overdue" tone="red" />
            <MiniStat value={data.assessmentsDue.dueToday} label="today" tone="amber" />
            <MiniStat value={data.assessmentsDue.dueSoon} label="soon" />
          </div>
          <ul className="space-y-2">
            {sortedAssessments.slice(0, 3).map((item) => (
              <li key={item.id} className="flex items-start gap-2 text-xs">
                <UrgencyDot level={item.status === "overdue" ? "high" : item.status === "due-today" ? "medium" : "routine"} />
                <span className="min-w-0">
                  {item.residentId ? (
                    <Link href={`/residents/${item.residentId}`} className="font-medium text-[var(--primary)] hover:underline">
                      {item.residentName}
                    </Link>
                  ) : (
                    <span className="font-medium text-[var(--foreground)]">{item.residentName}</span>
                  )}
                  <span className="text-[var(--muted-foreground)]">
                    {" "}&middot; {item.assessmentType} &middot; {item.dueDate}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <FooterCTA href="/clinical/assessments" label="View All Assessments" />
        </GlassCard>

        {/* Card B2: Care Tracker */}
        <GlassCard className="!p-4 space-y-3">
          <CardHeader icon={ArrowRightLeft} title="Care Tracker" badgeCount={careTracker.summary.exceptionCount} badgeTone="amber" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <MiniStat value={careTracker.summary.completedServices} label="completed" />
            <MiniStat value={careTracker.summary.exceptionCount} label="exceptions" tone="amber" />
            <MiniStat value={careTracker.summary.unscheduledServices} label="unscheduled" />
          </div>
          <ul className="space-y-2">
            {careTracker.exceptionQueue.slice(0, 3).map((item) => (
              <li key={item.id} className="flex items-start gap-2 text-xs">
                <UrgencyDot
                  level={
                    item.status === "missed"
                      ? "high"
                      : item.status === "late" || item.status === "partial"
                        ? "medium"
                        : "routine"
                  }
                />
                <span className="min-w-0">
                  <Link href={`/residents/${item.residentId}`} className="font-medium text-[var(--primary)] hover:underline">
                    {item.residentName}
                  </Link>
                  <span className="text-[var(--muted-foreground)]">
                    {" "}&middot; {item.serviceName} &middot; {item.windowLabel}
                  </span>
                  {item.note && (
                    <span className="block line-clamp-1 text-[var(--muted-foreground)]">{item.note}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <FooterCTA href="/clinical/care-tracker" label="Open Care Tracker" />
        </GlassCard>

        {/* Card C: Care Plans */}
        <GlassCard className="!p-4 space-y-3">
          <CardHeader icon={ClipboardList} title="Care Plans" badgeCount={data.carePlans.overdueReviews} badgeTone="red" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <MiniStat value={data.carePlans.overdueReviews} label="overdue" tone="red" />
            <MiniStat value={data.carePlans.pendingUpdates} label="pending" />
          </div>
          <ul className="space-y-2">
            {data.carePlans.items.slice(0, 3).map((item) => (
              <li key={item.id} className="flex items-start gap-2 text-xs">
                <UrgencyDot level="medium" />
                <span className="min-w-0">
                  {item.residentId ? (
                    <Link href={`/residents/${item.residentId}`} className="font-medium text-[var(--primary)] hover:underline">
                      {item.residentName}
                    </Link>
                  ) : (
                    <span className="font-medium text-[var(--foreground)]">{item.residentName}</span>
                  )}
                  <span className="text-[var(--muted-foreground)]">
                    {" "}&middot; <span className="line-clamp-1 inline">{item.reason}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <FooterCTA href="/clinical/care-plans" label="View Care Plans" />
        </GlassCard>

        {/* Card D: Physician Orders */}
        <GlassCard className="!p-4 space-y-3">
          <CardHeader icon={FileText} title="Orders" badgeCount={data.physicianOrders.pendingSignatures} badgeTone="amber" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <MiniStat value={data.physicianOrders.pendingSignatures} label="pending" tone="amber" />
            <MiniStat value={data.physicianOrders.expiringOrders} label="expiring" />
            <MiniStat value={data.physicianOrders.newRecommendations} label="new" />
          </div>
          <ul className="space-y-2">
            {data.physicianOrders.items.slice(0, 3).map((item) => (
              <li key={item.id} className="flex items-start gap-2 text-xs">
                <UrgencyDot level={item.urgency} />
                <span className="min-w-0">
                  {item.residentId ? (
                    <Link href={`/residents/${item.residentId}`} className="font-medium text-[var(--primary)] hover:underline">
                      {item.residentName}
                    </Link>
                  ) : (
                    <span className="font-medium text-[var(--foreground)]">{item.residentName}</span>
                  )}
                  <span className="text-[var(--muted-foreground)]">
                    {" "}&middot; <span className="line-clamp-1 inline">{item.description}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <FooterCTA href="/clinical/physician-orders" label="View Orders" />
        </GlassCard>

        {/* Card E: Open Incidents */}
        <GlassCard className="!p-4 space-y-3">
          <CardHeader icon={AlertTriangle} title="Incidents" badgeCount={incidentCenter.summary.openIncidents} badgeTone="red" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <MiniStat value={incidentCenter.summary.criticalIncidents} label="critical" tone="red" />
            <MiniStat value={incidentCenter.summary.followUpsDue} label="follow-ups" tone="amber" />
            <MiniStat value={incidentCenter.summary.pendingNotifications} label="pending notices" />
          </div>
          {incidentCenter.incidents.length > 0 ? (
            <ul className="space-y-2.5">
              {incidentCenter.incidents.slice(0, 3).map((item) => (
                <li key={item.id} className="space-y-0.5 text-xs">
                  <div className="flex items-center gap-2">
                    <Link href={`/residents/${item.residentId}`} className="font-medium text-[var(--primary)] hover:underline">
                      {item.residentName}
                    </Link>
                    <span className="text-[var(--muted-foreground)]">&middot; {item.incidentType}</span>
                    <span
                      className={cn(
                        "ml-auto inline-flex h-4 items-center rounded-full px-1.5 text-[0.6rem] font-semibold tabular-nums",
                        item.severity === "critical"
                          ? "bg-red-500/15 text-red-600 dark:text-red-400"
                          : item.severity === "high"
                            ? "bg-amber-400/15 text-amber-600 dark:text-amber-400"
                            : "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"
                      )}
                    >
                      {item.severity}
                    </span>
                  </div>
                  <p className="text-[var(--muted-foreground)] line-clamp-1">{item.statusLabel}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[var(--muted-foreground)]">No open incidents.</p>
          )}
          <FooterCTA href="/clinical/incidents" label="Open Incident Center" />
        </GlassCard>

        {/* Card F: Documentation Risk */}
        <GlassCard className="!p-4 space-y-3">
          <CardHeader icon={FileWarning} title="Documentation" badgeCount={totalDocGaps} badgeTone="amber" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <MiniStat value={data.documentationRisk.unsignedOrders} label="unsigned" tone="amber" />
            <MiniStat value={data.documentationRisk.overdueCarePlans} label="overdue CP" tone="red" />
            <MiniStat value={data.documentationRisk.missingDocumentation} label="missing" />
          </div>
          <ul className="space-y-2">
            {data.documentationRisk.items.slice(0, 3).map((item) => (
              <li key={item.id} className="flex items-start gap-2 text-xs">
                <UrgencyDot level={item.severity} />
                <span className="min-w-0">
                  <span className="line-clamp-1 text-[var(--foreground)]">{item.description}</span>
                  <span className="text-[var(--muted-foreground)]"> &middot; {item.dueDate}</span>
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      {/* 3b. Recent Clinical Notes */}
      {(data.progressNotes?.items?.length ?? 0) > 0 && (() => {
        const notes = data.progressNotes!.items
        // Show flagged first, then most recent — cap at 4
        const sorted = [...notes].sort((a, b) => {
          if (a.flagged && !b.flagged) return -1
          if (!a.flagged && b.flagged) return 1
          return 0
        }).slice(0, 4)

        const noteTypeBadge = (type: string) => {
          switch (type) {
            case "Nursing Note": return "bg-blue-500/10 text-blue-600 dark:text-blue-400"
            case "Provider Note": return "bg-purple-500/10 text-purple-600 dark:text-purple-400"
            case "Social Work": return "bg-teal-500/10 text-teal-600 dark:text-teal-400"
            case "Dietary": return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            default: return "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"
          }
        }

        return (
          <GlassCard className="!p-4 space-y-3">
            <CardHeader icon={FileEdit} title="Recent Clinical Notes" badgeCount={notes.length} badgeTone="neutral" />
            <ul className="space-y-2.5">
              {sorted.map((note) => (
                <li key={note.id} className="flex items-start gap-2 text-xs">
                  {note.flagged && <Sparkles className="mt-0.5 size-3 shrink-0 text-amber-500" />}
                  {!note.flagged && <span className="mt-[5px] inline-block size-1.5 shrink-0 rounded-full bg-[var(--muted-foreground)]/30" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Link href={`/residents/${note.residentId}`} className="font-medium text-[var(--primary)] hover:underline">
                        {note.residentName}
                      </Link>
                      <span className="text-[var(--muted-foreground)]">Rm {note.room}</span>
                      <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", noteTypeBadge(note.noteType))}>
                        {note.noteType}
                      </span>
                      <span className="ml-auto shrink-0 text-[0.65rem] text-[var(--muted-foreground)]">
                        {note.author} &middot; {note.timestamp}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[var(--muted-foreground)] line-clamp-1">{note.snippet}</p>
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>
        )
      })()}

      {/* 3c. Monitoring Row: Condition Watch | Hospital Returns | Labs Watch */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Condition Watch */}
        {(data.conditionWatch?.items?.length ?? 0) > 0 && (
          <GlassCard className="!p-4 space-y-3">
            <CardHeader
              icon={Activity}
              title="Condition Watch"
              badgeCount={data.conditionWatch!.items.filter((i) => i.trend === "worsening").length}
              badgeTone="red"
            />
            <ul className="space-y-2.5">
              {data.conditionWatch!.items.map((item) => (
                <li key={item.id} className="space-y-0.5 text-xs">
                  <div className="flex items-center gap-2">
                    <Link href={`/residents/${item.residentId}`} className="font-medium text-[var(--primary)] hover:underline">
                      {item.residentName}
                    </Link>
                    <span className="text-[var(--muted-foreground)]">Rm {item.room}</span>
                    <span
                      className={cn(
                        "ml-auto inline-flex h-4 items-center rounded-full px-1.5 text-[0.6rem] font-semibold",
                        item.trend === "worsening"
                          ? "bg-red-500/15 text-red-600 dark:text-red-400"
                          : item.trend === "stable"
                            ? "bg-amber-400/15 text-amber-600 dark:text-amber-400"
                            : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      )}
                    >
                      {item.trend}
                    </span>
                  </div>
                  <p className="text-[var(--foreground)]">{item.indicator}</p>
                  {item.aiAlert && (
                    <p className="italic text-[var(--muted-foreground)]">{item.aiAlert}</p>
                  )}
                </li>
              ))}
            </ul>
          </GlassCard>
        )}

        {/* Hospital Returns */}
        {(data.hospitalReturns?.items?.length ?? 0) > 0 && (
          <GlassCard className="!p-4 space-y-3">
            <CardHeader icon={Building2} title="Hospital Returns" badgeCount={data.hospitalReturns!.items.length} badgeTone="neutral" />
            {data.hospitalReturns!.items.map((item) => (
              <div key={item.id} className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <Link href={`/residents/${item.residentId}`} className="font-medium text-[var(--primary)] hover:underline">
                    {item.residentName}
                  </Link>
                  <span className="text-[var(--muted-foreground)]">Rm {item.room}</span>
                  <span
                    className={cn(
                      "ml-auto inline-flex h-4 items-center rounded-full px-1.5 text-[0.6rem] font-semibold",
                      item.followUpStatus === "On Track"
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                        : item.followUpStatus === "Needs Attention"
                          ? "bg-amber-400/15 text-amber-600 dark:text-amber-400"
                          : "bg-red-500/15 text-red-600 dark:text-red-400"
                    )}
                  >
                    {item.followUpStatus}
                  </span>
                </div>
                <p className="text-[var(--foreground)]">{item.diagnosis} &middot; returned {item.returnDate}</p>
                <p className="text-[var(--muted-foreground)]">{item.daysSinceReturn} days since return</p>
                <p className="text-[var(--muted-foreground)]">{item.nextAction}</p>
              </div>
            ))}
          </GlassCard>
        )}

        {/* Labs Watch */}
        {(data.labsWatch?.items?.length ?? 0) > 0 && (() => {
          const labs = data.labsWatch!.items
          const pendingCount = labs.filter((l) => l.status === "pending").length
          const abnormalCount = labs.filter((l) => l.status === "abnormal" || l.status === "critical").length
          // Show top 3 highest-signal items (abnormal/critical/pending, skip normal)
          const actionable = labs.filter((l) => l.status !== "normal").slice(0, 3)

          const labStatusBadge = (status: string) => {
            switch (status) {
              case "pending": return "bg-blue-500/10 text-blue-600 dark:text-blue-400"
              case "abnormal": return "bg-amber-400/15 text-amber-600 dark:text-amber-400"
              case "critical": return "bg-red-500/15 text-red-600 dark:text-red-400"
              case "normal": return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              default: return "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"
            }
          }

          return (
            <GlassCard className="!p-4 space-y-3">
              <CardHeader icon={TestTubes} title="Labs Watch" badgeCount={pendingCount + abnormalCount} badgeTone={abnormalCount > 0 ? "amber" : "neutral"} />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <MiniStat value={pendingCount} label="pending" />
                <MiniStat value={abnormalCount} label="abnormal" tone="amber" />
              </div>
              <ul className="space-y-2.5">
                {actionable.map((item) => (
                  <li key={item.id} className="space-y-0.5 text-xs">
                    <div className="flex items-center gap-2">
                      <Link href={`/residents/${item.residentId}`} className="font-medium text-[var(--primary)] hover:underline">
                        {item.residentName}
                      </Link>
                      <span className="text-[var(--muted-foreground)]">{item.testName}</span>
                      <span
                        className={cn(
                          "ml-auto inline-flex h-4 items-center rounded-full px-1.5 text-[0.6rem] font-semibold",
                          labStatusBadge(item.status)
                        )}
                      >
                        {item.status}
                      </span>
                    </div>
                    {item.flagNote && (
                      <p className="text-[var(--muted-foreground)]">{item.flagNote}</p>
                    )}
                  </li>
                ))}
              </ul>
            </GlassCard>
          )
        })()}
      </div>

      {/* 4. High-Risk Residents */}
      <GlassCard className="!p-4 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="size-4 text-[var(--muted-foreground)]" />
          <span className="text-sm font-semibold text-[var(--foreground)]">High-Risk Residents</span>
          <span
            className={cn(
              "ml-auto inline-flex h-5 items-center rounded-full px-1.5 text-[0.65rem] font-semibold tabular-nums",
              criticalHighRisk > 0
                ? "bg-red-500/15 text-red-600 dark:text-red-400"
                : "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"
            )}
          >
            {criticalHighRisk} critical
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.highRiskResidents.items.map((resident) => (
            <div
              key={resident.id}
              className="space-y-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)]/40 p-3"
            >
              <div className="flex items-center gap-2">
                <Link
                  href={`/residents/${resident.residentId}`}
                  className="text-sm font-semibold text-[var(--primary)] hover:underline"
                >
                  {resident.name}
                </Link>
                <Badge variant="outline" className="ml-auto h-4 px-1.5 text-[0.6rem]">
                  {resident.room}
                </Badge>
              </div>

              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "inline-block size-1.5 rounded-full",
                    resident.severity === "critical" ? "bg-red-500" : "bg-amber-400"
                  )}
                />
                <span className="text-[0.65rem] font-medium text-[var(--muted-foreground)]">
                  {resident.severity === "critical" ? "Critical" : "Elevated"}
                </span>
              </div>

              <p className="text-xs text-[var(--muted-foreground)] line-clamp-2">
                {resident.riskReason}
              </p>

              <div className="flex flex-wrap gap-1 pt-0.5">
                {resident.tags.map((tag) => (
                  <span
                    key={tag}
                    className={cn(
                      "inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium",
                      tagColor(tag)
                    )}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 5. Shift Handoff */}
      <GlassCard className="!p-4 space-y-2.5">
        <div className="flex items-center gap-2">
          <ArrowRightLeft className="size-4 text-[var(--muted-foreground)]" />
          <span className="text-sm font-semibold text-[var(--foreground)]">Shift Handoff</span>
          <Badge variant="outline" className="ml-auto h-4 px-1.5 text-[0.6rem]">
            {data.clinicalHandoff.shiftName}
          </Badge>
        </div>

        <ul className="space-y-1.5">
          {data.clinicalHandoff.items.map((item) => (
            <li key={item.id} className="flex items-start gap-2 text-xs text-[var(--foreground)]">
              <span
                className="mt-[5px] inline-block size-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="leading-relaxed">{item.text}</span>
            </li>
          ))}
        </ul>

        <p className="text-[0.65rem] text-[var(--muted-foreground)]">
          Prepared by {data.clinicalHandoff.preparedBy}
        </p>
      </GlassCard>
    </div>
  )
}
