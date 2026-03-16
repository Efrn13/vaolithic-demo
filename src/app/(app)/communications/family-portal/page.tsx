"use client"

import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Users,
  ArrowRight,
  Clock,
} from "lucide-react"

const familyMembers = [
  { name: "Margaret Wilson", resident: "Dorothy Wilson", relationship: "Daughter", lastLogin: "Today, 9:15 AM", status: "Active" },
  { name: "Robert Chen", resident: "Lily Chen", relationship: "Son", lastLogin: "Yesterday", status: "Active" },
  { name: "Susan Martinez", resident: "Helen Martinez", relationship: "Daughter", lastLogin: "Mar 10, 2025", status: "Active" },
  { name: "James Peterson Jr.", resident: "James Peterson", relationship: "Son", lastLogin: "Mar 8, 2025", status: "Active" },
  { name: "Karen Turner", resident: "William Turner", relationship: "Wife", lastLogin: "Feb 28, 2025", status: "Inactive" },
  { name: "Michael Adams", resident: "Dorothy Adams", relationship: "Son", lastLogin: "Mar 12, 2025", status: "Active" },
]

const recentCommunications = [
  { from: "Margaret Wilson", subject: "Request for care plan meeting", preview: "I'd like to schedule a meeting to discuss my mother's updated care needs...", time: "2 hours ago", resident: "Dorothy Wilson" },
  { from: "Robert Chen", subject: "Medication question", preview: "Can you confirm the new medication schedule for my mother? She mentioned...", time: "Yesterday", resident: "Lily Chen" },
  { from: "Susan Martinez", subject: "Weekend visit confirmation", preview: "Confirming that I will be visiting this Saturday around 2 PM. Will there be any...", time: "2 days ago", resident: "Helen Martinez" },
  { from: "Michael Adams", subject: "Thank you for the update", preview: "Thank you for sending the weekly activity report. It's wonderful to see mom...", time: "3 days ago", resident: "Dorothy Adams" },
  { from: "James Peterson Jr.", subject: "Insurance documentation", preview: "I've uploaded the updated insurance documents to the portal as requested...", time: "4 days ago", resident: "James Peterson" },
]

export default function FamilyPortalPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Family Portal"
        description="Manage family member access and communications"
      >
        <Button variant="outline" size="sm">
          <Users className="size-3.5 mr-1.5" />
          Invite Family
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Active Family Members */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Active Family Members</h3>
            <Badge variant="secondary" className="text-xs">{familyMembers.length} members</Badge>
          </div>
          <div className="space-y-2">
            {familyMembers.map((member) => (
              <div
                key={member.name}
                className="flex items-center gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/30 cursor-pointer"
              >
                <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{member.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {member.relationship} of {member.resident}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1 text-[0.65rem] text-muted-foreground">
                    <Clock className="size-2.5" />
                    {member.lastLogin}
                  </div>
                  <Badge
                    variant="secondary"
                    className={`mt-1 text-[0.55rem] ${
                      member.status === "Active"
                        ? "bg-emerald-500/10 text-emerald-600"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {member.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent Family Communications */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Recent Family Communications</h3>
            <Button variant="ghost" size="xs" className="gap-1 text-primary">
              View All <ArrowRight className="size-3" />
            </Button>
          </div>
          <div className="space-y-2">
            {recentCommunications.map((comm) => (
              <div
                key={comm.subject}
                className="rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/30 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground">{comm.from}</p>
                  <span className="text-[0.65rem] text-muted-foreground">{comm.time}</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-foreground">{comm.subject}</p>
                <p className="mt-0.5 text-xs text-muted-foreground truncate">{comm.preview}</p>
                <Badge variant="secondary" className="mt-1.5 text-[0.55rem]">
                  Re: {comm.resident}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
