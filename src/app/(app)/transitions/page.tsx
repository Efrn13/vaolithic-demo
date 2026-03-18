"use client"

import Link from "next/link"
import {
  ArrowRightLeft, Sparkles, Calendar,
  CheckCircle2, XCircle, ArrowRight,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getTransitionsData } from "@/data/transitions"
import type { TransitionType, TransitionStatus, CrossFunctionalTag } from "@/data/transitions"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { cn } from "@/lib/utils"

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

/* --- Type badge --------------------------------------------------------- */
function TypeBadge({ type }: { type: TransitionType }) {
  const styles: Record<TransitionType, string> = {
    "move-in": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    "move-out": "bg-red-500/10 text-red-600 dark:text-red-400",
    "hospital-return": "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    loa: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    "internal-transfer": "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  }
  const labels: Record<TransitionType, string> = {
    "move-in": "Move-In",
    "move-out": "Move-Out",
    "hospital-return": "Hospital Return",
    loa: "LOA Return",
    "internal-transfer": "Transfer",
  }
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[type])}>
      {labels[type]}
    </span>
  )
}

/* --- Status badge ------------------------------------------------------- */
function StatusBadge({ status }: { status: TransitionStatus }) {
  const styles: Record<TransitionStatus, string> = {
    blocked: "bg-red-500/10 text-red-600 dark:text-red-400",
    "in-progress": "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    scheduled: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    completed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  }
  const labels: Record<TransitionStatus, string> = {
    blocked: "Blocked",
    "in-progress": "In Progress",
    scheduled: "Scheduled",
    completed: "Completed",
  }
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[status])}>
      {labels[status]}
    </span>
  )
}

/* --- Cross-functional tag ----------------------------------------------- */
function CrossTag({ tag }: { tag: CrossFunctionalTag }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--border)]/50 px-1.5 py-0.5 text-[0.55rem] text-[var(--muted-foreground)]">
      {tag}
    </span>
  )
}

/* ======================================================================== */
export default function TransitionsPage() {
  const { currentCommunity } = useCommunity()
  const data = getTransitionsData(currentCommunity.id)

  return (
    <div className="space-y-6 p-6">
      {/* ── Header + stat chips ────────────────────────────────── */}
      <div>
        <PageHeader
          title="Transitions"
          description={`Move-ins, returns & LOA tracking for ${currentCommunity.name}`}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <StatChip icon={ArrowRightLeft} count={data.summary.activeTransitions} label="active" tone="muted" />
          <StatChip icon={XCircle} count={data.summary.blocked} label="blocked" tone="red" />
          <StatChip icon={Calendar} count={data.summary.completingThisWeek} label="this week" tone="amber" />
          <StatChip icon={CheckCircle2} count={data.summary.recentlyCompleted} label="completed" tone="muted" />
        </div>
      </div>

      {/* ── AI signal strip ────────────────────────────────────── */}
      {data.aiSignals.length > 0 && (
        <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-amber-500" />
          <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
            {data.aiSignals.join(" · ")}
          </p>
        </div>
      )}

      {/* ── Active Transitions ─────────────────────────────────── */}
      {data.activeTransitions.length > 0 && (
        <GlassCard className="!p-4">
          <CardHeader icon={ArrowRightLeft} title="Active Transitions" badgeCount={data.activeTransitions.length} badgeTone="amber" />
          <div className="mt-3 space-y-3">
            {data.activeTransitions.map((tr) => (
              <div key={tr.id} className="rounded-lg border border-[var(--border)]/50 p-3">
                {/* Row 1: badges + resident info */}
                <div className="flex flex-wrap items-center gap-2">
                  <TypeBadge type={tr.type} />
                  <StatusBadge status={tr.status} />
                  <span className="text-xs font-semibold text-[var(--foreground)]">{tr.resident}</span>
                  <span className="text-[0.65rem] font-mono text-[var(--muted-foreground)]">{tr.unit}</span>
                  <span className="inline-flex items-center rounded-full border border-[var(--border)]/50 px-1.5 py-0.5 text-[0.55rem] text-[var(--muted-foreground)]">
                    {tr.careLevel}
                  </span>
                </div>

                {/* Row 2: date + owner */}
                <div className="mt-1.5 flex items-center gap-3 text-[0.65rem] text-[var(--muted-foreground)]">
                  <span className="flex items-center gap-1">
                    <Calendar className="size-2.5" />
                    {tr.date}
                  </span>
                  <span>{tr.owner}</span>
                </div>

                {/* Row 3: cross-functional tags */}
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {tr.crossFunctional.map((tag) => (
                    <CrossTag key={tag} tag={tag} />
                  ))}
                </div>

                {/* Blockers */}
                {tr.blockers.length > 0 && (
                  <div className="mt-2 flex items-start gap-1.5">
                    <XCircle className="mt-0.5 size-3 shrink-0 text-red-500" />
                    <p className="text-[0.65rem] font-medium text-red-600 dark:text-red-400">
                      {tr.blockers.join(", ")}
                    </p>
                  </div>
                )}

                {/* Next action + AI pill */}
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <p className="text-[0.65rem] text-[var(--muted-foreground)]">
                    <span className="font-medium text-[var(--foreground)]">Next:</span> {tr.nextAction}
                  </p>
                  {tr.aiAction && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[0.6rem] font-medium text-amber-700 dark:text-amber-300">
                      <Sparkles className="size-2.5" />
                      {tr.aiAction.label}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* ── Recent Completions ─────────────────────────────────── */}
      {data.recentCompletions.length > 0 && (
        <GlassCard className="!p-4">
          <CardHeader icon={CheckCircle2} title="Recent Completions" badgeCount={data.recentCompletions.length} badgeTone="neutral" />
          <div className="mt-3 space-y-2">
            {data.recentCompletions.map((tr) => (
              <div key={tr.id} className="flex items-center gap-2 rounded-lg border border-[var(--border)]/50 px-3 py-2">
                <TypeBadge type={tr.type} />
                <span className="text-xs font-medium text-[var(--foreground)]">{tr.resident}</span>
                <span className="text-[0.65rem] font-mono text-[var(--muted-foreground)]">{tr.unit}</span>
                <span className="inline-flex items-center rounded-full border border-[var(--border)]/50 px-1.5 py-0.5 text-[0.55rem] text-[var(--muted-foreground)]">
                  {tr.careLevel}
                </span>
                <span className="ml-auto text-[0.65rem] text-[var(--muted-foreground)]">{tr.date}</span>
                <StatusBadge status={tr.status} />
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-end">
            <FooterCTA href="/referrals" label="View all admissions" />
          </div>
        </GlassCard>
      )}
    </div>
  )
}
