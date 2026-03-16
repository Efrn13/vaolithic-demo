"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sparkles,
  Search,
  Clock,
  TrendingUp,
  BarChart3,
  AlertTriangle,
  Users,
  DollarSign,
  Activity,
} from "lucide-react"

const suggestionChips = [
  { label: "Occupancy trends", icon: TrendingUp },
  { label: "Revenue forecast", icon: DollarSign },
  { label: "Fall risk analysis", icon: AlertTriangle },
  { label: "Staffing optimization", icon: Users },
  { label: "Payer mix analysis", icon: BarChart3 },
  { label: "Quality benchmarks", icon: Activity },
]

const recentQueries = [
  { query: "What's our projected occupancy for Q2?", time: "2 hours ago", status: "completed" },
  { query: "Show me fall incidents trend by unit type", time: "Yesterday", status: "completed" },
  { query: "Compare our staffing ratios to regional benchmarks", time: "2 days ago", status: "completed" },
  { query: "Which payer sources have the highest margin?", time: "3 days ago", status: "completed" },
]

const occupancyDrivers = [
  { factor: "Referral source diversification", impact: 85 },
  { factor: "Reduced move-out rate", impact: 72 },
  { factor: "Shorter days-to-close", impact: 68 },
  { factor: "Improved satisfaction scores", impact: 55 },
  { factor: "Enhanced care programming", impact: 48 },
]

export default function AiAnalyticsPage() {
  const [query, setQuery] = useState("")

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="AI Analytics"
        description="Ask anything about your community"
      >
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="size-3" />
          AI-Powered
        </Badge>
      </PageHeader>

      {/* AI Query Input */}
      <div className="glass-card overflow-hidden rounded-xl border border-primary/20 p-1">
        <div className="flex items-center gap-3 rounded-lg bg-muted/30 px-4 py-4">
          <Sparkles className="size-5 shrink-0 text-primary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: What's driving our occupancy increase?"
            className="flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <Button size="sm" className="shrink-0 gap-1.5">
            <Search className="size-3.5" />
            Ask AI
          </Button>
        </div>
      </div>

      {/* Suggestion Chips */}
      <div className="flex flex-wrap gap-2">
        {suggestionChips.map((chip) => (
          <button
            key={chip.label}
            onClick={() => setQuery(chip.label)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border/50 bg-muted/30 px-3 py-1.5 text-xs font-medium text-foreground transition-all hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
          >
            <chip.icon className="size-3" />
            {chip.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Sample AI Response */}
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10">
              <Sparkles className="size-4 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">AI Analysis: Occupancy Drivers</h3>
              <p className="text-xs text-muted-foreground">Generated just now</p>
            </div>
            <Badge variant="secondary" className="ml-auto text-xs">Sample Response</Badge>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Narrative */}
            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-foreground">
                Your community&apos;s occupancy has increased by <span className="font-semibold text-primary">2.1%</span> over
                the past quarter, driven primarily by three key factors:
              </p>
              <div className="space-y-2 rounded-lg border border-border/50 bg-muted/20 p-3">
                <p className="text-xs font-semibold text-foreground">Key Findings:</p>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <div className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    Referral source diversification expanded from 4 to 7 active channels, increasing new inquiries by 34%.
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    Move-out rate decreased from 4.2% to 3.1% following implementation of enhanced resident engagement programs.
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    Average days-to-close improved from 18 to 12 days with streamlined intake processing.
                  </li>
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">Recommendation:</span> Continue investing in
                physician referral relationships and consider adding a dedicated community outreach coordinator
                to sustain this growth trajectory. Projected occupancy for Q2 is 96.5%.
              </p>
            </div>

            {/* Visualization */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-foreground">Impact Analysis</p>
              <div className="space-y-3">
                {occupancyDrivers.map((driver) => (
                  <div key={driver.factor} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-foreground">{driver.factor}</span>
                      <span className="text-xs font-mono font-medium text-primary">{driver.impact}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${driver.impact}%`,
                          background: `rgba(37, 99, 235, ${0.5 + (driver.impact / 100) * 0.5})`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Recent Queries */}
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Recent Queries</h3>
            </div>
          </div>
          <div className="space-y-2">
            {recentQueries.map((item) => (
              <button
                key={item.query}
                onClick={() => setQuery(item.query)}
                className="flex w-full items-center gap-3 rounded-lg border border-border/50 p-3 text-left transition-colors hover:bg-muted/30"
              >
                <Search className="size-3.5 shrink-0 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm text-foreground">{item.query}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{item.time}</span>
                <Badge variant="secondary" className="shrink-0 text-[0.6rem]">
                  {item.status}
                </Badge>
              </button>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
