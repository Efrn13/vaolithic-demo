"use client"

import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  UserPlus,
} from "lucide-react"

const users = [
  { name: "David Kim", email: "d.kim@oakwood.com", role: "Admin", department: "Administration", lastActive: "Just now", status: "Online" },
  { name: "Jennifer Adams", email: "j.adams@oakwood.com", role: "DON", department: "Nursing", lastActive: "5 min ago", status: "Online" },
  { name: "Michael Torres", email: "m.torres@oakwood.com", role: "Nurse", department: "Nursing", lastActive: "1 hour ago", status: "Online" },
  { name: "Sarah Johnson", email: "s.johnson@oakwood.com", role: "CNA", department: "Nursing", lastActive: "2 hours ago", status: "Offline" },
  { name: "Amanda White", email: "a.white@oakwood.com", role: "Activities", department: "Activities", lastActive: "Today", status: "Offline" },
  { name: "Lisa Rodriguez", email: "l.rodriguez@oakwood.com", role: "Finance", department: "Admin", lastActive: "Today", status: "Offline" },
  { name: "Mark Davis", email: "m.davis@oakwood.com", role: "Maintenance", department: "Maintenance", lastActive: "Yesterday", status: "Offline" },
  { name: "Karen Phillips", email: "k.phillips@oakwood.com", role: "Marketing", department: "Marketing", lastActive: "Mar 11", status: "Offline" },
]

function getRoleStyle(role: string) {
  switch (role) {
    case "Admin": return "bg-red-500/10 text-red-500"
    case "DON": return "bg-purple-500/10 text-purple-600"
    case "Nurse": return "bg-[#76FB91]/10 text-[#76FB91]"
    case "CNA": return "bg-[#76FB91]/10 text-[#76FB91]"
    case "Activities": return "bg-amber-500/10 text-amber-600"
    case "Finance": return "bg-emerald-500/10 text-emerald-600"
    case "Maintenance": return "bg-orange-500/10 text-orange-600"
    case "Marketing": return "bg-pink-500/10 text-pink-600"
    default: return "bg-muted text-muted-foreground"
  }
}

export default function UserManagementPage() {
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="User Management"
        description="Manage users, roles, and permissions"
      >
        <Button size="sm" className="gap-1.5">
          <UserPlus className="size-3.5" />
          Invite User
        </Button>
      </PageHeader>

      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">System Users</h3>
          <Badge variant="secondary" className="text-xs">{users.length} users</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Name</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Email</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Role</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Department</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Last Active</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {users.map((user) => (
                <tr key={user.email} className="transition-colors hover:bg-muted/30 cursor-pointer">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {user.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="text-sm font-medium text-foreground">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-sm text-muted-foreground">{user.email}</td>
                  <td className="py-3">
                    <Badge variant="secondary" className={`text-[0.6rem] ${getRoleStyle(user.role)}`}>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="py-3 text-sm text-muted-foreground">{user.department}</td>
                  <td className="py-3 text-sm text-muted-foreground">{user.lastActive}</td>
                  <td className="py-3">
                    <Badge
                      variant="secondary"
                      className={`text-[0.6rem] ${
                        user.status === "Online"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <div className={`size-1.5 rounded-full ${
                        user.status === "Online" ? "bg-emerald-500" : "bg-muted-foreground"
                      }`} />
                      {user.status}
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
