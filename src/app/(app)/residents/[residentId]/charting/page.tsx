"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import {
  ArrowRight,
  Clock3,
  FileText,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
import { getResidentChartingData } from "@/data/charting"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

function StatChip({
  icon: Icon,
  value,
  label,
  tone,
}: {
  icon: React.ElementType
  value: number | string
  label: string
  tone: "red" | "amber" | "blue" | "muted"
}) {
  const valueColor =
    tone === "red"
      ? "text-red-600 dark:text-red-400"
      : tone === "amber"
        ? "text-amber-600 dark:text-amber-400"
        : tone === "blue"
          ? "text-blue-600 dark:text-blue-400"
          : "text-[var(--muted-foreground)]"

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-2.5 py-1 text-[0.7rem] leading-none">
      <Icon className="size-3 text-[var(--muted-foreground)]" />
      <span className={cn("font-semibold tabular-nums", valueColor)}>{value}</span>
      <span className="text-[var(--muted-foreground)]">{label}</span>
    </span>
  )
}

function noteTypeBadge(type: string) {
  switch (type) {
    case "Incident Note":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
    case "Clinical Note":
      return "bg-blue-500/10 text-blue-600 dark:text-blue-400"
    case "Behavior Note":
      return "bg-purple-500/10 text-purple-600 dark:text-purple-400"
    case "Family Follow-Up":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    case "Provider Note":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    case "Care Tracker":
      return "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
    case "Admission Follow-Up":
      return "bg-[#76FB91]/10 text-[#33b857]"
    case "Late Entry":
      return "bg-orange-500/10 text-orange-600 dark:text-orange-400"
    default:
      return "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"
  }
}

export default function ResidentChartingPage() {
  const params = useParams()
  const { currentCommunity } = useCommunity()
  const residentId = params.residentId as string
  const resident = getResident(currentCommunity.id, residentId)
  const charting = getResidentChartingData(currentCommunity.id, residentId)

  if (!resident) return null

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap gap-2">
        <StatChip icon={FileText} value={charting.summary.notesLast7Days} label="notes last 7d" tone="muted" />
        <StatChip icon={ShieldAlert} value={charting.summary.flaggedNotes} label="flagged" tone="red" />
        <StatChip icon={Users} value={charting.summary.familyTouches} label="family touches" tone="amber" />
        <StatChip icon={Clock3} value={charting.summary.openClinicalLoops} label="open loops" tone="blue" />
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2">
        <Sparkles className="size-3.5 shrink-0 text-blue-500" />
        <p className="text-xs text-[var(--foreground)]">{charting.aiSignals.join(" · ")}</p>
      </div>

      <GlassCard className="!p-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[var(--foreground)]">Chart Timeline</h2>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              Time-stamped resident notes, follow-ups, and cross-module documentation.
            </p>
          </div>
          <div className="text-xs text-[var(--muted-foreground)]">
            Last chart entry: <span className="font-medium text-[var(--foreground)]">{charting.summary.lastEntry}</span>
          </div>
        </div>
      </GlassCard>

      <div className="space-y-4">
        {charting.notes.map((note) => (
          <GlassCard key={note.id} className="!p-4 space-y-4">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium", noteTypeBadge(note.noteType))}>
                    {note.noteType}
                  </span>
                  {note.flagged && (
                    <Badge className="h-5 border-0 bg-amber-500/15 text-amber-600 dark:text-amber-400">
                      Priority
                    </Badge>
                  )}
                  {note.lateEntry && (
                    <Badge className="h-5 border-0 bg-orange-500/15 text-orange-600 dark:text-orange-400">
                      Late entry
                    </Badge>
                  )}
                </div>

                <h3 className="mt-2 text-sm font-semibold text-[var(--foreground)]">{note.summary}</h3>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.7rem] text-[var(--muted-foreground)]">
                  <span>{note.author}</span>
                  <span>&middot;</span>
                  <span>{note.timestamp}</span>
                  <span>&middot;</span>
                  <span>{note.room}</span>
                </div>
              </div>

              {note.linkedModule && (
                <Link
                  href={note.linkedModule.href}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline"
                >
                  <span>{note.linkedModule.label}</span>
                  <ArrowRight className="size-3" />
                </Link>
              )}
            </div>

            <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 px-3 py-3">
              <p className="text-sm leading-6 text-[var(--foreground)]">{note.body}</p>
            </div>

            {note.lateEntry && (
              <div className="rounded-xl border border-orange-500/20 bg-orange-500/[0.04] px-3 py-3">
                <div className="flex items-center gap-2 text-xs font-medium text-orange-600 dark:text-orange-400">
                  <MessageSquare className="size-3.5" />
                  Late-entry detail
                </div>
                <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                  Original event: {note.lateEntry.originalDate} · {note.lateEntry.reason}
                </p>
              </div>
            )}

            {note.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-[0.65rem] text-[var(--muted-foreground)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
