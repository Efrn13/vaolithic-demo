"use client"

import Link from "next/link"
import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Stethoscope, Phone, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const physicians = [
  {
    name: "Dr. James Nguyen",
    initials: "JN",
    specialty: "Geriatrics / Memory Care",
    phone: "(805) 555-0301",
    lastContact: "Today 11:30 AM",
    pendingOrders: 1,
    pendingDetail: "Margaret Thompson fall prevention protocol",
  },
  {
    name: "Dr. Sarah Patel",
    initials: "SP",
    specialty: "Internal Medicine",
    phone: "(805) 555-0302",
    lastContact: "Today 9:00 AM",
    pendingOrders: 2,
    pendingDetail: "Garcia Furosemide, Washington renal panel",
  },
]

const recentMessages = [
  {
    physician: "Dr. Sarah Patel",
    subject: "Furosemide 40mg → 60mg dosage adjustment",
    residentName: "Robert Garcia",
    residentId: "r-004",
    preview: "Pending signature. Please confirm timing with evening med pass. Monitor for hypotension.",
    time: "Today 9:00 AM",
    type: "Order" as const,
  },
  {
    physician: "Dr. James Nguyen",
    subject: "Fall prevention protocol update — bed alarm + non-slip footwear",
    residentName: "Margaret Thompson",
    residentId: "r-005",
    preview: "Ordered following 2:30 AM fall incident. PT reassessment should be scheduled within 48 hours.",
    time: "Today 11:30 AM",
    type: "Protocol" as const,
  },
  {
    physician: "Dr. Sarah Patel",
    subject: "AM rounds summary — AL wing, 2 orders pending",
    residentName: undefined,
    residentId: undefined,
    preview: "AL rounds complete. Signed 4 orders. Garcia Furosemide and Washington renal panel still pending review.",
    time: "Today 8:45 AM",
    type: "Note" as const,
  },
  {
    physician: "Dr. James Nguyen",
    subject: "Behavioral assessment completed — agitation increasing",
    residentName: "Harold Mitchell",
    residentId: "r-002",
    preview: "Agitation episodes up 40% over 7 days. Sundowning pattern confirmed. Consider Trazodone 50mg → 75mg.",
    time: "Today 11:30 AM",
    type: "Note" as const,
  },
  {
    physician: "Dr. James Nguyen",
    subject: "Carbidopa-Levodopa timing adjustment — 8am/1pm/6pm schedule",
    residentName: "Dorothy Campbell",
    residentId: "r-007",
    preview: "Shifting dosing schedule to better align with motor function peaks. Monitor for breakthrough tremor.",
    time: "Mar 15, 2026",
    type: "Order" as const,
  },
]

function getTypeStyle(type: string) {
  switch (type) {
    case "Order":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    case "Protocol":
      return "bg-blue-400/10 text-blue-600 dark:text-blue-400"
    case "Note":
      return "bg-purple-500/10 text-purple-600 dark:text-purple-400"
    default:
      return "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"
  }
}

export default function PhysicianCommunicationPage() {
  const { currentCommunity } = useCommunity()

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Physician Communication"
        description={currentCommunity.name}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Physician Directory */}
        <GlassCard className="!p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Stethoscope className="size-4 text-[var(--muted-foreground)]" />
            <span className="text-sm font-semibold text-[var(--foreground)]">Physician Directory</span>
          </div>
          <div className="space-y-2">
            {physicians.map((physician) => (
              <div
                key={physician.name}
                className="flex items-center gap-3 rounded-lg border border-[var(--border)]/50 p-3 transition-colors hover:bg-[var(--muted)]/30"
              >
                <div className="flex size-9 items-center justify-center rounded-full bg-[var(--primary)]/10 text-xs font-semibold text-[var(--primary)]">
                  {physician.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[var(--foreground)]">{physician.name}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{physician.specialty}</p>
                </div>
                <div className="shrink-0 space-y-1 text-right">
                  <div className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                    <Phone className="size-3" />
                    {physician.phone}
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <div className="flex items-center gap-1 text-[0.65rem] text-[var(--muted-foreground)]">
                      <Clock className="size-2.5" />
                      {physician.lastContact}
                    </div>
                    {physician.pendingOrders > 0 && (
                      <Badge
                        variant="secondary"
                        className="text-[0.55rem] bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      >
                        {physician.pendingOrders} pending
                      </Badge>
                    )}
                  </div>
                  {physician.pendingOrders > 0 && (
                    <p className="text-[0.6rem] text-[var(--muted-foreground)]">
                      {physician.pendingDetail}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent Physician Messages */}
        <GlassCard className="!p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[var(--foreground)]">Recent Physician Messages</span>
            <span className="ml-auto inline-flex h-5 items-center rounded-full bg-[var(--muted)]/60 px-1.5 text-[0.65rem] font-semibold tabular-nums text-[var(--muted-foreground)]">
              {recentMessages.length}
            </span>
          </div>
          <div className="space-y-2">
            {recentMessages.map((message, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[var(--border)]/50 p-3 transition-colors hover:bg-[var(--muted)]/30"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    {message.physician}
                  </span>
                  <Badge
                    variant="secondary"
                    className={cn("text-[0.55rem]", getTypeStyle(message.type))}
                  >
                    {message.type}
                  </Badge>
                  <span className="ml-auto text-[0.65rem] text-[var(--muted-foreground)]">
                    {message.time}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--foreground)]">
                  {message.subject}
                  {message.residentId && message.residentName && (
                    <>
                      {" · "}
                      <Link
                        href={`/residents/${message.residentId}`}
                        className="font-medium text-[var(--primary)] hover:underline"
                      >
                        {message.residentName}
                      </Link>
                    </>
                  )}
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted-foreground)] line-clamp-1">
                  {message.preview}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
