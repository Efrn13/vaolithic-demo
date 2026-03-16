"use client"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Mail,
  MessageSquare,
  Megaphone,
  Users,
  PenSquare,
} from "lucide-react"

const messages = [
  { sender: "Dr. Sarah Mitchell", initials: "SM", subject: "Medication change for R. Morrison", preview: "I'd like to adjust the Warfarin dosage based on the latest INR results...", time: "10 min ago", unread: true },
  { sender: "Jennifer Adams", initials: "JA", subject: "Shift coverage needed - Saturday", preview: "We have an open CNA position for Saturday morning shift. Can anyone pick it up?", time: "25 min ago", unread: true },
  { sender: "Margaret Wilson (Family)", initials: "MW", subject: "Visit schedule question", preview: "Hi, I wanted to confirm the visiting hours for this weekend. My mother...", time: "1 hour ago", unread: true },
  { sender: "David Kim", initials: "DK", subject: "Monthly compliance report ready", preview: "The March compliance report has been compiled and is ready for your review...", time: "2 hours ago", unread: false },
  { sender: "Lisa Rodriguez", initials: "LR", subject: "New admission paperwork - J. Peterson", preview: "All intake documents for James Peterson have been processed and filed...", time: "3 hours ago", unread: false },
  { sender: "Robert Chen (Family)", initials: "RC", subject: "Care plan discussion request", preview: "We'd like to schedule a meeting to discuss my father's care plan updates...", time: "Yesterday", unread: false },
  { sender: "Amanda White", initials: "AW", subject: "Activities calendar - April", preview: "Please review the proposed activities calendar for April. I've added several...", time: "Yesterday", unread: false },
  { sender: "Mark Davis", initials: "MD", subject: "Maintenance: HVAC inspection complete", preview: "The quarterly HVAC inspection has been completed. All units passed except...", time: "2 days ago", unread: false },
]

export default function CommunicationsPage() {
  const unreadCount = messages.filter(m => m.unread).length

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Communications"
        description="Messages, announcements, and notifications"
      >
        <Button size="sm" className="gap-1.5">
          <PenSquare className="size-3.5" />
          New Message
        </Button>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Unread Messages"
          value={unreadCount}
          subtitle="Requires attention"
          icon={<Mail className="size-5" />}
        />
        <StatCard
          title="Active Threads"
          value={12}
          subtitle="Ongoing conversations"
          icon={<MessageSquare className="size-5" />}
        />
        <StatCard
          title="Announcements"
          value={3}
          subtitle="This week"
          icon={<Megaphone className="size-5" />}
        />
        <StatCard
          title="Family Messages"
          value={5}
          subtitle="Pending responses"
          trend={{ value: 15, label: "vs last week" }}
          icon={<Users className="size-5" />}
        />
      </div>

      {/* Message Inbox */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Message Inbox</h3>
          <Badge variant="secondary" className="text-xs">{unreadCount} unread</Badge>
        </div>
        <div className="divide-y divide-border/30">
          {messages.map((message, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 px-2 py-3 rounded-lg transition-colors hover:bg-muted/30 cursor-pointer"
            >
              {/* Unread dot */}
              <div className="mt-2 w-2 shrink-0">
                {message.unread && (
                  <div className="size-2 rounded-full bg-primary" />
                )}
              </div>

              {/* Avatar */}
              <div className={`flex size-9 items-center justify-center rounded-full text-xs font-semibold shrink-0 ${
                message.unread ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
              }`}>
                {message.initials}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`text-sm truncate ${message.unread ? "font-semibold text-foreground" : "font-medium text-foreground"}`}>
                    {message.sender}
                  </p>
                </div>
                <p className={`text-sm truncate ${message.unread ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                  {message.subject}
                </p>
                <p className="text-xs text-muted-foreground truncate">{message.preview}</p>
              </div>

              {/* Time */}
              <span className="shrink-0 text-[0.65rem] text-muted-foreground mt-1">{message.time}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
