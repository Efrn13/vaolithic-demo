"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChart3, ArrowRight } from "lucide-react"

type BenchmarkScope = "portfolio" | "region" | "national"

const benchmarkMetrics = [
  {
    metric: "Occupancy Rate",
    yours: 94.2,
    portfolio: 91.5,
    regional: 89.8,
    national: 87.3,
    format: (v: number) => `${v}%`,
  },
  {
    metric: "RevPAR",
    yours: 4820,
    portfolio: 4650,
    regional: 4200,
    national: 3980,
    format: (v: number) => `$${v.toLocaleString()}`,
  },
  {
    metric: "Staffing Ratio",
    yours: 0.42,
    portfolio: 0.38,
    regional: 0.35,
    national: 0.34,
    format: (v: number) => `${v}:1`,
  },
  {
    metric: "Quality Score",
    yours: 94,
    portfolio: 89,
    regional: 85,
    national: 82,
    format: (v: number) => `${v}/100`,
  },
  {
    metric: "Satisfaction",
    yours: 4.6,
    portfolio: 4.3,
    regional: 4.1,
    national: 3.9,
    format: (v: number) => `${v}/5.0`,
  },
  {
    metric: "Turnover Rate",
    yours: 18.2,
    portfolio: 24.5,
    regional: 28.1,
    national: 32.6,
    format: (v: number) => `${v}%`,
    lowerIsBetter: true,
  },
]

export default function BenchmarkingPage() {
  const [scope, setScope] = useState<BenchmarkScope>("portfolio")

  function getComparison(yours: number, compare: number, lowerIsBetter?: boolean) {
    if (lowerIsBetter) {
      return yours < compare ? "above" : yours > compare ? "below" : "equal"
    }
    return yours > compare ? "above" : yours < compare ? "below" : "equal"
  }

  function getCompareValue(metric: typeof benchmarkMetrics[0], s: BenchmarkScope) {
    switch (s) {
      case "portfolio": return metric.portfolio
      case "region": return metric.regional
      case "national": return metric.national
    }
  }

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Benchmarking"
        description="Compare your community against industry standards"
      >
        <Button variant="outline" size="sm">
          <BarChart3 className="size-3.5 mr-1.5" />
          Export
        </Button>
      </PageHeader>

      {/* Scope Tabs */}
      <div className="flex gap-1 rounded-lg bg-muted/50 p-1">
        {(["portfolio", "region", "national"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setScope(s)}
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all ${
              scope === s
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            vs {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* Comparison Table */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Performance Comparison</h3>
          <Badge variant="secondary" className="text-xs">Q1 2025</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Metric</th>
                <th className="pb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">Your Community</th>
                <th className="pb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">Portfolio Avg</th>
                <th className="pb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">Regional Avg</th>
                <th className="pb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">National Avg</th>
                <th className="pb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {benchmarkMetrics.map((metric) => {
                const comparison = getComparison(
                  metric.yours,
                  getCompareValue(metric, scope),
                  metric.lowerIsBetter
                )
                return (
                  <tr key={metric.metric} className="transition-colors hover:bg-muted/30">
                    <td className="py-4 text-sm font-medium text-foreground">{metric.metric}</td>
                    <td className="py-4 text-center">
                      <span className="rounded-md bg-primary/10 px-2 py-1 text-sm font-mono font-semibold text-primary">
                        {metric.format(metric.yours)}
                      </span>
                    </td>
                    <td className="py-4 text-center text-sm font-mono text-muted-foreground">
                      {metric.format(metric.portfolio)}
                    </td>
                    <td className="py-4 text-center text-sm font-mono text-muted-foreground">
                      {metric.format(metric.regional)}
                    </td>
                    <td className="py-4 text-center text-sm font-mono text-muted-foreground">
                      {metric.format(metric.national)}
                    </td>
                    <td className="py-4 text-center">
                      <Badge
                        variant="secondary"
                        className={`text-xs ${
                          comparison === "above"
                            ? "bg-emerald-500/10 text-emerald-600"
                            : comparison === "below"
                            ? "bg-red-500/10 text-red-500"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {comparison === "above" ? "Above Avg" : comparison === "below" ? "Below Avg" : "At Avg"}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Metrics Above Average</p>
          <p className="mt-2 text-3xl font-bold text-emerald-500 font-mono">5</p>
          <p className="mt-1 text-xs text-muted-foreground">of 6 benchmarked metrics</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Percentile Rank</p>
          <p className="mt-2 text-3xl font-bold text-primary font-mono">87th</p>
          <p className="mt-1 text-xs text-muted-foreground">overall performance</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Improvement Areas</p>
          <p className="mt-2 text-3xl font-bold text-foreground font-mono">1</p>
          <p className="mt-1 text-xs text-muted-foreground">
            <Button variant="ghost" size="xs" className="gap-1 text-primary">
              View Details <ArrowRight className="size-3" />
            </Button>
          </p>
        </GlassCard>
      </div>
    </div>
  )
}
