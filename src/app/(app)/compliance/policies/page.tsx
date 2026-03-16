"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Search,
  Stethoscope,
  FileText,
  Users,
  Shield,
  Bug,
  Heart,
} from "lucide-react"

const policyCategories = [
  { name: "Clinical Policies", icon: Stethoscope, count: 24, lastUpdated: "Mar 1, 2025", color: "#76FB91", description: "Care protocols, assessments, and clinical procedures" },
  { name: "Administrative", icon: FileText, count: 18, lastUpdated: "Feb 15, 2025", color: "#76FB91", description: "Operational policies, documentation, and reporting" },
  { name: "Human Resources", icon: Users, count: 15, lastUpdated: "Jan 20, 2025", color: "#42C663", description: "Employment, benefits, and workplace policies" },
  { name: "Safety & Emergency", icon: Shield, count: 12, lastUpdated: "Feb 28, 2025", color: "#f59e0b", description: "Emergency procedures, fire safety, and disaster planning" },
  { name: "Infection Control", icon: Bug, count: 10, lastUpdated: "Mar 5, 2025", color: "#059669", description: "Infection prevention, outbreak management, and PPE" },
  { name: "Resident Rights", icon: Heart, count: 8, lastUpdated: "Dec 10, 2024", color: "#ec4899", description: "Privacy, dignity, grievance procedures, and advocacy" },
]

export default function PoliciesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = policyCategories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Policies & Procedures"
        description="Policy document library and management"
      />

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search policies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-8"
        />
      </div>

      {/* Policy Categories Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((category) => (
          <GlassCard
            key={category.name}
            className="cursor-pointer transition-all hover:scale-[1.01] hover:shadow-md"
          >
            <div className="flex items-start gap-3">
              <div
                className="flex size-10 items-center justify-center rounded-xl"
                style={{ background: `${category.color}26` }}
              >
                <category.icon className="size-5" style={{ color: category.color }} />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground">{category.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{category.description}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border/30 pt-3">
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="text-[0.6rem]">
                  {category.count} policies
                </Badge>
              </div>
              <span className="text-[0.65rem] text-muted-foreground">Updated {category.lastUpdated}</span>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Total count */}
      <div className="text-center text-xs text-muted-foreground">
        {policyCategories.reduce((sum, c) => sum + c.count, 0)} total policies across {policyCategories.length} categories
      </div>
    </div>
  )
}
