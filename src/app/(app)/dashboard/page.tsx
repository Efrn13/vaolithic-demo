"use client"

import { useCommunity } from "@/providers/community-provider"
import { getDashboardData } from "@/data/dashboard"
import { formatCurrency, formatNumber, formatPercent } from "@/lib/formatters"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { AIInsightCard } from "@/components/shared/ai-insight-card"
import { OccupancyDonut } from "@/components/charts/occupancy-donut"
import { RevenueTrend } from "@/components/charts/revenue-trend"
import { CareLevelBar } from "@/components/charts/care-level-bar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Users,
  DollarSign,
  Bed,
  AlertTriangle,
  Calendar,
  ArrowRight,
  UserPlus,
  Activity,
} from "lucide-react"

export default function DashboardPage() {
  const { currentCommunity } = useCommunity()
  const data = getDashboardData(currentCommunity.id)

  return (
    <div className="flex gap-6 p-6 sm:p-8 animate-page-in">
      {/* Main content */}
      <div className="flex-1 min-w-0 space-y-8">
        {/* Header */}
        <PageHeader
          title="Dashboard"
          description={`Overview for ${currentCommunity.name}`}
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1.5 py-1 bg-[var(--secondary)] rounded-full">
              <div className="size-1.5 rounded-full bg-[var(--primary)] animate-pulse" />
              Live
            </Badge>
            <Button variant="outline" size="sm" className="rounded-xl border-[var(--border)] bg-[var(--card)] hover:bg-[var(--secondary)]">
              <Calendar className="size-3.5 mr-1.5" />
              Today
            </Button>
          </div>
        </PageHeader>

        {/* Hero card — dark green */}
        <div className="rounded-xl bg-[var(--primary-dark)] p-5 sm:p-6 text-white shadow-[var(--shadow-card)]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm font-medium opacity-90">{currentCommunity.name}</p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
                {formatCurrency(data.revenue.current)}
              </p>
              <p className="text-xs opacity-80 mt-1">Monthly revenue</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Residents", icon: Users },
                { label: "Clinical", icon: Activity },
                { label: "Billing", icon: DollarSign },
                { label: "Reports", icon: ArrowRight },
              ].map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  className="flex flex-col items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 min-w-[72px] py-2.5 px-3 transition-colors"
                >
                  <Icon className="size-5 mb-1 opacity-90" />
                  <span className="text-[11px] font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Occupancy"
          value={formatPercent(data.occupancy.occupied / data.occupancy.total)}
          subtitle={`${data.occupancy.occupied} of ${data.occupancy.total} units`}
          trend={{ value: 1.5, label: "vs last month" }}
          icon={<Bed className="size-5" />}
        />
        <StatCard
          title="Monthly Revenue"
          value={formatCurrency(data.revenue.current)}
          trend={{ value: data.revenue.trend, label: data.revenue.label }}
          icon={<DollarSign className="size-5" />}
        />
        <StatCard
          title="Total Census"
          value={formatNumber(data.census.total)}
          subtitle={`IL: ${data.census.il} · AL: ${data.census.al} · MC: ${data.census.mc}${data.census.snf ? ` · SNF: ${data.census.snf}` : ""}`}
          icon={<Users className="size-5" />}
        />
        <StatCard
          title="Active Alerts"
          value={data.alerts.length}
          subtitle={`${data.alerts.filter(a => a.type === "critical").length} critical`}
          icon={<AlertTriangle className="size-5" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Occupancy Donut */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">Occupancy Rate</h3>
          <div className="mt-4">
            <OccupancyDonut
              occupied={data.occupancy.occupied}
              total={data.occupancy.total}
            />
          </div>
        </GlassCard>

        {/* Revenue Trend */}
        <GlassCard className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[var(--foreground)]">Revenue vs Expenses</h3>
            <div className="flex items-center gap-4 text-xs text-[var(--muted-foreground)]">
              <div className="flex items-center gap-1.5">
                <div className="size-2.5 rounded-full bg-[var(--primary)]" />
                Revenue
              </div>
              <div className="flex items-center gap-1.5">
                <div className="size-2.5 rounded-full bg-[var(--green-pastel)]" />
                Expenses
              </div>
            </div>
          </div>
          <div className="mt-4">
            <RevenueTrend data={data.revenueTrend} />
          </div>
        </GlassCard>
      </div>

      {/* Middle Row: Census + Alerts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Census by Care Level */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">Census by Care Level</h3>
          <div className="mt-4">
            <CareLevelBar data={data.careLevels} />
          </div>
        </GlassCard>

        {/* Alerts */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[var(--foreground)]">Active Alerts</h3>
            <Badge variant="secondary" className="text-[11px] font-medium rounded-full">
              {data.alerts.length} active
            </Badge>
          </div>
          <div className="mt-4 space-y-2.5">
            {data.alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 rounded-2xl bg-[var(--secondary)] border border-[var(--border)] p-3.5 transition-colors hover:bg-[var(--accent)]"
              >
                <div className="mt-1">
                  {alert.type === "critical" && (
                    <div className="size-2 rounded-full bg-red-500 animate-pulse" />
                  )}
                  {alert.type === "warning" && (
                    <div className="size-2 rounded-full bg-amber-500" />
                  )}
                  {alert.type === "info" && (
                    <div className="size-2 rounded-full bg-[var(--primary)]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--foreground)]">{alert.title}</p>
                  <p className="text-xs text-[var(--muted-foreground)] mt-0.5 leading-relaxed">{alert.description}</p>
                </div>
                <span className="shrink-0 text-[11px] text-[var(--muted-foreground)] mt-0.5">{alert.time}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Bottom Row: AI Insights + Tasks + Recent */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* AI Insights */}
        <GlassCard className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex size-7 items-center justify-center rounded-xl bg-[var(--sidebar-accent)]">
                <Activity className="size-3.5 text-[var(--primary)]" />
              </div>
              <h3 className="text-sm font-semibold text-[var(--foreground)]">AI Insights</h3>
            </div>
            <Button variant="ghost" size="xs" className="gap-1 text-[var(--primary)] hover:text-[var(--primary-dark)]">
              View All <ArrowRight className="size-3" />
            </Button>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {data.aiInsights.map((insight) => (
              <AIInsightCard
                key={insight.id}
                title={insight.title}
                description={insight.description}
                type={insight.type}
                actionLabel={insight.actionLabel}
              />
            ))}
          </div>
        </GlassCard>

        {/* Quick Actions + Tasks */}
        <div className="space-y-5">
          {/* Tasks */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[var(--foreground)]">Tasks</h3>
              <Badge variant="secondary" className="text-[11px] font-medium rounded-full">
                {data.tasks.filter(t => !t.completed).length} pending
              </Badge>
            </div>
            <div className="mt-3 space-y-1">
              {data.tasks.slice(0, 4).map((task) => (
                <label
                  key={task.id}
                  className="flex items-start gap-2.5 rounded-xl p-2 transition-colors hover:bg-[var(--secondary)] cursor-pointer"
                >
                  <Checkbox
                    defaultChecked={task.completed}
                    className="mt-0.5"
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-[13px] font-medium leading-snug ${task.completed ? "line-through text-[var(--muted-foreground)]" : "text-[var(--foreground)]"}`}>
                      {task.title}
                    </p>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[var(--muted-foreground)]">
                      <span>{task.assignee}</span>
                      <span className="text-[var(--border)]">·</span>
                      <span>{task.dueDate}</span>
                    </div>
                  </div>
                  <Badge
                    variant={task.priority === "high" ? "destructive" : "secondary"}
                    className="text-[10px] h-4 shrink-0 mt-0.5 rounded-full"
                  >
                    {task.priority}
                  </Badge>
                </label>
              ))}
            </div>
          </GlassCard>

          {/* Recent Admissions */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[var(--foreground)]">Recent Admissions</h3>
              <div className="flex size-7 items-center justify-center rounded-xl bg-[var(--sidebar-accent)]">
                <UserPlus className="size-3.5 text-[var(--primary)]" />
              </div>
            </div>
            <div className="mt-3 space-y-1">
              {data.recentAdmissions.map((admission) => (
                <div
                  key={admission.id}
                  className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[var(--secondary)]"
                >
                  <div className="flex size-8 items-center justify-center rounded-full bg-[var(--sidebar-accent)] text-[11px] font-semibold text-[var(--primary)]">
                    {admission.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-[var(--foreground)] truncate">
                      {admission.name}
                    </p>
                    <p className="text-[11px] text-[var(--muted-foreground)]">
                      {admission.unit} · {admission.careLevel}
                    </p>
                  </div>
                  <span className="text-[11px] text-[var(--muted-foreground)] shrink-0">
                    {admission.date}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
      </div>

      {/* Right sidebar — Statistic + Recent Activity */}
      <aside className="hidden lg:block w-72 shrink-0 space-y-5">
        <GlassCard className="p-5">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">Statistic</h3>
          <p className="text-xs text-[var(--muted-foreground)] mt-0.5">Total expense this month</p>
          <div className="mt-4">
            <OccupancyDonut
              occupied={data.occupancy.occupied}
              total={data.occupancy.total}
            />
          </div>
          <div className="mt-3 space-y-2">
            {[
              { label: "Care", pct: 35, color: "#50B86B" },
              { label: "Staff", pct: 25, color: "#81C784" },
              { label: "Facilities", pct: 20, color: "#BCE7BE" },
              { label: "Other", pct: 20, color: "#E0F2E4" },
            ].map(({ label, pct, color }) => (
              <div key={label} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="size-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
                  <span className="text-[var(--muted-foreground)]">{label}</span>
                </div>
                <span className="font-semibold text-[var(--foreground)]">{pct}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">Recent Activity</h3>
          <div className="mt-4 space-y-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">Today</p>
              {data.recentAdmissions.slice(0, 2).map((a) => (
                <div key={a.id} className="mt-2 flex gap-2">
                  <div className="size-7 rounded-full bg-[var(--primary)] flex items-center justify-center text-[10px] font-semibold text-white shrink-0">
                    {a.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[var(--foreground)]">{a.name}</p>
                    <p className="text-[11px] text-[var(--muted-foreground)]">Admitted to {a.unit}</p>
                  </div>
                  <span className="text-[10px] text-[var(--muted-foreground)] shrink-0">{a.date}</span>
                </div>
              ))}
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">Yesterday</p>
              {data.alerts.slice(0, 1).map((alert) => (
                <div key={alert.id} className="mt-2 flex gap-2">
                  <div className="size-7 rounded-full bg-[var(--secondary)] flex items-center justify-center shrink-0">
                    <AlertTriangle className="size-3.5 text-[var(--muted-foreground)]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[var(--foreground)]">{alert.title}</p>
                    <p className="text-[11px] text-[var(--muted-foreground)] truncate">{alert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </aside>
    </div>
  )
}
