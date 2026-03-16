"use client"

import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Plus,
  Star,
  Phone,
  ChevronRight,
  ShieldCheck,
} from "lucide-react"

type ContractStatus = "Active" | "Expiring Soon" | "Expired" | "Pending"

interface Vendor {
  id: string
  company: string
  category: string
  contact: string
  phone: string
  contractStatus: ContractStatus
  insuranceExpiry: string
  rating: number
}

const mockVendors: Vendor[] = [
  { id: "1", company: "Pacific Plumbing Co.", category: "Plumbing", contact: "David Torres", phone: "(858) 555-0111", contractStatus: "Active", insuranceExpiry: "Sep 15, 2026", rating: 4.8 },
  { id: "2", company: "SoCal HVAC Solutions", category: "HVAC", contact: "Karen Liu", phone: "(661) 555-0222", contractStatus: "Active", insuranceExpiry: "Dec 1, 2026", rating: 4.5 },
  { id: "3", company: "Green Valley Landscaping", category: "Landscaping", contact: "Miguel Reyes", phone: "(805) 555-0333", contractStatus: "Expiring Soon", insuranceExpiry: "Apr 20, 2026", rating: 4.2 },
  { id: "4", company: "Pristine Clean Services", category: "Cleaning", contact: "Angela Park", phone: "(714) 555-0444", contractStatus: "Active", insuranceExpiry: "Nov 30, 2026", rating: 4.9 },
  { id: "5", company: "MedSupply Direct", category: "Medical Supplies", contact: "Dr. Sarah Kim", phone: "(559) 555-0555", contractStatus: "Pending", insuranceExpiry: "Jun 15, 2026", rating: 4.6 },
  { id: "6", company: "Coastal Cuisine Catering", category: "Food Service", contact: "Chef Marco Rossi", phone: "(951) 555-0666", contractStatus: "Active", insuranceExpiry: "Aug 10, 2026", rating: 4.7 },
]

const contractStatusColor: Record<ContractStatus, string> = {
  Active: "bg-emerald-500/10 text-emerald-600",
  "Expiring Soon": "bg-amber-500/10 text-amber-600",
  Expired: "bg-red-500/10 text-red-600",
  Pending: "bg-[#76FB91]/10 text-[#76FB91]",
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating)
  const hasHalf = rating - fullStars >= 0.5

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`size-3 ${
              i < fullStars
                ? "fill-amber-400 text-amber-400"
                : i === fullStars && hasHalf
                ? "fill-amber-400/50 text-amber-400"
                : "fill-muted text-muted"
            }`}
          />
        ))}
      </div>
      <span className="text-[0.65rem] text-muted-foreground font-mono ml-0.5">
        {rating.toFixed(1)}
      </span>
    </div>
  )
}

export default function VendorsPage() {
  const { currentCommunity } = useCommunity()

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Vendors"
        description={`Vendor management and compliance for ${currentCommunity.name}`}
      >
        <Button size="sm">
          <Plus className="size-3.5 mr-1.5" />
          Add Vendor
        </Button>
      </PageHeader>

      {/* Summary Stats */}
      <div className="flex flex-wrap gap-6 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Total Vendors:</span>
          <span className="font-semibold text-foreground">{mockVendors.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Active Contracts:</span>
          <span className="font-semibold text-emerald-600">
            {mockVendors.filter((v) => v.contractStatus === "Active").length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Expiring Soon:</span>
          <span className="font-semibold text-amber-600">
            {mockVendors.filter((v) => v.contractStatus === "Expiring Soon").length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-3.5 text-emerald-500" />
          <span className="text-muted-foreground">All Insured</span>
        </div>
      </div>

      {/* Vendors Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Company Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Contact</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Phone</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Contract Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Insurance Expiry</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Rating</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {mockVendors.map((vendor) => (
                <tr
                  key={vendor.id}
                  className="transition-colors hover:bg-muted/50 cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground text-xs">{vendor.company}</p>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="text-[0.65rem]">
                      {vendor.category}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-foreground text-xs">
                    {vendor.contact}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Phone className="size-3" />
                      {vendor.phone}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${contractStatusColor[vendor.contractStatus]}`}
                    >
                      {vendor.contractStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">
                    {vendor.insuranceExpiry}
                  </td>
                  <td className="px-4 py-3">
                    <StarRating rating={vendor.rating} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <ChevronRight className="size-3.5 text-muted-foreground/50" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Footer */}
        <div className="border-t border-border/50 px-4 py-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>{mockVendors.length} vendors</span>
          <span className="font-mono">
            Avg Rating: {(mockVendors.reduce((s, v) => s + v.rating, 0) / mockVendors.length).toFixed(1)}
          </span>
        </div>
      </GlassCard>
    </div>
  )
}
