"use client"

import { useState } from "react"
import Link from "next/link"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Brain,
  Shield,
  Heart,
  TrendingUp,
  FileSearch,
  Users,
  Pill,
  Wrench,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Mail,
  Bell,
  MessageSquare,
} from "lucide-react"

interface AgentConfig {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  enabled: boolean
  sensitivity: number // 0=Low, 1=Medium, 2=High
  autonomy: "alert-only" | "suggest-actions" | "auto-execute"
  notifications: {
    email: boolean
    inApp: boolean
    sms: boolean
  }
}

const initialConfigs: AgentConfig[] = [
  {
    id: "fall-prevention",
    name: "Fall Prevention AI",
    description: "Monitors resident movement patterns and environmental factors to predict and prevent fall incidents in real-time.",
    icon: <Shield className="size-5" />,
    enabled: true,
    sensitivity: 2,
    autonomy: "auto-execute",
    notifications: { email: true, inApp: true, sms: true },
  },
  {
    id: "medication-safety",
    name: "Medication Safety Agent",
    description: "Cross-references medication orders against resident profiles to detect interactions, duplications, and contraindications.",
    icon: <Pill className="size-5" />,
    enabled: true,
    sensitivity: 2,
    autonomy: "suggest-actions",
    notifications: { email: true, inApp: true, sms: true },
  },
  {
    id: "revenue-optimizer",
    name: "Revenue Optimizer",
    description: "Analyzes billing patterns, occupancy data, and care level transitions to identify revenue optimization opportunities.",
    icon: <TrendingUp className="size-5" />,
    enabled: true,
    sensitivity: 1,
    autonomy: "suggest-actions",
    notifications: { email: true, inApp: true, sms: false },
  },
  {
    id: "care-plan-generator",
    name: "Care Plan Generator",
    description: "Generates individualized care plans based on assessments, diagnoses, and evidence-based best practices.",
    icon: <Heart className="size-5" />,
    enabled: true,
    sensitivity: 1,
    autonomy: "suggest-actions",
    notifications: { email: false, inApp: true, sms: false },
  },
  {
    id: "claims-scrubber",
    name: "Claims Scrubber",
    description: "Pre-screens all outgoing claims for coding errors, missing documentation, and compliance issues before submission.",
    icon: <FileSearch className="size-5" />,
    enabled: true,
    sensitivity: 2,
    autonomy: "auto-execute",
    notifications: { email: true, inApp: true, sms: false },
  },
  {
    id: "staffing-predictor",
    name: "Staffing Predictor",
    description: "Forecasts staffing needs based on census predictions, historical patterns, seasonality, and call-out probability.",
    icon: <Users className="size-5" />,
    enabled: true,
    sensitivity: 1,
    autonomy: "alert-only",
    notifications: { email: true, inApp: true, sms: false },
  },
  {
    id: "clinical-documentation",
    name: "Clinical Documentation AI",
    description: "Assists nurses and CNAs with clinical documentation by suggesting narratives and ensuring regulatory compliance.",
    icon: <Brain className="size-5" />,
    enabled: true,
    sensitivity: 1,
    autonomy: "suggest-actions",
    notifications: { email: false, inApp: true, sms: false },
  },
  {
    id: "maintenance-predictor",
    name: "Maintenance Predictor",
    description: "Predicts equipment failures and maintenance needs using IoT sensor data and historical maintenance records.",
    icon: <Wrench className="size-5" />,
    enabled: true,
    sensitivity: 0,
    autonomy: "alert-only",
    notifications: { email: true, inApp: true, sms: false },
  },
]

const sensitivityLabels = ["Low", "Medium", "High"]
const autonomyOptions: { value: AgentConfig["autonomy"]; label: string; description: string }[] = [
  { value: "alert-only", label: "Alert Only", description: "Sends notifications without taking action" },
  { value: "suggest-actions", label: "Suggest Actions", description: "Recommends actions for human approval" },
  { value: "auto-execute", label: "Auto-Execute", description: "Takes action automatically when confident" },
]

export default function AgentConfigurationPage() {
  const [configs, setConfigs] = useState(initialConfigs)
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set(["fall-prevention", "medication-safety", "revenue-optimizer", "care-plan-generator"])
  )

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const updateConfig = (id: string, updates: Partial<AgentConfig>) => {
    setConfigs((prev) =>
      prev.map((config) =>
        config.id === id ? { ...config, ...updates } : config
      )
    )
  }

  const updateNotification = (id: string, key: keyof AgentConfig["notifications"], value: boolean) => {
    setConfigs((prev) =>
      prev.map((config) =>
        config.id === id
          ? { ...config, notifications: { ...config.notifications, [key]: value } }
          : config
      )
    )
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Agent Configuration"
        description="Fine-tune AI agent behavior, sensitivity, and notification preferences"
      >
        <div className="flex items-center gap-2">
          <Link href="/ai-command-center">
            <Button variant="outline" size="sm" className="gap-1">
              <ArrowLeft className="size-3" />
              Command Center
            </Button>
          </Link>
        </div>
      </PageHeader>

      {/* Agent Configuration Cards */}
      <div className="space-y-4">
        {configs.map((config) => {
          const isExpanded = expandedIds.has(config.id)
          return (
            <GlassCard
              key={config.id}
              className={`overflow-hidden transition-all ${
                !config.enabled ? "opacity-60" : ""
              }`}
            >
              {/* Header / Toggle row */}
              <button
                onClick={() => toggleExpanded(config.id)}
                className="flex w-full items-center gap-4 text-left"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {config.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-foreground">{config.name}</h3>
                    <Badge
                      variant={config.enabled ? "default" : "secondary"}
                      className="text-[0.6rem] h-[18px]"
                    >
                      {config.enabled ? "Enabled" : "Disabled"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground truncate">
                    {config.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded-md border border-border/50 px-2 py-0.5">
                      {sensitivityLabels[config.sensitivity]}
                    </span>
                    <span className="rounded-md border border-border/50 px-2 py-0.5">
                      {autonomyOptions.find((o) => o.value === config.autonomy)?.label}
                    </span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="size-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="size-4 text-muted-foreground" />
                  )}
                </div>
              </button>

              {/* Expanded Configuration Panel */}
              {isExpanded && (
                <div className="mt-5 space-y-6 border-t border-border/30 pt-5">
                  {/* Enable / Disable toggle */}
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Agent Status</Label>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Enable or disable this AI agent
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {config.enabled ? "Active" : "Inactive"}
                      </span>
                      <Switch
                        checked={config.enabled}
                        onCheckedChange={(checked) =>
                          updateConfig(config.id, { enabled: !!checked })
                        }
                      />
                    </div>
                  </div>

                  {/* Sensitivity Slider */}
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm font-medium">Sensitivity Level</Label>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Controls how aggressively the agent detects and flags events
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Slider
                        value={[config.sensitivity]}
                        onValueChange={(val) =>
                          updateConfig(config.id, { sensitivity: Array.isArray(val) ? val[0] : val })
                        }
                        min={0}
                        max={2}
                        step={1}
                      />
                      <div className="flex justify-between text-[0.65rem] text-muted-foreground">
                        <span className={config.sensitivity === 0 ? "text-primary font-semibold" : ""}>
                          Low
                        </span>
                        <span className={config.sensitivity === 1 ? "text-primary font-semibold" : ""}>
                          Medium
                        </span>
                        <span className={config.sensitivity === 2 ? "text-primary font-semibold" : ""}>
                          High
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Autonomy Level */}
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm font-medium">Autonomy Level</Label>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Determines how much authority the agent has to take actions
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {autonomyOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => updateConfig(config.id, { autonomy: option.value })}
                          className={`rounded-lg border p-3 text-left transition-all ${
                            config.autonomy === option.value
                              ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                              : "border-border/50 hover:border-border hover:bg-muted/30"
                          }`}
                        >
                          <p
                            className={`text-xs font-semibold ${
                              config.autonomy === option.value
                                ? "text-primary"
                                : "text-foreground"
                            }`}
                          >
                            {option.label}
                          </p>
                          <p className="mt-0.5 text-[0.65rem] text-muted-foreground">
                            {option.description}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notification Preferences */}
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm font-medium">Notification Preferences</Label>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Choose how you receive alerts from this agent
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={config.notifications.email}
                          onCheckedChange={(checked) =>
                            updateNotification(config.id, "email", !!checked)
                          }
                        />
                        <div className="flex items-center gap-1.5 text-xs text-foreground">
                          <Mail className="size-3 text-muted-foreground" />
                          Email
                        </div>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={config.notifications.inApp}
                          onCheckedChange={(checked) =>
                            updateNotification(config.id, "inApp", !!checked)
                          }
                        />
                        <div className="flex items-center gap-1.5 text-xs text-foreground">
                          <Bell className="size-3 text-muted-foreground" />
                          In-App
                        </div>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={config.notifications.sms}
                          onCheckedChange={(checked) =>
                            updateNotification(config.id, "sms", !!checked)
                          }
                        />
                        <div className="flex items-center gap-1.5 text-xs text-foreground">
                          <MessageSquare className="size-3 text-muted-foreground" />
                          SMS
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </GlassCard>
          )
        })}
      </div>
    </div>
  )
}
