"use client"

import { Suspense, type ReactNode } from "react"
import { useSidebar } from "@/hooks/use-sidebar"
import { useAIPanel } from "@/hooks/use-ai-panel"
import { Sidebar } from "@/components/layout/sidebar"
import { Topbar } from "@/components/layout/topbar"
import { AIDrawer } from "@/components/layout/ai-drawer"
import { CommandPalette } from "@/components/layout/command-palette"

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const sidebar = useSidebar()
  const aiPanel = useAIPanel()

  return (
    <div className="relative h-screen flex overflow-hidden">
      {/* Animated gradient mesh background */}
      <div className="gradient-mesh" aria-hidden="true" />

      {/* Sidebar */}
      <Sidebar collapsed={sidebar.isCollapsed} onToggle={sidebar.toggle} />

      {/* Main content area */}
      <div className="relative z-[1] flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <Topbar
          sidebarCollapsed={sidebar.isCollapsed}
          onToggleSidebar={sidebar.toggle}
          onToggleAI={aiPanel.toggle}
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      <CommandPalette />
      <Suspense fallback={null}>
        <AIDrawer
          open={aiPanel.isOpen}
          onOpenChange={(open) => (open ? aiPanel.open() : aiPanel.close())}
        />
      </Suspense>
    </div>
  )
}
