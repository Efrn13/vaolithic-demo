"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  UserPlus,
  Search,
  Phone,
  Mail,
} from "lucide-react"

const departments = ["All", "Nursing", "Admin", "Maintenance", "Activities", "Dining"]

const staffMembers = [
  { name: "Jennifer Adams", title: "Director of Nursing", dept: "Nursing", phone: "(555) 234-5678", email: "j.adams@oakwood.com", status: "Active", hireDate: "Jan 2019" },
  { name: "Michael Torres", title: "LPN", dept: "Nursing", phone: "(555) 345-6789", email: "m.torres@oakwood.com", status: "Active", hireDate: "Mar 2020" },
  { name: "Sarah Johnson", title: "CNA", dept: "Nursing", phone: "(555) 456-7890", email: "s.johnson@oakwood.com", status: "Active", hireDate: "Aug 2021" },
  { name: "David Kim", title: "Administrator", dept: "Admin", phone: "(555) 567-8901", email: "d.kim@oakwood.com", status: "Active", hireDate: "Jun 2018" },
  { name: "Lisa Rodriguez", title: "Office Manager", dept: "Admin", phone: "(555) 678-9012", email: "l.rodriguez@oakwood.com", status: "Active", hireDate: "Nov 2020" },
  { name: "Mark Davis", title: "Maintenance Director", dept: "Maintenance", phone: "(555) 789-0123", email: "m.davis@oakwood.com", status: "Active", hireDate: "Feb 2019" },
  { name: "Amanda White", title: "Activities Director", dept: "Activities", phone: "(555) 890-1234", email: "a.white@oakwood.com", status: "Active", hireDate: "Apr 2021" },
  { name: "Robert Brown", title: "Head Chef", dept: "Dining", phone: "(555) 901-2345", email: "r.brown@oakwood.com", status: "Active", hireDate: "Sep 2020" },
  { name: "Emily Chen", title: "CNA", dept: "Nursing", phone: "(555) 012-3456", email: "e.chen@oakwood.com", status: "On Leave", hireDate: "Jul 2022" },
  { name: "James Wilson", title: "Maintenance Tech", dept: "Maintenance", phone: "(555) 123-4567", email: "j.wilson@oakwood.com", status: "Active", hireDate: "Jan 2023" },
]

export default function StaffDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDept, setSelectedDept] = useState("All")

  const filtered = staffMembers.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDept = selectedDept === "All" || s.dept === selectedDept
    return matchesSearch && matchesDept
  })

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Staff Directory"
        description="Employee profiles and contact information"
      >
        <Button size="sm" className="gap-1.5">
          <UserPlus className="size-3.5" />
          Add Staff
        </Button>
      </PageHeader>

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search staff..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>
        <div className="flex gap-1 rounded-lg bg-muted/50 p-1">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                selectedDept === dept
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Staff Table */}
      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Name</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Title</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Department</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Contact</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Hire Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filtered.map((staff) => (
                <tr key={staff.email} className="transition-colors hover:bg-muted/30 cursor-pointer">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {staff.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="text-sm font-medium text-foreground">{staff.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-sm text-muted-foreground">{staff.title}</td>
                  <td className="py-3">
                    <Badge variant="secondary" className="text-[0.6rem]">{staff.dept}</Badge>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone className="size-3" />
                        {staff.phone}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Mail className="size-3" />
                        {staff.email}
                      </span>
                    </div>
                  </td>
                  <td className="py-3">
                    <Badge
                      variant="secondary"
                      className={`text-[0.6rem] ${
                        staff.status === "Active"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-amber-500/10 text-amber-600"
                      }`}
                    >
                      {staff.status}
                    </Badge>
                  </td>
                  <td className="py-3 text-xs text-muted-foreground">{staff.hireDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}
