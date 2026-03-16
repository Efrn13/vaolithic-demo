"use client"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  UserPlus,
  Clock,
  Target,
  CalendarDays,
  ArrowRight,
  Stethoscope,
  Users,
  Building2,
  Globe,
  MoreHorizontal,
} from "lucide-react"

const pipeline = [
  { stage: "New", count: 8, color: "#76FB91" },
  { stage: "Screening", count: 5, color: "#76FB91" },
  { stage: "Tour", count: 4, color: "#42C663" },
  { stage: "Decision", count: 3, color: "#f59e0b" },
  { stage: "Closed", count: 12, color: "#059669" },
]

const recentReferrals = [
  { name: "Margaret Wilson", source: "Dr. Patel (Physician)", careLevel: "AL - Level 2", status: "New", date: "Today" },
  { name: "Robert Chen", source: "Family Inquiry", careLevel: "MC", status: "Screening", date: "Yesterday" },
  { name: "Dorothy Adams", source: "Regional Medical Center", careLevel: "AL - Level 3", status: "Tour Scheduled", date: "Mar 10" },
  { name: "James Peterson", source: "Website Inquiry", careLevel: "IL", status: "Decision", date: "Mar 9" },
  { name: "Helen Martinez", source: "Dr. Kim (Physician)", careLevel: "AL - Level 1", status: "New", date: "Mar 8" },
  { name: "William Turner", source: "Senior Placement Agency", careLevel: "MC", status: "Screening", date: "Mar 7" },
]

const referralSources = [
  { source: "Physician", percentage: 40, icon: Stethoscope, color: "#76FB91" },
  { source: "Family", percentage: 25, icon: Users, color: "#76FB91" },
  { source: "Hospital", percentage: 20, icon: Building2, color: "#42C663" },
  { source: "Website", percentage: 10, icon: Globe, color: "#f59e0b" },
  { source: "Other", percentage: 5, icon: MoreHorizontal, color: "#5CE07A" },
]

function getStatusVariant(status: string) {
  switch (status) {
    case "New": return "bg-[#76FB91]/10 text-[#76FB91]"
    case "Screening": return "bg-amber-500/10 text-amber-600"
    case "Tour Scheduled": return "bg-purple-500/10 text-purple-600"
    case "Decision": return "bg-primary/10 text-primary"
    default: return "bg-muted text-muted-foreground"
  }
}

export default function ReferralsDashboardPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Referrals & Intake"
        description="Track and manage incoming referrals"
      >
        <Button size="sm" className="gap-1.5">
          <UserPlus className="size-3.5" />
          New Referral
        </Button>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Referrals"
          value={20}
          subtitle="In pipeline"
          trend={{ value: 12, label: "vs last month" }}
          icon={<UserPlus className="size-5" />}
        />
        <StatCard
          title="New This Week"
          value={8}
          subtitle="3 physician, 3 family, 2 other"
          trend={{ value: 25, label: "vs last week" }}
          icon={<Clock className="size-5" />}
        />
        <StatCard
          title="Conversion Rate"
          value="38%"
          subtitle="Inquiry to move-in"
          trend={{ value: 4.2, label: "vs last quarter" }}
          icon={<Target className="size-5" />}
        />
        <StatCard
          title="Avg Days to Close"
          value={14}
          subtitle="From referral to decision"
          trend={{ value: -8.5, label: "improved" }}
          icon={<CalendarDays className="size-5" />}
        />
      </div>

      {/* Pipeline */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Referral Pipeline</h3>
          <Badge variant="secondary" className="text-xs">32 total</Badge>
        </div>
        <div className="flex gap-3">
          {pipeline.map((stage) => (
            <div
              key={stage.stage}
              className="flex-1 rounded-lg border border-border/50 p-4 text-center transition-colors hover:bg-muted/30"
            >
              <p className="text-2xl font-bold font-mono text-foreground">{stage.count}</p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">{stage.stage}</p>
              <div className="mt-2 h-1 w-full rounded-full bg-muted">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(stage.count / 12) * 100}%`, background: stage.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Recent Referrals */}
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Recent Referrals</h3>
            <Button variant="ghost" size="xs" className="gap-1 text-primary">
              View All <ArrowRight className="size-3" />
            </Button>
          </div>
          <div className="space-y-2">
            {recentReferrals.map((referral) => (
              <div
                key={referral.name}
                className="flex items-center gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/30 cursor-pointer"
              >
                <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {referral.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{referral.name}</p>
                  <p className="text-xs text-muted-foreground">{referral.source}</p>
                </div>
                <Badge variant="secondary" className="shrink-0 text-[0.6rem]">
                  {referral.careLevel}
                </Badge>
                <Badge
                  variant="secondary"
                  className={`shrink-0 text-[0.6rem] ${getStatusVariant(referral.status)}`}
                >
                  {referral.status}
                </Badge>
                <span className="shrink-0 text-xs text-muted-foreground">{referral.date}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Referral Sources */}
        <GlassCard>
          <h3 className="mb-4 text-sm font-semibold text-foreground">Referral Sources</h3>
          <div className="space-y-4">
            {referralSources.map((source) => (
              <div key={source.source} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <source.icon className="size-3.5 text-muted-foreground" />
                    <span className="text-sm text-foreground">{source.source}</span>
                  </div>
                  <span className="text-sm font-mono font-medium text-foreground">{source.percentage}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${source.percentage}%`, background: source.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
