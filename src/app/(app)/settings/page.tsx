"use client"

import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Building2,
  Server,
  PenSquare,
} from "lucide-react"

const communityInfo = [
  { label: "Community Name", value: "Oakwood Terrace Senior Living" },
  { label: "Address", value: "1234 Oak Lane, Springfield, IL 62701" },
  { label: "Phone", value: "(555) 123-4567" },
  { label: "License #", value: "IL-ALF-2024-00847" },
  { label: "Administrator", value: "David Kim, NHA" },
  { label: "Capacity", value: "150 units (IL: 60, AL: 60, MC: 30)" },
  { label: "Year Established", value: "2012" },
]

const systemInfo = [
  { label: "Platform Version", value: "Vaolithic v2.4.1" },
  { label: "Last Updated", value: "Mar 10, 2025" },
  { label: "Database", value: "PostgreSQL 15.4" },
  { label: "Uptime", value: "99.97% (30-day)" },
  { label: "API Version", value: "v3.2" },
]

export default function SettingsPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Settings"
        description="Community configuration and system preferences"
      />

      {/* Community Profile */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Community Profile</h3>
          </div>
          <Button variant="outline" size="xs" className="gap-1">
            <PenSquare className="size-3" />
            Edit
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {communityInfo.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{item.label}</p>
              <p className="text-sm text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* System Information */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <Server className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">System Information</h3>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {systemInfo.map((item) => (
            <div key={item.label} className="rounded-lg border border-border/50 p-3">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{item.label}</p>
              <p className="mt-1 text-sm font-mono text-foreground">{item.value}</p>
            </div>
          ))}
          <div className="rounded-lg border border-border/50 p-3">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Environment</p>
            <div className="mt-1 flex gap-2">
              <Badge className="bg-emerald-500/10 text-emerald-600 text-[0.6rem]">Production</Badge>
              <Badge variant="secondary" className="text-[0.6rem]">US-East-1</Badge>
              <Badge variant="secondary" className="text-[0.6rem]">HIPAA</Badge>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
