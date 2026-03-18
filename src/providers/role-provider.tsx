"use client"

import { createContext, useContext, type ReactNode } from "react"
import type { UserProfile, UserRole } from "@/types/role"

interface RoleContextType {
  currentUser: UserProfile
  demoUsers: UserProfile[]
  switchRole: (role: UserRole) => void
}

// Single fixed identity for the demo — no role switching
const fixedUser: UserProfile = {
  id: "user-1",
  name: "Sarah Chen",
  initials: "SC",
  role: "executive-director",
  roleLabel: "Building Administrator",
}

const demoUsers: UserProfile[] = [fixedUser]

const RoleContext = createContext<RoleContextType | null>(null)

export function RoleProvider({ children }: { children: ReactNode }) {
  return (
    <RoleContext.Provider
      value={{
        currentUser: fixedUser,
        demoUsers,
        switchRole: () => {},
      }}
    >
      {children}
    </RoleContext.Provider>
  )
}

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error("useRole must be used within RoleProvider")
  return ctx
}
