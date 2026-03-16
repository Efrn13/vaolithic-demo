"use client"

import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Link2,
  Settings,
  Database,
  CreditCard,
  FileSignature,
  Phone,
  Pill,
} from "lucide-react"

const integrations = [
  {
    name: "PointClickCare",
    description: "Electronic Health Records (EHR) integration for clinical documentation and care management.",
    icon: Database,
    connected: true,
    lastSync: "5 min ago",
    category: "Clinical",
  },
  {
    name: "Yardi",
    description: "Property management and accounting platform for unit tracking and lease management.",
    icon: Link2,
    connected: true,
    lastSync: "15 min ago",
    category: "Property",
  },
  {
    name: "QuickBooks",
    description: "Financial accounting and billing integration for invoicing and accounts receivable.",
    icon: CreditCard,
    connected: true,
    lastSync: "1 hour ago",
    category: "Finance",
  },
  {
    name: "DocuSign",
    description: "Electronic signature platform for admission agreements, consent forms, and contracts.",
    icon: FileSignature,
    connected: false,
    lastSync: null,
    category: "Documents",
  },
  {
    name: "Twilio",
    description: "Communication platform for SMS notifications, alerts, and family messaging.",
    icon: Phone,
    connected: false,
    lastSync: null,
    category: "Communications",
  },
  {
    name: "PharMerica",
    description: "Pharmacy integration for medication orders, refills, and eMAR connectivity.",
    icon: Pill,
    connected: true,
    lastSync: "30 min ago",
    category: "Pharmacy",
  },
]

export default function IntegrationsPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Integrations"
        description="Manage connected services and third-party platforms"
      />

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Connected</p>
          <p className="mt-2 text-2xl font-bold text-emerald-500 font-mono">
            {integrations.filter(i => i.connected).length}
          </p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Not Connected</p>
          <p className="mt-2 text-2xl font-bold text-muted-foreground font-mono">
            {integrations.filter(i => !i.connected).length}
          </p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Available</p>
          <p className="mt-2 text-2xl font-bold text-foreground font-mono">{integrations.length}</p>
        </GlassCard>
      </div>

      {/* Integration Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration) => (
          <GlassCard key={integration.name}>
            <div className="flex items-start gap-3">
              <div className={`flex size-12 items-center justify-center rounded-xl ${
                integration.connected ? "bg-primary/10" : "bg-muted"
              }`}>
                <integration.icon className={`size-6 ${
                  integration.connected ? "text-primary" : "text-muted-foreground"
                }`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">{integration.name}</h3>
                  <Badge
                    variant="secondary"
                    className={`text-[0.55rem] ${
                      integration.connected
                        ? "bg-emerald-500/10 text-emerald-600"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {integration.connected ? "Connected" : "Not Connected"}
                  </Badge>
                </div>
                <Badge variant="secondary" className="mt-1 text-[0.55rem]">{integration.category}</Badge>
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground leading-relaxed">{integration.description}</p>
            <div className="mt-4 flex items-center justify-between border-t border-border/30 pt-3">
              {integration.lastSync ? (
                <span className="text-[0.65rem] text-muted-foreground">Last sync: {integration.lastSync}</span>
              ) : (
                <span className="text-[0.65rem] text-muted-foreground">Not configured</span>
              )}
              <Button variant="outline" size="xs" className="gap-1">
                <Settings className="size-3" />
                Configure
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
