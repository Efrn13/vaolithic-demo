"use client"

import { type ReactNode } from "react"
import { ThemeProvider } from "./theme-provider"
import { CommunityProvider } from "./community-provider"
import { TooltipProvider } from "@/components/ui/tooltip"

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <CommunityProvider>
        <TooltipProvider delay={200}>
          {children}
        </TooltipProvider>
      </CommunityProvider>
    </ThemeProvider>
  )
}
