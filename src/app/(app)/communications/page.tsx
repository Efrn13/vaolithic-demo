"use client"

import { useState } from "react"
import Link from "next/link"
import {
  MessageSquare, AlertTriangle, Users, ArrowRightLeft, Sparkles,
  Mail, Phone, Globe, Send, ArrowRight, Inbox, Clock,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getCommunicationsData } from "@/data/communications"
import type { CommunicationsThread } from "@/data/communications"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { cn } from "@/lib/utils"

/* --- Urgency dot -------------------------------------------------------- */
function UrgencyDot({ level }: { level: string }) {
  const bg =
    level === "high" ? "bg-red-500"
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

/* --- Footer CTA --------------------------------------------------------- */
function FooterCTA({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline">
      <span>{label}</span>
      <ArrowRight className="size-3" />
    </Link>
  )
}

/* --- Category badge ----------------------------------------------------- */
function CategoryBadge({ category }: { category: string }) {
  const styles: Record<string, string> = {
    family: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    internal: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    escalation: "bg-red-500/10 text-red-600 dark:text-red-400",
    transition: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  }
  const labels: Record<string, string> = {
    family: "Family",
    internal: "Internal",
    escalation: "Escalation",
    transition: "Transition",
  }
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[category] ?? "")}>
      {labels[category] ?? category}
    </span>
  )
}

/* --- Status badge ------------------------------------------------------- */
function StatusBadge({ status, detail }: { status: string; detail?: string }) {
  const styles: Record<string, string> = {
    "needs-response": "bg-red-500/10 text-red-600 dark:text-red-400",
    escalated: "bg-amber-400/15 text-amber-600 dark:text-amber-400",
    "in-progress": "bg-blue-400/10 text-blue-600 dark:text-blue-400",
    resolved: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  }
  const labels: Record<string, string> = {
    "needs-response": "Needs Response",
    escalated: "Escalated",
    "in-progress": "In Progress",
    resolved: "Resolved",
  }
  const label = labels[status] ?? status
  const displayText = detail && status === "escalated" ? `${label} · ${detail}` : label
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium", styles[status] ?? "")}>
      {displayText}
    </span>
  )
}

/* --- Channel icon ------------------------------------------------------- */
function ChannelIcon({ channel }: { channel: string }) {
  const icons: Record<string, React.ElementType> = {
    portal: Globe,
    phone: Phone,
    internal: ArrowRightLeft,
    email: Mail,
    sms: Send,
  }
  const Icon = icons[channel] ?? Globe
  return <Icon className="size-3 text-[var(--muted-foreground)]" />
}

/* --- Age pill ----------------------------------------------------------- */
function AgePill({ label }: { label: string }) {
  const isStale = label.toLowerCase().includes("stale")
  const isDue = label.toLowerCase().includes("due")
  const color = isStale
    ? "text-red-600 dark:text-red-400"
    : isDue
      ? "text-amber-600 dark:text-amber-400"
      : "text-[var(--muted-foreground)]"
  return (
    <span className={cn("inline-flex items-center gap-1 text-[0.6rem] font-medium", color)}>
      <Clock className="size-2.5" />
      {label}
    </span>
  )
}

/* --- Event context badge ------------------------------------------------ */
function EventBadge({ context }: { context: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[var(--foreground)]/5 px-1.5 py-0.5 text-[0.6rem] font-medium text-[var(--muted-foreground)]">
      {context}
    </span>
  )
}

/* --- Inline AI action label --------------------------------------------- */
function getAiActionLabel(category: string, type: string): string {
  if (type === "flag") return "AI Flagged"
  if (type === "summarize") {
    if (category === "internal") return "Summarize Handoff"
    return "Summarize Thread"
  }
  // type === "draft"
  switch (category) {
    case "family": return "Draft Family Update"
    case "internal": return "Summarize Handoff"
    case "escalation": return "Generate Escalation Summary"
    case "transition": return "Draft Move-In Update"
    default: return "Draft Reply"
  }
}

/* --- Thread row --------------------------------------------------------- */
interface ThreadMeta {
  ageLabel?: string
  eventContext?: string
  escalationDetail?: string
}

function ThreadRow({ thread, aiSuggestion, meta }: {
  thread: CommunicationsThread
  aiSuggestion?: { type: "draft" | "summarize" | "flag"; description: string }
  meta?: ThreadMeta
}) {
  return (
    <div className="flex items-start gap-2 py-2.5 text-xs">
      {thread.unread && (
        <span className="mt-[5px] inline-block size-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
      )}
      {!thread.unread && <span className="inline-block w-1.5 shrink-0" />}
      <UrgencyDot level={thread.urgency} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-medium text-[var(--foreground)]">
            {thread.participants.join(", ")}
          </span>
          <CategoryBadge category={thread.category} />
          <StatusBadge status={thread.status} detail={meta?.escalationDetail} />
          <ChannelIcon channel={thread.channel} />
          {meta?.eventContext && <EventBadge context={meta.eventContext} />}
          <span className="ml-auto shrink-0 text-[0.65rem] text-[var(--muted-foreground)]">
            {thread.lastMessageTime}
          </span>
        </div>
        <div className="mt-0.5 flex items-center gap-1.5">
          <span className="text-[var(--foreground)]">{thread.subject}</span>
          {thread.residentId && thread.residentName && (
            <>
              <span className="text-[var(--muted-foreground)]">&middot;</span>
              <Link
                href={`/residents/${thread.residentId}`}
                className="font-medium text-[var(--primary)] hover:underline"
              >
                {thread.residentName}
              </Link>
              {thread.room && (
                <span className="text-[var(--muted-foreground)]">Rm {thread.room}</span>
              )}
            </>
          )}
        </div>
        <p className="mt-0.5 text-[var(--muted-foreground)] line-clamp-1">
          {thread.lastMessagePreview}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <span>
            <span className="text-[var(--muted-foreground)]">Owner </span>
            <span className="font-medium text-[var(--foreground)]">{thread.owner}</span>
          </span>
          <span>
            <span className="text-[var(--muted-foreground)]">Next </span>
            <span className="text-[var(--foreground)]">{thread.nextAction}</span>
          </span>
          {meta?.ageLabel && <AgePill label={meta.ageLabel} />}
          {aiSuggestion && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/8 px-2 py-0.5 text-[0.6rem] font-medium text-amber-600 dark:text-amber-400">
              <Sparkles className="size-2.5" />
              {getAiActionLabel(thread.category, aiSuggestion.type)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

/* === Page Component ===================================================== */
type FilterCategory = "all" | "family" | "internal" | "escalation" | "transition"

export default function CommunicationsPage() {
  const { currentCommunity } = useCommunity()
  const data = getCommunicationsData(currentCommunity.id)
  const [filter, setFilter] = useState<FilterCategory>("all")

  // Build AI suggestion lookup by threadId
  const aiByThread = new Map(
    data.aiSuggestions.map((s) => [s.threadId, s])
  )

  // Thread presentation metadata — aging, event context, escalation detail
  const threadMeta: Record<string, ThreadMeta> = {
    "comm-f1": { ageLabel: "Open 26h", eventContext: "Med Change" },
    "comm-f2": { ageLabel: "Waiting 4h", eventContext: "Post-Fall" },
    "comm-f3": { eventContext: "Care Conference" },
    "comm-f4": { eventContext: "Move-In" },
    "comm-i1": { escalationDetail: "staffing approval pending" },
    "comm-i3": { ageLabel: "Response due today" },
    "comm-e1": { ageLabel: "Open 9h", eventContext: "Post-Fall", escalationDetail: "family complaint" },
    "comm-e2": { ageLabel: "Response due today" },
    "comm-e3": { ageLabel: "Stale >24h", eventContext: "Med Change", escalationDetail: "no response >24h" },
    "comm-t1": { eventContext: "Move-In" },
    "comm-t2": { eventContext: "Hospital Return" },
  }

  // Compute AI signal lines for the compact strip
  const flaggedCount = data.aiSuggestions.filter((s) => s.type === "flag").length
  const draftCount = data.aiSuggestions.filter((s) => s.type === "draft").length
  const staleFamily = data.threads.filter(
    (t) => t.category === "family" && (t.status === "needs-response" || t.status === "escalated")
  ).length
  const aiSignals: string[] = []
  if (data.summary.needsResponse > 0)
    aiSignals.push(`${data.summary.needsResponse} threads need response today`)
  if (staleFamily > 0)
    aiSignals.push(`${staleFamily} family threads at risk of going stale`)
  if (flaggedCount > 0)
    aiSignals.push(`${flaggedCount} escalation flagged for follow-up`)
  if (draftCount > 0)
    aiSignals.push(`${draftCount} draft replies ready to generate`)

  const priorityThreads = data.threads
    .filter((t) => t.status === "needs-response" || t.status === "escalated")
    .sort((a, b) => {
      const order: Record<string, number> = { high: 0, medium: 1, low: 2 }
      return (order[a.urgency] ?? 3) - (order[b.urgency] ?? 3)
    })

  const filteredThreads = data.threads.filter((t) => {
    if (filter === "all") return true
    return t.category === filter
  })

  const filters: { label: string; value: FilterCategory; count: number }[] = [
    { label: "All", value: "all", count: data.threads.length },
    { label: "Family", value: "family", count: data.summary.familyThreads },
    { label: "Internal", value: "internal", count: data.summary.internalThreads },
    { label: "Escalations", value: "escalation", count: data.threads.filter((t) => t.category === "escalation").length },
    { label: "Transitions", value: "transition", count: data.threads.filter((t) => t.category === "transition").length },
  ]

  return (
    <div className="space-y-6 p-6">
      {/* 1. Header */}
      <PageHeader title="Communications" description={currentCommunity.name} />

      {/* 2. Summary stat chips */}
      <div className="flex flex-wrap gap-2">
        <StatChip icon={Inbox} count={data.summary.needsResponse} label="needs response" tone="red" />
        <StatChip icon={AlertTriangle} count={data.summary.escalated} label="escalated" tone="red" />
        <StatChip icon={Users} count={data.summary.familyThreads} label="family" tone="muted" />
        <StatChip icon={ArrowRightLeft} count={data.summary.internalThreads} label="internal" tone="muted" />
        <StatChip icon={Sparkles} count={data.summary.aiDraftsSuggested} label="AI ready" tone="amber" />
      </div>

      {/* 3. AI Signal Strip */}
      {aiSignals.length > 0 && (
        <div className="flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2">
          <Sparkles className="size-3.5 shrink-0 text-amber-500" />
          <p className="text-xs text-[var(--foreground)]">
            {aiSignals.join(" · ")}
          </p>
        </div>
      )}

      {/* 4. Priority Queue */}
      {priorityThreads.length > 0 && (
        <GlassCard className="!p-4 space-y-3">
          <CardHeader icon={AlertTriangle} title="Priority Queue" badgeCount={priorityThreads.length} badgeTone="red" />
          <div className="divide-y divide-[var(--border)]/30">
            {priorityThreads.map((thread) => (
              <ThreadRow key={thread.id} thread={thread} aiSuggestion={aiByThread.get(thread.id)} meta={threadMeta[thread.id]} />
            ))}
          </div>
        </GlassCard>
      )}

      {/* 5. Filter pills */}
      <div className="flex items-center gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              filter === f.value
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--accent)] text-[var(--foreground)]"
            )}
          >
            {f.label}
            <span
              className={cn(
                "inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[0.6rem] font-semibold",
                filter === f.value
                  ? "bg-white/20 text-white"
                  : "bg-[var(--foreground)]/10 text-[var(--foreground)]"
              )}
            >
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* 6. Thread List */}
      <GlassCard className="!p-4 space-y-3">
        <CardHeader icon={MessageSquare} title="All Threads" badgeCount={filteredThreads.length} badgeTone="neutral" />
        <div className="divide-y divide-[var(--border)]/30">
          {filteredThreads.map((thread) => (
            <ThreadRow key={thread.id} thread={thread} aiSuggestion={aiByThread.get(thread.id)} meta={threadMeta[thread.id]} />
          ))}
        </div>
        <div className="flex items-center gap-4 pt-1">
          <FooterCTA href="/communications/family-portal" label="Family Portal" />
          <FooterCTA href="/communications/physician" label="Physician Messages" />
        </div>
      </GlassCard>

    </div>
  )
}
