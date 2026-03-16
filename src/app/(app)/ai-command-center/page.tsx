"use client"

import { useState } from "react"
import Link from "next/link"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import {
  Brain,
  Shield,
  Heart,
  TrendingUp,
  FileSearch,
  Users,
  Pill,
  Wrench,
  Zap,
  Target,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  Settings,
} from "lucide-react"

interface AIAgent {
  id: string
  name: string
  icon: React.ReactNode
  status: "active" | "learning"
  description: string
  metric: string
  metricLabel: string
  actionsToday: number
  enabled: boolean
}

const initialAgents: AIAgent[] = [
  {
    id: "fall-prevention",
    name: "Fall Prevention AI",
    icon: <Shield className="size-5" />,
    status: "active",
    description: "Monitors resident movement patterns and environmental factors to predict and prevent fall incidents in real-time.",
    metric: "23",
    metricLabel: "falls prevented this month",
    actionsToday: 47,
    enabled: true,
  },
  {
    id: "medication-safety",
    name: "Medication Safety Agent",
    icon: <Pill className="size-5" />,
    status: "active",
    description: "Cross-references medication orders against resident profiles to detect interactions, duplications, and contraindications.",
    metric: "98.5%",
    metricLabel: "accuracy rate",
    actionsToday: 156,
    enabled: true,
  },
  {
    id: "revenue-optimizer",
    name: "Revenue Optimizer",
    icon: <TrendingUp className="size-5" />,
    status: "active",
    description: "Analyzes billing patterns, occupancy data, and care level transitions to identify revenue optimization opportunities.",
    metric: "$47.2K",
    metricLabel: "additional revenue captured",
    actionsToday: 32,
    enabled: true,
  },
  {
    id: "care-plan-generator",
    name: "Care Plan Generator",
    icon: <Heart className="size-5" />,
    status: "active",
    description: "Generates individualized care plans based on assessments, diagnoses, and evidence-based best practices.",
    metric: "142",
    metricLabel: "plans generated this month",
    actionsToday: 18,
    enabled: true,
  },
  {
    id: "claims-scrubber",
    name: "Claims Scrubber",
    icon: <FileSearch className="size-5" />,
    status: "active",
    description: "Pre-screens all outgoing claims for coding errors, missing documentation, and compliance issues before submission.",
    metric: "$124K",
    metricLabel: "in denied claims prevented",
    actionsToday: 89,
    enabled: true,
  },
  {
    id: "staffing-predictor",
    name: "Staffing Predictor",
    icon: <Users className="size-5" />,
    status: "active",
    description: "Forecasts staffing needs based on census predictions, historical patterns, seasonality, and call-out probability.",
    metric: "94%",
    metricLabel: "prediction accuracy",
    actionsToday: 12,
    enabled: true,
  },
  {
    id: "clinical-documentation",
    name: "Clinical Documentation AI",
    icon: <Brain className="size-5" />,
    status: "learning",
    description: "Assists nurses and CNAs with clinical documentation by suggesting narratives and ensuring regulatory compliance.",
    metric: "3.2 hrs",
    metricLabel: "saved per shift on avg",
    actionsToday: 203,
    enabled: true,
  },
  {
    id: "maintenance-predictor",
    name: "Maintenance Predictor",
    icon: <Wrench className="size-5" />,
    status: "learning",
    description: "Predicts equipment failures and maintenance needs using IoT sensor data and historical maintenance records.",
    metric: "17",
    metricLabel: "issues pre-empted",
    actionsToday: 8,
    enabled: true,
  },
]

const stats = [
  {
    label: "Active Agents",
    value: "8",
    icon: <Zap className="size-4" />,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    label: "Actions Today",
    value: "1,247",
    icon: <Target className="size-4" />,
    color: "text-[#76FB91] dark:text-[#76FB91]",
    bg: "bg-[#76FB91]/10",
  },
  {
    label: "Accuracy",
    value: "99.2%",
    icon: <CheckCircle2 className="size-4" />,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Saved This Month",
    value: "$47K",
    icon: <DollarSign className="size-4" />,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
  },
]

export default function AiCommandCenterPage() {
  const [agents, setAgents] = useState(initialAgents)

  const toggleAgent = (id: string) => {
    setAgents((prev) =>
      prev.map((agent) =>
        agent.id === id ? { ...agent, enabled: !agent.enabled } : agent
      )
    )
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="AI Command Center"
        description="Centralized management for all AI-powered agents across your communities"
      >
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1.5">
            <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            All Systems Operational
          </Badge>
          <Link href="/ai-command-center/activity">
            <Button variant="outline" size="sm" className="gap-1">
              Activity Feed <ArrowRight className="size-3" />
            </Button>
          </Link>
        </div>
      </PageHeader>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <GlassCard key={stat.label} className="flex items-center gap-3 p-4">
            <div className={`flex size-10 items-center justify-center rounded-xl ${stat.bg}`}>
              <span className={stat.color}>{stat.icon}</span>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* AI Agents Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {agents.map((agent) => (
          <GlassCard
            key={agent.id}
            className={`relative flex flex-col gap-4 p-5 transition-all ${
              !agent.enabled ? "opacity-50" : ""
            }`}
          >
            {/* Top row: Icon + Status + Toggle */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {agent.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground leading-tight">
                    {agent.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-1.5">
                    <div
                      className={`size-1.5 rounded-full ${
                        agent.status === "active"
                          ? "bg-emerald-500 animate-pulse"
                          : "bg-amber-500"
                      }`}
                    />
                    <span
                      className={`text-[0.65rem] font-medium ${
                        agent.status === "active"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {agent.status === "active" ? "Active" : "Learning"}
                    </span>
                  </div>
                </div>
              </div>
              <Switch
                checked={agent.enabled}
                onCheckedChange={() => toggleAgent(agent.id)}
                size="sm"
              />
            </div>

            {/* Description */}
            <p className="text-xs leading-relaxed text-muted-foreground">
              {agent.description}
            </p>

            {/* Key Metric */}
            <div className="rounded-lg border border-border/50 bg-muted/30 px-3 py-2.5">
              <p className="text-lg font-bold text-foreground">{agent.metric}</p>
              <p className="text-[0.65rem] text-muted-foreground">{agent.metricLabel}</p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-border/30 pt-3">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Zap className="size-3 text-primary" />
                <span className="font-medium">{agent.actionsToday}</span> actions today
              </div>
              <Link href="/ai-command-center/config">
                <Button variant="ghost" size="xs" className="gap-1 text-primary">
                  <Settings className="size-3" />
                  Configure
                </Button>
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
