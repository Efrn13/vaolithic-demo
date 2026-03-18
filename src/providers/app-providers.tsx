"use client"

import { type ReactNode } from "react"
import { ThemeProvider } from "./theme-provider"
import { CommunityProvider } from "./community-provider"
import { RoleProvider } from "./role-provider"
import { TooltipProvider } from "@/components/ui/tooltip"

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <CommunityProvider>
        <RoleProvider>
          <TooltipProvider delay={200}>
            {children}
          </TooltipProvider>
        </RoleProvider>
      </CommunityProvider>
    </ThemeProvider>
  )
}
