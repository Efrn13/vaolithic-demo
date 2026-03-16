"use client"

import { useParams } from "next/navigation"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  Building2,
  Layers,
  DollarSign,
  Calendar,
  Wrench,
  Wifi,
  Tv,
  AirVent,
  Bath,
  Phone,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from "lucide-react"

const mockAmenities = [
  { name: "Private Bathroom", icon: Bath },
  { name: "Climate Control", icon: AirVent },
  { name: "Wi-Fi", icon: Wifi },
  { name: "Cable TV", icon: Tv },
  { name: "Emergency Call System", icon: Phone },
]

const mockMaintenanceHistory = [
  {
    id: "wo1",
    title: "HVAC filter replacement",
    date: "Dec 28, 2024",
    status: "Completed",
    priority: "Low",
    assignee: "Maintenance Team",
    description: "Routine quarterly HVAC filter change",
  },
  {
    id: "wo2",
    title: "Bathroom faucet leak repair",
    date: "Dec 15, 2024",
    status: "Completed",
    priority: "Medium",
    assignee: "J. Martinez",
    description: "Fixed dripping faucet in bathroom sink",
  },
  {
    id: "wo3",
    title: "Window blind replacement",
    date: "Jan 5, 2025",
    status: "In Progress",
    priority: "Low",
    assignee: "Maintenance Team",
    description: "Replace broken window blinds in living area",
  },
]

const priorityColors: Record<string, string> = {
  Low: "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]",
  Medium: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  High: "bg-red-500/15 text-red-700 dark:text-red-400",
}

const statusColors: Record<string, string> = {
  Completed: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  "In Progress": "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  Pending: "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]",
}

export default function ResidentHousingPage() {
  const params = useParams()
  const { currentCommunity } = useCommunity()
  const resident = getResident(currentCommunity.id, params.residentId as string)

  if (!resident) return null

  return (
    <div className="space-y-6 p-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Room Details */}
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <Home className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Room Details</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Room Number</span>
              <span className="text-sm font-semibold text-foreground">{resident.unitNumber}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Building</span>
              <span className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <Building2 className="size-3 text-muted-foreground" />
                Main Building
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Floor</span>
              <span className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <Layers className="size-3 text-muted-foreground" />
                Floor {resident.floor}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Wing</span>
              <span className="text-sm font-medium text-foreground">{resident.wing}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Room Type</span>
              <Badge variant="secondary" className="text-[0.6rem] h-4">
                {resident.careLevel === "Independent Living" ? "Studio Suite" : "Private Room"}
              </Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">View</span>
              <span className="text-sm font-medium text-foreground">
                {resident.floor >= 2 ? "Garden Courtyard" : "Patio"}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Square Footage</span>
              <span className="text-sm font-medium text-foreground">
                {resident.careLevel === "Independent Living" ? "450" : resident.careLevel === "Skilled Nursing" ? "280" : "350"} sq ft
              </span>
            </div>
          </div>
        </GlassCard>

        {/* Lease Information */}
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <DollarSign className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Lease Information</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Move-In Date</span>
              <span className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <Calendar className="size-3 text-muted-foreground" />
                {new Date(resident.moveInDate).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Monthly Rate</span>
              <span className="text-sm font-bold text-foreground">
                ${resident.monthlyRate.toLocaleString()}/mo
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Last Rate Increase</span>
              <span className="text-sm font-medium text-foreground">Jan 1, 2025 (+3%)</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Contract Type</span>
              <Badge variant="secondary" className="text-[0.6rem] h-4">Month-to-Month</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Payer Type</span>
              <Badge variant="secondary" className="text-[0.6rem] h-4">{resident.payerType}</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Community Fee</span>
              <span className="text-sm font-medium text-foreground">$2,500 (Paid)</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Deposit</span>
              <span className="text-sm font-medium text-foreground">$1,000 (Refundable)</span>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Room Amenities */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <CheckCircle2 className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Room Amenities</h3>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {mockAmenities.map((amenity) => (
            <div
              key={amenity.name}
              className="flex items-center gap-2.5 rounded-lg border border-border/40 px-3 py-2.5"
            >
              <div className="flex size-8 items-center justify-center rounded-full bg-primary/10">
                <amenity.icon className="size-4 text-primary" />
              </div>
              <span className="text-xs font-medium text-foreground">{amenity.name}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Maintenance History */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wrench className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Maintenance History</h3>
          </div>
          <Badge variant="secondary" className="text-[0.6rem] h-4">
            {mockMaintenanceHistory.filter(w => w.status !== "Completed").length} open
          </Badge>
        </div>
        <div className="space-y-3">
          {mockMaintenanceHistory.map((wo) => (
            <div
              key={wo.id}
              className="rounded-lg border border-border/40 p-3"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{wo.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{wo.description}</p>
                </div>
                <div className="flex items-center gap-2 ml-3 shrink-0">
                  <Badge className={`text-[0.6rem] h-4 border-0 ${priorityColors[wo.priority] || ""}`}>
                    {wo.priority}
                  </Badge>
                  <Badge className={`text-[0.6rem] h-4 border-0 ${statusColors[wo.status] || ""}`}>
                    {wo.status}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                {wo.status === "Completed" ? (
                  <CheckCircle2 className="size-3 text-emerald-500" />
                ) : wo.status === "In Progress" ? (
                  <Clock className="size-3 text-amber-500" />
                ) : (
                  <AlertTriangle className="size-3 text-[#76FB91]" />
                )}
                <span>{wo.date}</span>
                <span className="text-border">|</span>
                <span>{wo.assignee}</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
