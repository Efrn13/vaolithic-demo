"use client"

import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Sparkles,
  Shield,
  Brain,
  BellRing,
  Lock,
  Eye,
  Gauge,
} from "lucide-react"

const aiFeatures = [
  { name: "AI Intake Processing", description: "Automatically process and summarize referral packets", enabled: true },
  { name: "Predictive Analytics", description: "ML-powered predictions for occupancy, revenue, and risk", enabled: true },
  { name: "Natural Language Queries", description: "Ask questions about your community in plain English", enabled: true },
  { name: "Automated Alerts", description: "AI-generated alerts for clinical and operational anomalies", enabled: true },
  { name: "Care Plan Suggestions", description: "AI-assisted care plan recommendations based on assessments", enabled: false },
  { name: "Staffing Optimization", description: "AI-driven staffing level recommendations", enabled: false },
]

const privacySettings = [
  { name: "Data Sharing for Model Training", description: "Allow anonymized data to improve AI models", enabled: false },
  { name: "Anonymize Patient Data", description: "Strip PII before AI processing", enabled: true },
  { name: "Audit Log for AI Actions", description: "Log all AI-initiated actions and recommendations", enabled: true },
  { name: "Human Review Required", description: "Require human approval before AI takes clinical actions", enabled: true },
]

const modelInfo = [
  { label: "Current Model", value: "Vaolithic AI v3.2" },
  { label: "Last Trained", value: "Mar 1, 2025" },
  { label: "Training Data", value: "12M anonymized records" },
  { label: "Accuracy (Clinical)", value: "94.2%" },
  { label: "Accuracy (Operational)", value: "91.8%" },
  { label: "Response Time", value: "< 2 seconds avg" },
]

export default function AiSettingsPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="AI Settings"
        description="Configure AI agent behavior, privacy, and model parameters"
      >
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="size-3" />
          AI Platform
        </Badge>
      </PageHeader>

      {/* Global AI Configuration */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <Brain className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Global AI Configuration</h3>
        </div>
        <div className="space-y-4">
          {aiFeatures.map((feature) => (
            <div
              key={feature.name}
              className="flex items-center justify-between rounded-lg border border-border/50 p-3"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{feature.name}</p>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </div>
              <Switch defaultChecked={feature.enabled} />
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-lg border border-border/50 p-3">
          <div className="flex items-center gap-2">
            <Gauge className="size-4 text-primary" />
            <p className="text-sm font-medium text-foreground">Default Autonomy Level</p>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Controls how independently the AI can act</p>
          <div className="mt-3 flex gap-2">
            {["Advisory", "Assisted", "Autonomous"].map((level) => (
              <button
                key={level}
                className={`flex-1 rounded-md px-3 py-2 text-xs font-medium transition-all ${
                  level === "Assisted"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-border/50 p-3">
          <div className="flex items-center gap-2">
            <BellRing className="size-4 text-primary" />
            <p className="text-sm font-medium text-foreground">Notification Preferences</p>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Choose when to receive AI-generated notifications</p>
          <div className="mt-3 flex gap-2">
            {["Critical Only", "Important", "All Insights"].map((pref) => (
              <button
                key={pref}
                className={`flex-1 rounded-md px-3 py-2 text-xs font-medium transition-all ${
                  pref === "Important"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                {pref}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Data Privacy */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <Lock className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Data Privacy</h3>
        </div>
        <div className="space-y-3">
          {privacySettings.map((setting) => (
            <div
              key={setting.name}
              className="flex items-center justify-between rounded-lg border border-border/50 p-3"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Shield className="size-3.5 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground">{setting.name}</p>
                </div>
                <p className="mt-0.5 ml-5.5 text-xs text-muted-foreground">{setting.description}</p>
              </div>
              <Switch defaultChecked={setting.enabled} />
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Model Information */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <Eye className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Model Information</h3>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modelInfo.map((item) => (
            <div key={item.label} className="rounded-lg border border-border/50 p-3">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{item.label}</p>
              <p className="mt-1 text-sm font-mono text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
