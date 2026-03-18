"use client"

import { useMemo } from "react"
import { useParams } from "next/navigation"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
import { getResidentClinicalSignals } from "@/data/resident-clinical-signals"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Users,
  Phone,
  Mail,
  MessageSquare,
  Globe,
  Shield,
  Calendar,
  Clock,
  CheckCircle2,
  Settings,
  Bell,
  Eye,
  CreditCard,
  AlertTriangle,
} from "lucide-react"

const mockCommunicationLog = [
  {
    id: "cl1",
    type: "Phone Call",
    contact: "Michael Vance",
    date: "Jan 2, 2025",
    time: "3:30 PM",
    summary: "Discussed mother's medication change. Family approved new dosage of Amlodipine.",
    staff: "Nurse Rodriguez",
  },
  {
    id: "cl2",
    type: "Portal Message",
    contact: "Karen Vance",
    date: "Dec 28, 2024",
    time: "10:15 AM",
    summary: "Requested update on holiday activity schedule. Response sent with January calendar.",
    staff: "Activities Director",
  },
  {
    id: "cl3",
    type: "In-Person Visit",
    contact: "Michael Vance",
    date: "Dec 25, 2024",
    time: "2:00 PM",
    summary: "Christmas visit. Brought family photos and gifts. Resident in good spirits.",
    staff: "Front Desk",
  },
  {
    id: "cl4",
    type: "Email",
    contact: "Karen Vance",
    date: "Dec 20, 2024",
    time: "9:00 AM",
    summary: "Sent monthly care summary and billing statement for December.",
    staff: "Admin Office",
  },
]

const commTypeColors: Record<string, string> = {
  "Phone Call": "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]",
  "Portal Message": "bg-purple-500/15 text-purple-700 dark:text-purple-400",
  "In-Person Visit": "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  Email: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
}

const commTypeIcons: Record<string, typeof Phone> = {
  "Phone Call": Phone,
  "Portal Message": Globe,
  "In-Person Visit": Users,
  Email: Mail,
}

export default function ResidentFamilyPage() {
  const params = useParams()
  const { currentCommunity } = useCommunity()
  const resident = getResident(currentCommunity.id, params.residentId as string)

  const signals = useMemo(
    () => getResidentClinicalSignals(currentCommunity.id, params.residentId as string),
    [currentCommunity.id, params.residentId]
  )

  if (!resident) return null

  // Mock portal access data
  const portalAccess = [
    { contact: resident.emergencyContacts[0]?.name || "N/A", hasAccess: true, lastLogin: "Jan 2, 2025" },
    ...(resident.emergencyContacts[1]
      ? [{ contact: resident.emergencyContacts[1].name, hasAccess: true, lastLogin: "Dec 29, 2024" }]
      : []),
  ]

  return (
    <div className="space-y-6 p-6">
      {/* Pending Clinical Follow-Up — conditional */}
      {signals.familyFollowUpItems.length > 0 && (
        <GlassCard className="border-amber-500/30 bg-amber-500/[0.03]">
          <div className="mb-3 flex items-center gap-2">
            <AlertTriangle className="size-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-sm font-semibold text-foreground">Pending Clinical Follow-Up</h3>
            <Badge className="ml-auto text-[0.6rem] h-4 border-0 bg-amber-500/15 text-amber-700 dark:text-amber-400">
              {signals.familyFollowUpItems.length} pending
            </Badge>
          </div>
          <div className="space-y-2">
            {signals.familyFollowUpItems.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border border-amber-500/20 bg-amber-500/[0.04] px-3 py-2.5"
              >
                <div className="mt-0.5 size-1.5 shrink-0 rounded-full bg-amber-500" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{item.familyMember}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.reason}</p>
                </div>
                <span className="text-[0.65rem] text-muted-foreground whitespace-nowrap">{item.timeAgo}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Family Members */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Family Members</h3>
          </div>
          <Badge variant="secondary" className="text-[0.6rem] h-4">
            {resident.emergencyContacts.length} contacts
          </Badge>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {resident.emergencyContacts.map((contact, i) => (
            <div
              key={i}
              className="rounded-lg border border-border/40 p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {contact.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{contact.name}</p>
                  <Badge variant="secondary" className="text-[0.6rem] h-4 mt-0.5">{contact.relation}</Badge>
                </div>
                {portalAccess.find(p => p.contact === contact.name)?.hasAccess && (
                  <Badge className="text-[0.6rem] h-4 border-0 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                    <Globe className="size-2.5 mr-0.5" />
                    Portal Active
                  </Badge>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Phone className="size-3" />
                  <span>{contact.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Mail className="size-3" />
                  <span>{contact.email}</span>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <Button variant="outline" size="xs" className="text-xs">
                  <Phone className="size-3 mr-1" />
                  Call
                </Button>
                <Button variant="outline" size="xs" className="text-xs">
                  <Mail className="size-3 mr-1" />
                  Email
                </Button>
                <Button variant="outline" size="xs" className="text-xs">
                  <MessageSquare className="size-3 mr-1" />
                  Message
                </Button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Communication Log */}
        <div className="lg:col-span-2">
          <GlassCard>
            <div className="mb-4 flex items-center gap-2">
              <MessageSquare className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Communication Log</h3>
            </div>
            <div className="space-y-3">
              {mockCommunicationLog.map((entry) => {
                const TypeIcon = commTypeIcons[entry.type] || MessageSquare
                return (
                  <div
                    key={entry.id}
                    className="rounded-lg border border-border/40 p-3"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <TypeIcon className="size-3.5 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">{entry.contact}</span>
                      </div>
                      <Badge className={`text-[0.6rem] h-4 border-0 ${commTypeColors[entry.type] || ""}`}>
                        {entry.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{entry.summary}</p>
                    <div className="flex items-center gap-3 text-[0.65rem] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="size-2.5" />
                        {entry.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="size-2.5" />
                        {entry.time}
                      </span>
                      <span className="text-border">|</span>
                      <span>{entry.staff}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </GlassCard>
        </div>

        {/* Portal Settings */}
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <Settings className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Portal Settings</h3>
          </div>
          <div className="space-y-4">
            {/* Portal Access Status */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Access Status</p>
              {portalAccess.map((access, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2"
                >
                  <span className="text-xs font-medium text-foreground">{access.contact}</span>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-3 text-emerald-500" />
                    <span className="text-[0.6rem] text-muted-foreground">Active</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Notification Preferences */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Notifications</p>
              <div className="space-y-1.5">
                {[
                  { label: "Care Plan Updates", enabled: true },
                  { label: "Medication Changes", enabled: true },
                  { label: "Activity Reports", enabled: true },
                  { label: "Billing Alerts", enabled: false },
                  { label: "Incident Reports", enabled: true },
                ].map((pref, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2"
                  >
                    <span className="text-xs text-foreground flex items-center gap-1.5">
                      {pref.enabled ? (
                        <Bell className="size-3 text-primary" />
                      ) : (
                        <Bell className="size-3 text-muted-foreground" />
                      )}
                      {pref.label}
                    </span>
                    <Badge
                      className={`text-[0.6rem] h-4 border-0 ${
                        pref.enabled
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          : "bg-gray-500/15 text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {pref.enabled ? "On" : "Off"}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Portal Permissions */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Permissions</p>
              <div className="space-y-1.5">
                {[
                  { label: "View Care Records", icon: Eye },
                  { label: "View Billing", icon: CreditCard },
                  { label: "Message Staff", icon: MessageSquare },
                  { label: "View Activity Calendar", icon: Calendar },
                ].map((perm, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-lg border border-border/40 px-3 py-2"
                  >
                    <Shield className="size-3 text-primary" />
                    <perm.icon className="size-3 text-muted-foreground" />
                    <span className="text-xs text-foreground">{perm.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
