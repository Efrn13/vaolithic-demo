"use client"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Users,
  UserCheck,
  Briefcase,
  Ratio,
  Sun,
  Sunset,
  Moon,
  AlertTriangle,
  ArrowRight,
} from "lucide-react"

const shifts = [
  {
    name: "Morning",
    time: "6:00 AM - 2:00 PM",
    icon: Sun,
    departments: [
      { dept: "Nursing", count: 8 },
      { dept: "CNA", count: 12 },
      { dept: "Activities", count: 3 },
      { dept: "Dining", count: 6 },
      { dept: "Maintenance", count: 2 },
    ],
  },
  {
    name: "Afternoon",
    time: "2:00 PM - 10:00 PM",
    icon: Sunset,
    departments: [
      { dept: "Nursing", count: 6 },
      { dept: "CNA", count: 10 },
      { dept: "Activities", count: 2 },
      { dept: "Dining", count: 5 },
      { dept: "Maintenance", count: 1 },
    ],
  },
  {
    name: "Night",
    time: "10:00 PM - 6:00 AM",
    icon: Moon,
    departments: [
      { dept: "Nursing", count: 3 },
      { dept: "CNA", count: 6 },
      { dept: "Activities", count: 0 },
      { dept: "Dining", count: 0 },
      { dept: "Maintenance", count: 1 },
    ],
  },
]

const scheduleAlerts = [
  {
    type: "callout",
    message: "Sarah Johnson (CNA) called out for tomorrow's morning shift",
    time: "30 min ago",
    severity: "warning",
  },
  {
    type: "open",
    message: "Open shift: Night CNA position for Saturday, Mar 15",
    time: "2 hours ago",
    severity: "info",
  },
  {
    type: "overtime",
    message: "Mark Davis approaching overtime threshold (38/40 hrs)",
    time: "Today",
    severity: "warning",
  },
]

export default function StaffDashboardPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Staff Dashboard"
        description="Workforce management overview"
      >
        <Button variant="outline" size="sm">
          <Users className="size-3.5 mr-1.5" />
          View Schedule
        </Button>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Staff"
          value={86}
          subtitle="Full-time & part-time"
          trend={{ value: 3.6, label: "vs last month" }}
          icon={<Users className="size-5" />}
        />
        <StatCard
          title="On Shift Today"
          value={34}
          subtitle="Across all departments"
          icon={<UserCheck className="size-5" />}
        />
        <StatCard
          title="Open Positions"
          value={4}
          subtitle="2 CNA, 1 LPN, 1 Cook"
          trend={{ value: -20, label: "vs last month" }}
          icon={<Briefcase className="size-5" />}
        />
        <StatCard
          title="Staff-to-Resident Ratio"
          value="1:4.2"
          subtitle="Current shift"
          trend={{ value: 5.0, label: "above benchmark" }}
          icon={<Ratio className="size-5" />}
        />
      </div>

      {/* Today's Shift View */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Today&apos;s Shift View</h3>
          <Badge variant="secondary" className="text-xs">Mar 13, 2025</Badge>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {shifts.map((shift) => (
            <div
              key={shift.name}
              className="rounded-lg border border-border/50 p-4 transition-colors hover:bg-muted/30"
            >
              <div className="flex items-center gap-2">
                <shift.icon className="size-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">{shift.name}</span>
                <span className="ml-auto text-xs text-muted-foreground">{shift.time}</span>
              </div>
              <div className="mt-3 space-y-2">
                {shift.departments.map((dept) => (
                  <div key={dept.dept} className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{dept.dept}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(dept.count / 12) * 100}%`,
                            background: "#76FB91",
                          }}
                        />
                      </div>
                      <span className="text-xs font-mono font-medium text-foreground">{dept.count}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-border/30 pt-2">
                <span className="text-xs font-medium text-muted-foreground">Total</span>
                <span className="text-sm font-bold font-mono text-foreground">
                  {shift.departments.reduce((sum, d) => sum + d.count, 0)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Schedule Alerts */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="size-4 text-amber-500" />
            <h3 className="text-sm font-semibold text-foreground">Upcoming Schedule Alerts</h3>
          </div>
          <Button variant="ghost" size="xs" className="gap-1 text-primary">
            View All <ArrowRight className="size-3" />
          </Button>
        </div>
        <div className="space-y-2">
          {scheduleAlerts.map((alert, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/30"
            >
              <div className="mt-0.5">
                <div className={`size-2 rounded-full ${
                  alert.severity === "warning" ? "bg-amber-500" : "bg-[#76FB91]"
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{alert.message}</p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{alert.time}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
