"use client"

import Link from "next/link"
import { useCommunity } from "@/providers/community-provider"
import { getCommunicationsData } from "@/data/communications"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Users, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const familyMembers = [
  {
    name: "Linda Garcia",
    initials: "LG",
    relationship: "Daughter",
    residentName: "Robert Garcia",
    residentId: "r-004",
    room: "305-A",
    lastActivity: "Today 10:15 AM",
    channel: "Portal",
    status: "Active" as const,
  },
  {
    name: "James Thompson",
    initials: "JT",
    relationship: "Son",
    residentName: "Margaret Thompson",
    residentId: "r-005",
    room: "214-B",
    lastActivity: "Today 8:15 AM",
    channel: "Phone",
    status: "Active" as const,
  },
  {
    name: "Susan Mitchell",
    initials: "SM",
    relationship: "Wife",
    residentName: "Harold Mitchell",
    residentId: "r-002",
    room: "MC-12",
    lastActivity: "Yesterday",
    channel: "Portal",
    status: "Active" as const,
  },
  {
    name: "Michael Vance",
    initials: "MV",
    relationship: "Son",
    residentName: "Eleanor Vance",
    residentId: "r-001",
    room: "204-A",
    lastActivity: "Mar 14, 2026",
    channel: "Email",
    status: "Active" as const,
  },
  {
    name: "Richard Campbell",
    initials: "RC",
    relationship: "Son",
    residentName: "Dorothy Campbell",
    residentId: "r-007",
    room: "MC-08",
    lastActivity: "Mar 13, 2026",
    channel: "Portal",
    status: "Active" as const,
  },
]

function UrgencyDot({ level }: { level: string }) {
  const bg =
    level === "high" ? "bg-red-500"
      : level === "medium" ? "bg-amber-400"
        : "bg-emerald-500"
  return <span className={cn("mt-[5px] inline-block size-1.5 shrink-0 rounded-full", bg)} />
}

export default function FamilyPortalPage() {
  const { currentCommunity } = useCommunity()
  const data = getCommunicationsData(currentCommunity.id)
  const familyThreads = data.threads.filter((t) => t.category === "family")

  return (
    <div className="space-y-6 p-6">
      <PageHeader title="Family Portal" description={currentCommunity.name}>
        <Badge
          variant="secondary"
          className="text-xs font-medium bg-[var(--accent)] text-[var(--foreground)]"
        >
          {familyMembers.length} Active Members
        </Badge>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Active Family Members */}
        <GlassCard className="!p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Users className="size-4 text-[var(--muted-foreground)]" />
            <span className="text-sm font-semibold text-[var(--foreground)]">Active Family Members</span>
          </div>
          <div className="space-y-2">
            {familyMembers.map((member) => (
              <div
                key={member.name}
                className="flex items-center gap-3 rounded-lg border border-[var(--border)]/50 p-3 transition-colors hover:bg-[var(--muted)]/30"
              >
                <div className="flex size-9 items-center justify-center rounded-full bg-[var(--primary)]/10 text-xs font-semibold text-[var(--primary)]">
                  {member.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[var(--foreground)]">{member.name}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {member.relationship} of{" "}
                    <Link
                      href={`/residents/${member.residentId}`}
                      className="font-medium text-[var(--primary)] hover:underline"
                    >
                      {member.residentName}
                    </Link>
                    <span className="text-[var(--muted-foreground)]"> · Rm {member.room}</span>
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="flex items-center gap-1 text-[0.65rem] text-[var(--muted-foreground)]">
                    <Clock className="size-2.5" />
                    {member.lastActivity}
                  </div>
                  <Badge
                    variant="secondary"
                    className="mt-1 text-[0.55rem] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  >
                    {member.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Family Threads */}
        <GlassCard className="!p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[var(--foreground)]">Family Communication Threads</span>
            <span className="ml-auto inline-flex h-5 items-center rounded-full bg-[var(--muted)]/60 px-1.5 text-[0.65rem] font-semibold tabular-nums text-[var(--muted-foreground)]">
              {familyThreads.length}
            </span>
          </div>
          <div className="space-y-2">
            {familyThreads.map((thread) => (
              <div
                key={thread.id}
                className="rounded-lg border border-[var(--border)]/50 p-3 transition-colors hover:bg-[var(--muted)]/30"
              >
                <div className="flex items-center gap-2">
                  <UrgencyDot level={thread.urgency} />
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    {thread.participants.join(", ")}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.6rem] font-medium",
                      thread.status === "needs-response"
                        ? "bg-red-500/10 text-red-600 dark:text-red-400"
                        : thread.status === "resolved"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-blue-400/10 text-blue-600 dark:text-blue-400"
                    )}
                  >
                    {thread.status === "needs-response" ? "Needs Response"
                      : thread.status === "resolved" ? "Resolved"
                        : "In Progress"}
                  </span>
                  <span className="ml-auto text-[0.65rem] text-[var(--muted-foreground)]">
                    {thread.lastMessageTime}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--foreground)]">
                  {thread.subject}
                  {thread.residentId && thread.residentName && (
                    <>
                      {" · "}
                      <Link
                        href={`/residents/${thread.residentId}`}
                        className="font-medium text-[var(--primary)] hover:underline"
                      >
                        {thread.residentName}
                      </Link>
                    </>
                  )}
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted-foreground)] line-clamp-1">
                  {thread.lastMessagePreview}
                </p>
                <p className="mt-0.5 text-[0.65rem] text-[var(--muted-foreground)]">
                  Owner: {thread.owner}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
