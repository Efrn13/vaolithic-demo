"use client"

import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Stethoscope,
  Phone,
  Clock,
  ArrowRight,
  FileText,
} from "lucide-react"

const physicians = [
  { name: "Dr. Sarah Mitchell", specialty: "Internal Medicine", phone: "(555) 111-2233", lastContact: "Today", ordersPending: 2 },
  { name: "Dr. Raj Patel", specialty: "Geriatrics", phone: "(555) 222-3344", lastContact: "Yesterday", ordersPending: 1 },
  { name: "Dr. Lisa Kim", specialty: "Psychiatry", phone: "(555) 333-4455", lastContact: "Mar 10", ordersPending: 0 },
  { name: "Dr. Michael Chen", specialty: "Cardiology", phone: "(555) 444-5566", lastContact: "Mar 8", ordersPending: 3 },
  { name: "Dr. Emily Foster", specialty: "Neurology", phone: "(555) 555-6677", lastContact: "Mar 5", ordersPending: 0 },
]

const recentMessages = [
  { physician: "Dr. Sarah Mitchell", subject: "Warfarin dosage adjustment for R. Morrison", preview: "Based on the latest INR of 3.2, please reduce Warfarin to 4mg daily and recheck INR in 3 days...", time: "Today, 9:30 AM", type: "Order" },
  { physician: "Dr. Raj Patel", subject: "Fall assessment follow-up - D. Wilson", preview: "Reviewed the fall incident report. Please schedule PT evaluation and implement bed alarm...", time: "Yesterday", type: "Note" },
  { physician: "Dr. Michael Chen", subject: "Cardiac monitoring results", preview: "The 24-hour Holter monitor results for J. Peterson show occasional PVCs but no sustained...", time: "Mar 10", type: "Results" },
  { physician: "Dr. Lisa Kim", subject: "Behavioral assessment - R. Chen", preview: "After reviewing the behavioral logs, I recommend adjusting the PRN schedule to include...", time: "Mar 8", type: "Order" },
]

function getTypeStyle(type: string) {
  switch (type) {
    case "Order": return "bg-[#76FB91]/10 text-[#76FB91]"
    case "Note": return "bg-primary/10 text-primary"
    case "Results": return "bg-purple-500/10 text-purple-600"
    default: return "bg-muted text-muted-foreground"
  }
}

export default function PhysicianCommunicationPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Physician Communication"
        description="Secure messaging and order management with physicians"
      >
        <Button size="sm" className="gap-1.5">
          <FileText className="size-3.5" />
          New Message
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Physician Directory */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Stethoscope className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Physician Directory</h3>
            </div>
          </div>
          <div className="space-y-2">
            {physicians.map((physician) => (
              <div
                key={physician.name}
                className="flex items-center gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/30 cursor-pointer"
              >
                <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {physician.name.replace("Dr. ", "").split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{physician.name}</p>
                  <p className="text-xs text-muted-foreground">{physician.specialty}</p>
                </div>
                <div className="text-right shrink-0 space-y-1">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Phone className="size-3" />
                    {physician.phone}
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <div className="flex items-center gap-1 text-[0.65rem] text-muted-foreground">
                      <Clock className="size-2.5" />
                      {physician.lastContact}
                    </div>
                    {physician.ordersPending > 0 && (
                      <Badge variant="secondary" className="text-[0.55rem] bg-amber-500/10 text-amber-600">
                        {physician.ordersPending} pending
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent Physician Messages */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Recent Physician Messages</h3>
            <Button variant="ghost" size="xs" className="gap-1 text-primary">
              View All <ArrowRight className="size-3" />
            </Button>
          </div>
          <div className="space-y-2">
            {recentMessages.map((message) => (
              <div
                key={message.subject}
                className="rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/30 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">{message.physician}</p>
                    <Badge variant="secondary" className={`text-[0.55rem] ${getTypeStyle(message.type)}`}>
                      {message.type}
                    </Badge>
                  </div>
                  <span className="text-[0.65rem] text-muted-foreground">{message.time}</span>
                </div>
                <p className="mt-1 text-xs font-medium text-foreground">{message.subject}</p>
                <p className="mt-0.5 text-xs text-muted-foreground truncate">{message.preview}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
