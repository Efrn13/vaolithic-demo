"use client"

import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Plus,
  Phone,
  Mail,
  Clock,
  Sparkles,
  GripVertical,
  User,
} from "lucide-react"

type KanbanStage = "inquiry" | "tour" | "application" | "approved"

interface Prospect {
  id: string
  name: string
  phone: string
  email: string
  interestedIn: string
  source: "Website" | "Referral" | "Walk-in" | "Physician"
  aiLeadScore: number
  daysInStage: number
  stage: KanbanStage
}

const prospects: Prospect[] = [
  // Inquiry
  { id: "1", name: "Barbara Mitchell", phone: "(858) 555-0123", email: "b.mitchell@email.com", interestedIn: "Assisted Living", source: "Website", aiLeadScore: 82, daysInStage: 2, stage: "inquiry" },
  { id: "2", name: "Thomas Anderson", phone: "(661) 555-0456", email: "t.anderson@email.com", interestedIn: "Memory Care", source: "Physician", aiLeadScore: 94, daysInStage: 1, stage: "inquiry" },
  { id: "3", name: "Susan Walker", phone: "(805) 555-0789", email: "s.walker@email.com", interestedIn: "Independent Living", source: "Referral", aiLeadScore: 67, daysInStage: 5, stage: "inquiry" },
  { id: "4", name: "Richard Lee", phone: "(714) 555-0321", email: "r.lee@email.com", interestedIn: "Assisted Living", source: "Walk-in", aiLeadScore: 73, daysInStage: 3, stage: "inquiry" },

  // Tour Scheduled
  { id: "5", name: "Margaret O'Brien", phone: "(559) 555-0654", email: "m.obrien@email.com", interestedIn: "Assisted Living", source: "Website", aiLeadScore: 88, daysInStage: 1, stage: "tour" },
  { id: "6", name: "William Chang", phone: "(951) 555-0987", email: "w.chang@email.com", interestedIn: "Memory Care", source: "Physician", aiLeadScore: 91, daysInStage: 3, stage: "tour" },
  { id: "7", name: "Patricia Davis", phone: "(805) 555-1234", email: "p.davis@email.com", interestedIn: "Independent Living", source: "Referral", aiLeadScore: 76, daysInStage: 2, stage: "tour" },

  // Application
  { id: "8", name: "James Whitmore", phone: "(858) 555-5678", email: "j.whitmore@email.com", interestedIn: "Assisted Living", source: "Referral", aiLeadScore: 92, daysInStage: 4, stage: "application" },
  { id: "9", name: "Dorothy Nguyen", phone: "(661) 555-8901", email: "d.nguyen@email.com", interestedIn: "Memory Care", source: "Physician", aiLeadScore: 96, daysInStage: 2, stage: "application" },
  { id: "10", name: "Robert Kowalski", phone: "(714) 555-2345", email: "r.kowalski@email.com", interestedIn: "Assisted Living", source: "Website", aiLeadScore: 85, daysInStage: 6, stage: "application" },
  { id: "11", name: "Helen Garcia", phone: "(805) 555-6789", email: "h.garcia@email.com", interestedIn: "Independent Living", source: "Walk-in", aiLeadScore: 79, daysInStage: 3, stage: "application" },

  // Approved
  { id: "12", name: "Frank Morrison", phone: "(559) 555-3456", email: "f.morrison@email.com", interestedIn: "Assisted Living", source: "Referral", aiLeadScore: 98, daysInStage: 1, stage: "approved" },
  { id: "13", name: "Mary Yamamoto", phone: "(858) 555-7890", email: "m.yamamoto@email.com", interestedIn: "Memory Care", source: "Physician", aiLeadScore: 95, daysInStage: 2, stage: "approved" },
  { id: "14", name: "Charles Bennett", phone: "(951) 555-0147", email: "c.bennett@email.com", interestedIn: "Assisted Living", source: "Website", aiLeadScore: 90, daysInStage: 3, stage: "approved" },
]

const columns: Array<{ key: KanbanStage; label: string; color: string }> = [
  { key: "inquiry", label: "Inquiry", color: "bg-[#76FB91]" },
  { key: "tour", label: "Tour Scheduled", color: "bg-amber-500" },
  { key: "application", label: "Application", color: "bg-purple-500" },
  { key: "approved", label: "Approved", color: "bg-emerald-500" },
]

function getScoreColor(score: number): string {
  if (score >= 90) return "bg-emerald-500/10 text-emerald-600"
  if (score >= 70) return "bg-amber-500/10 text-amber-600"
  return "bg-muted text-muted-foreground"
}

function getSourceIcon(source: string): string {
  switch (source) {
    case "Website": return "globe"
    case "Referral": return "users"
    case "Walk-in": return "footprints"
    case "Physician": return "stethoscope"
    default: return "user"
  }
}

export default function LeasingPage() {
  const { currentCommunity } = useCommunity()

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Leasing & Move-ins"
        description={`Prospect pipeline for ${currentCommunity.name}`}
      >
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            <Sparkles className="size-3 text-primary" />
            AI Scoring Active
          </Badge>
          <Button size="sm">
            <Plus className="size-3.5 mr-1.5" />
            Add Prospect
          </Button>
        </div>
      </PageHeader>

      {/* Pipeline Stats */}
      <div className="flex flex-wrap gap-6 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Total Pipeline:</span>
          <span className="font-semibold text-foreground">{prospects.length} prospects</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Avg Score:</span>
          <span className="font-semibold text-foreground font-mono">
            {Math.round(prospects.reduce((s, p) => s + p.aiLeadScore, 0) / prospects.length)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Conversion Rate:</span>
          <span className="font-semibold text-emerald-600 font-mono">68%</span>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((col) => {
          const colProspects = prospects.filter((p) => p.stage === col.key)
          return (
            <div key={col.key} className="flex flex-col gap-3">
              {/* Column Header */}
              <div className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 px-3 py-2">
                <div className="flex items-center gap-2">
                  <div className={`size-2 rounded-full ${col.color}`} />
                  <span className="text-sm font-semibold text-foreground">{col.label}</span>
                </div>
                <Badge variant="secondary" className="text-[0.65rem] h-5 min-w-[1.5rem] justify-center">
                  {colProspects.length}
                </Badge>
              </div>

              {/* Cards */}
              <div className="flex flex-col gap-3">
                {colProspects.map((prospect) => (
                  <GlassCard
                    key={prospect.id}
                    className="p-4 cursor-grab transition-all hover:shadow-md hover:-translate-y-0.5 active:cursor-grabbing active:shadow-lg"
                  >
                    {/* Drag Handle + Name */}
                    <div className="mb-3 flex items-start gap-2">
                      <GripVertical className="size-4 text-muted-foreground/40 mt-0.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {prospect.name}
                        </p>
                        <div className="mt-1 flex flex-col gap-0.5">
                          <div className="flex items-center gap-1.5 text-[0.65rem] text-muted-foreground">
                            <Phone className="size-2.5 shrink-0" />
                            <span>{prospect.phone}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[0.65rem] text-muted-foreground">
                            <Mail className="size-2.5 shrink-0" />
                            <span className="truncate">{prospect.email}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Interested In */}
                    <div className="mb-3 rounded-md bg-muted/50 px-2.5 py-1.5">
                      <p className="text-[0.65rem] text-muted-foreground">Interested in</p>
                      <p className="text-xs font-medium text-foreground">{prospect.interestedIn}</p>
                    </div>

                    {/* Footer: Source + Score + Days */}
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-[0.6rem] h-4 gap-1">
                        {prospect.source}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[0.6rem] font-semibold ${getScoreColor(prospect.aiLeadScore)}`}
                        >
                          <Sparkles className="size-2.5" />
                          {prospect.aiLeadScore}
                        </span>
                        <span className="flex items-center gap-0.5 text-[0.6rem] text-muted-foreground">
                          <Clock className="size-2.5" />
                          {prospect.daysInStage}d
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
