"use client"

import { useState } from "react"
import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Stethoscope,
  Pill,
  FlaskConical,
  Dumbbell,
  UtensilsCrossed,
  ShieldAlert,
} from "lucide-react"

type FilterStatus = "all" | "active" | "pending-review" | "discontinued"

const orders = [
  { id: 1, orderDate: "Jan 2, 2025", resident: "Margaret Johnson", orderType: "Medication", description: "Lisinopril 10mg daily for hypertension", physician: "Dr. Sarah Chen", status: "Active" },
  { id: 2, orderDate: "Jan 2, 2025", resident: "Robert Williams", orderType: "Lab", description: "CBC with differential, BMP — fasting", physician: "Dr. Michael Patel", status: "Pending Review" },
  { id: 3, orderDate: "Jan 1, 2025", resident: "Eleanor Davis", orderType: "Therapy", description: "PT 3x/week for gait training and balance", physician: "Dr. Sarah Chen", status: "Active" },
  { id: 4, orderDate: "Jan 1, 2025", resident: "Harold Martinez", orderType: "Diet", description: "Mechanical soft diet, thickened liquids (nectar)", physician: "Dr. Michael Patel", status: "Active" },
  { id: 5, orderDate: "Dec 31, 2024", resident: "Dorothy Chen", orderType: "Medication", description: "Metformin 500mg BID with meals", physician: "Dr. Sarah Chen", status: "Active" },
  { id: 6, orderDate: "Dec 30, 2024", resident: "James Thompson", orderType: "Activity Restriction", description: "Non-weight-bearing LLE, wheelchair mobility only", physician: "Dr. Michael Patel", status: "Active" },
  { id: 7, orderDate: "Dec 29, 2024", resident: "Patricia Brown", orderType: "Medication", description: "Donepezil 5mg at bedtime — discontinue per family request", physician: "Dr. Sarah Chen", status: "Discontinued" },
  { id: 8, orderDate: "Dec 28, 2024", resident: "George Wilson", orderType: "Lab", description: "HbA1c, lipid panel — routine monitoring", physician: "Dr. Michael Patel", status: "Pending Review" },
]

function getOrderIcon(orderType: string) {
  switch (orderType) {
    case "Medication":
      return <Pill className="size-3.5" />
    case "Lab":
      return <FlaskConical className="size-3.5" />
    case "Therapy":
      return <Dumbbell className="size-3.5" />
    case "Diet":
      return <UtensilsCrossed className="size-3.5" />
    case "Activity Restriction":
      return <ShieldAlert className="size-3.5" />
    default:
      return <Stethoscope className="size-3.5" />
  }
}

function getStatusBadgeClasses(status: string) {
  switch (status) {
    case "Active":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    case "Pending Review":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    case "Discontinued":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
    default:
      return ""
  }
}

function getOrderTypeBadgeClasses(orderType: string) {
  switch (orderType) {
    case "Medication":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    case "Lab":
      return "bg-purple-500/10 text-purple-600 dark:text-purple-400"
    case "Therapy":
      return "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]"
    case "Diet":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    case "Activity Restriction":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
    default:
      return ""
  }
}

export default function PhysicianOrdersPage() {
  const { currentCommunity } = useCommunity()
  const [filter, setFilter] = useState<FilterStatus>("all")

  const filteredOrders = orders.filter((order) => {
    if (filter === "all") return true
    if (filter === "active") return order.status === "Active"
    if (filter === "pending-review") return order.status === "Pending Review"
    if (filter === "discontinued") return order.status === "Discontinued"
    return true
  })

  const filters: { label: string; value: FilterStatus }[] = [
    { label: "All", value: "all" },
    { label: "Active", value: "active" },
    { label: "Pending Review", value: "pending-review" },
    { label: "Discontinued", value: "discontinued" },
  ]

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Physician Orders"
        description={`Active orders and prescriptions for ${currentCommunity.name}`}
      >
        <Badge variant="secondary" className="gap-1">
          <Stethoscope className="size-3" />
          {orders.filter((o) => o.status === "Active").length} Active
        </Badge>
      </PageHeader>

      {/* Filters */}
      <div className="flex items-center gap-2">
        {filters.map((f) => (
          <Button
            key={f.value}
            variant={filter === f.value ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(f.value)}
          >
            {f.label}
            {f.value !== "all" && (
              <Badge variant="secondary" className="ml-1.5 h-4 text-[0.6rem]">
                {orders.filter((o) =>
                  f.value === "active" ? o.status === "Active" :
                  f.value === "pending-review" ? o.status === "Pending Review" :
                  f.value === "discontinued" ? o.status === "Discontinued" : true
                ).length}
              </Badge>
            )}
          </Button>
        ))}
      </div>

      {/* Orders Table */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Orders</h3>
          <Badge variant="secondary" className="text-xs">
            {filteredOrders.length} orders
          </Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Order Date</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Resident</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Order Type</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground min-w-[250px]">Description</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Physician</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="transition-colors hover:bg-muted/30 cursor-pointer">
                  <td className="py-3 text-muted-foreground whitespace-nowrap">{order.orderDate}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-[0.6rem] font-semibold text-primary">
                        {order.resident.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="font-medium text-foreground whitespace-nowrap">{order.resident}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <Badge variant="secondary" className={`gap-1 ${getOrderTypeBadgeClasses(order.orderType)}`}>
                      {getOrderIcon(order.orderType)}
                      {order.orderType}
                    </Badge>
                  </td>
                  <td className="py-3 text-foreground">{order.description}</td>
                  <td className="py-3 text-muted-foreground whitespace-nowrap">{order.physician}</td>
                  <td className="py-3">
                    <Badge variant="secondary" className={getStatusBadgeClasses(order.status)}>
                      {order.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}
