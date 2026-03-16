"use client"

import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sparkles,
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Shield,
  Pill,
  Brain,
  ArrowRight,
  Clock,
} from "lucide-react"

const diagnoses = [
  "Alzheimer's Disease (G30.9)",
  "Type 2 Diabetes (E11.9)",
  "Hypertension (I10)",
  "Osteoarthritis (M19.90)",
  "Atrial Fibrillation (I48.91)",
]

const medications = [
  "Donepezil 10mg - Daily",
  "Metformin 500mg - BID",
  "Lisinopril 20mg - Daily",
  "Warfarin 5mg - Daily",
  "Acetaminophen 500mg - PRN",
]

const redFlags = [
  { flag: "Fall history (3 in past 6 months)", severity: "high" },
  { flag: "Wandering risk - elopement attempt documented", severity: "high" },
  { flag: "Anticoagulant therapy requiring INR monitoring", severity: "medium" },
]

const insuranceItems = [
  { item: "Medicare Part A", status: "verified" },
  { item: "Medicare Part B", status: "verified" },
  { item: "Medigap Plan F", status: "verified" },
  { item: "Long-term Care Insurance", status: "pending" },
]

export default function IntakeProcessingPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="AI Intake Processor"
        description="Transform referral packets into structured assessments"
      >
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="size-3" />
          KEY DEMO
        </Badge>
      </PageHeader>

      {/* Upload Area */}
      <GlassCard>
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border/50 bg-muted/20 px-6 py-12 transition-colors hover:border-primary/30 hover:bg-primary/5">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10">
            <Upload className="size-8 text-primary" />
          </div>
          <p className="mt-4 text-sm font-semibold text-foreground">Upload Referral Packet</p>
          <p className="mt-1 text-xs text-muted-foreground">Drop files or click to browse</p>
          <p className="mt-1 text-[0.65rem] text-muted-foreground">Supports PDF, DOCX, images (up to 100MB)</p>
          <Button variant="outline" size="sm" className="mt-4 gap-1.5">
            <FileText className="size-3.5" />
            Select Files
          </Button>
        </div>
      </GlassCard>

      {/* Transformation Banner */}
      <div className="glass-card flex items-center justify-center gap-4 border-primary/20 bg-primary/5 p-4">
        <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2">
          <FileText className="size-4 text-muted-foreground" />
          <span className="text-xs font-medium text-muted-foreground">70-page referral packet</span>
        </div>
        <div className="flex items-center gap-1">
          <ArrowRight className="size-4 text-primary" />
          <Sparkles className="size-4 text-primary" />
          <ArrowRight className="size-4 text-primary" />
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2">
          <CheckCircle2 className="size-4 text-primary" />
          <span className="text-xs font-medium text-primary">Structured summary in 30 seconds</span>
        </div>
      </div>

      {/* AI Processing Demo */}
      <GlassCard>
        <div className="mb-5 flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10">
            <Sparkles className="size-4 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">AI Processing Demo</h3>
            <p className="text-xs text-muted-foreground">Sample processed referral packet</p>
          </div>
          <Badge variant="secondary" className="ml-auto gap-1 text-xs">
            <Clock className="size-3" />
            Processed in 28s
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-5">
            {/* Patient Info */}
            <div className="rounded-lg border border-border/50 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Patient Information</p>
              <p className="mt-2 text-lg font-bold text-foreground">Richard Morrison, 84M</p>
              <div className="mt-2 flex gap-2">
                <Badge variant="secondary" className="text-xs">Medicare</Badge>
                <Badge variant="secondary" className="text-xs">Alzheimer&apos;s</Badge>
                <Badge variant="secondary" className="text-xs">Fall Risk</Badge>
              </div>
            </div>

            {/* Diagnoses */}
            <div className="rounded-lg border border-border/50 p-4">
              <div className="flex items-center gap-2">
                <Brain className="size-4 text-primary" />
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Diagnosis Summary</p>
                <Badge variant="secondary" className="ml-auto text-[0.6rem]">Auto-extracted</Badge>
              </div>
              <div className="mt-3 space-y-1.5">
                {diagnoses.map((dx) => (
                  <div key={dx} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="size-1.5 rounded-full bg-primary" />
                    {dx}
                  </div>
                ))}
              </div>
            </div>

            {/* Medications */}
            <div className="rounded-lg border border-border/50 p-4">
              <div className="flex items-center gap-2">
                <Pill className="size-4 text-primary" />
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Medications</p>
                <Badge variant="secondary" className="ml-auto text-[0.6rem]">{medications.length} medications</Badge>
              </div>
              <div className="mt-3 space-y-1.5">
                {medications.map((med) => (
                  <div key={med} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="size-1.5 rounded-full bg-[#76FB91]" />
                    {med}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-5">
            {/* Care Level Recommendation */}
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Care Level Recommendation</p>
              <div className="mt-3 flex items-center gap-3">
                <span className="text-2xl font-bold text-primary">AL - Level 3</span>
                <Badge className="bg-primary text-primary-foreground">94% confidence</Badge>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Based on ADL dependencies (bathing, dressing, medication management), cognitive status,
                and behavioral considerations.
              </p>
            </div>

            {/* Insurance Verification */}
            <div className="rounded-lg border border-border/50 p-4">
              <div className="flex items-center gap-2">
                <Shield className="size-4 text-primary" />
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Insurance Verification</p>
              </div>
              <div className="mt-3 space-y-2">
                {insuranceItems.map((item) => (
                  <div key={item.item} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{item.item}</span>
                    <Badge
                      variant="secondary"
                      className={`text-[0.6rem] ${
                        item.status === "verified"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-amber-500/10 text-amber-600"
                      }`}
                    >
                      {item.status === "verified" ? "Verified" : "Pending"}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Red Flags */}
            <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="size-4 text-red-500" />
                <p className="text-xs font-medium uppercase tracking-wider text-red-500">Red Flags</p>
              </div>
              <div className="mt-3 space-y-2">
                {redFlags.map((flag) => (
                  <div key={flag.flag} className="flex items-start gap-2">
                    <div className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                      flag.severity === "high" ? "bg-red-500" : "bg-amber-500"
                    }`} />
                    <span className="text-sm text-foreground">{flag.flag}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Recommendation */}
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" />
                <p className="text-xs font-medium uppercase tracking-wider text-primary">AI Recommendation</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground">
                <span className="font-semibold">Accept with conditions.</span> Patient requires secured
                memory care unit with fall prevention protocol. Recommend pre-admission PT/OT evaluation
                and family meeting to establish wandering management plan. Estimated monthly rate: $7,200 (AL Level 3 + MC supplement).
              </p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" className="gap-1">
                  <CheckCircle2 className="size-3.5" />
                  Accept Referral
                </Button>
                <Button variant="outline" size="sm">
                  Request More Info
                </Button>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
