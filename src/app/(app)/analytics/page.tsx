"use client"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  BarChart3,
  Star,
  ThumbsUp,
  ArrowRight,
  Building2,
} from "lucide-react"

const keyTrends = [
  { metric: "Occupancy Rate", current: "94.2%", previous: "92.1%", change: 2.1, positive: true },
  { metric: "Monthly Revenue", current: "$1.28M", previous: "$1.24M", change: 3.5, positive: true },
  { metric: "RevPAR", current: "$4,820", previous: "$4,650", change: 3.7, positive: true },
  { metric: "Staff Turnover", current: "18.2%", previous: "21.5%", change: -15.3, positive: true },
  { metric: "Avg Length of Stay", current: "2.8 yrs", previous: "2.6 yrs", change: 7.7, positive: true },
  { metric: "Move-out Rate", current: "3.1%", previous: "3.8%", change: -18.4, positive: true },
]

const portfolioComparison = [
  { community: "Sunrise Gardens", occupancy: "96.1%", revenue: "$1.45M", quality: 96 },
  { community: "Oakwood Terrace", occupancy: "94.2%", revenue: "$1.28M", quality: 94 },
  { community: "Meadow View", occupancy: "91.8%", revenue: "$1.12M", quality: 91 },
  { community: "Cedar Ridge", occupancy: "89.5%", revenue: "$980K", quality: 88 },
]

export default function AnalyticsDashboardPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Analytics Dashboard"
        description="Key performance metrics and trends"
      >
        <Button variant="outline" size="sm">
          <BarChart3 className="size-3.5 mr-1.5" />
          Export Report
        </Button>
      </PageHeader>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Occupancy Trend"
          value="94.2%"
          subtitle="142 of 150 units"
          trend={{ value: 2.1, label: "vs last month" }}
          icon={<TrendingUp className="size-5" />}
        />
        <StatCard
          title="Revenue Growth"
          value="$1.28M"
          subtitle="Monthly recurring"
          trend={{ value: 3.5, label: "vs last month" }}
          icon={<BarChart3 className="size-5" />}
        />
        <StatCard
          title="Quality Score"
          value="94/100"
          subtitle="Survey composite"
          trend={{ value: 1.8, label: "vs last quarter" }}
          icon={<Star className="size-5" />}
        />
        <StatCard
          title="Satisfaction"
          value="4.6/5.0"
          subtitle="Resident & family avg"
          trend={{ value: 3.2, label: "vs last survey" }}
          icon={<ThumbsUp className="size-5" />}
        />
      </div>

      {/* Key Trends Table */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Key Trends</h3>
          <Badge variant="secondary" className="text-xs">Last 30 days</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Metric</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Current</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Previous</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Change</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {keyTrends.map((trend) => (
                <tr key={trend.metric} className="transition-colors hover:bg-muted/30">
                  <td className="py-3 text-sm font-medium text-foreground">{trend.metric}</td>
                  <td className="py-3 text-right text-sm font-mono text-foreground">{trend.current}</td>
                  <td className="py-3 text-right text-sm font-mono text-muted-foreground">{trend.previous}</td>
                  <td className="py-3 text-right">
                    <span className={`text-sm font-medium ${trend.positive ? "text-emerald-500" : "text-red-500"}`}>
                      {trend.change > 0 ? "+" : ""}{trend.change}%
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex justify-end">
                      <div className="flex h-4 w-24 items-end gap-0.5">
                        {[35, 42, 38, 55, 48, 62, 58, 72, 68, 78, 85, 90].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-sm"
                            style={{
                              height: `${h}%`,
                              background: trend.positive
                                ? `rgba(118, 251, 145, ${0.3 + (i / 12) * 0.7})`
                                : `rgba(239, 68, 68, ${0.3 + (i / 12) * 0.7})`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Portfolio Comparison */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Portfolio Comparison</h3>
          </div>
          <Button variant="ghost" size="xs" className="gap-1 text-primary">
            View Details <ArrowRight className="size-3" />
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioComparison.map((community) => (
            <div
              key={community.community}
              className="rounded-lg border border-border/50 p-4 transition-colors hover:bg-muted/30"
            >
              <p className="text-sm font-semibold text-foreground">{community.community}</p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Occupancy</span>
                  <span className="text-xs font-mono font-medium text-foreground">{community.occupancy}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Revenue</span>
                  <span className="text-xs font-mono font-medium text-foreground">{community.revenue}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Quality</span>
                  <span className="text-xs font-mono font-medium text-foreground">{community.quality}/100</span>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${community.quality}%`,
                      background: "#76FB91",
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
