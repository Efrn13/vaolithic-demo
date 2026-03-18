"use client"

import React from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Bell,
  Sparkles,
  Command,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useRole } from "@/providers/role-provider"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import { allNavItems } from "@/lib/constants"

interface TopbarProps {
  sidebarCollapsed?: boolean
  onToggleSidebar: () => void
  onToggleAI: () => void
}

function generateBreadcrumbs(pathname: string, communityId: string) {
  const segments = pathname.split("/").filter(Boolean)
  if (segments.length === 0) return []

  return segments.map((segment, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/")
    // Try to find a matching nav item for a nicer label
    const navItem = allNavItems.find((item) => item.href === href)

    let label: string
    if (navItem) {
      label = navItem.label
    } else if (segments[index - 1] === "residents" && segment.startsWith("r-")) {
      // Resolve resident ID to name
      const resident = getResident(communityId, segment)
      label = resident ? `${resident.firstName} ${resident.lastName}` : segment
    } else {
      label = segment
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    }

    return {
      label,
      href,
      isLast: index === segments.length - 1,
    }
  })
}

export function Topbar({
  sidebarCollapsed,
  onToggleSidebar,
  onToggleAI,
}: TopbarProps) {
  const pathname = usePathname()
  const { currentUser } = useRole()
  const { currentCommunity } = useCommunity()
  const breadcrumbs = generateBreadcrumbs(pathname, currentCommunity.id)

  return (
    <header
      className={cn(
        "flex h-14 shrink-0 items-center justify-between gap-4 px-4 sm:px-5",
        "bg-[var(--background)]",
        "border-b border-[var(--border)]"
      )}
    >
      {/* Left: sidebar toggle + breadcrumbs */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleSidebar}
                className="shrink-0 size-8 rounded-full text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)]"
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="size-4" />
                ) : (
                  <PanelLeftClose className="size-4" />
                )}
              </Button>
            }
          />
          <TooltipContent side="bottom">
            {sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          </TooltipContent>
        </Tooltip>

        {breadcrumbs.length > 0 && (
          <Breadcrumb>
            <BreadcrumbList className="text-sm">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={crumb.href}>
                  {index > 0 && <BreadcrumbSeparator />}
                  <BreadcrumbItem>
                    {crumb.isLast ? (
                      <BreadcrumbPage className="font-semibold text-[var(--foreground)]">{crumb.label}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink render={<Link href={crumb.href} />} className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
                        {crumb.label}
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
        )}
      </div>

      {/* Center: prominent search */}
      <div className="hidden flex-1 max-w-md mx-4 md:flex">
        <div className="w-full flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--muted-foreground)] focus-within:border-[var(--primary)] focus-within:ring-1 focus-within:ring-[var(--primary)] transition-shadow">
          <Search className="size-4 shrink-0" />
          <input
            type="search"
            placeholder="Search..."
            className="flex-1 min-w-0 bg-transparent border-0 outline-none placeholder:text-[#AAAAAA]"
          />
          <kbd className="pointer-events-none hidden sm:inline-flex h-5 items-center gap-0.5 rounded border border-[var(--border)] bg-[var(--secondary)] px-1.5 font-mono text-[0.65rem] font-medium text-[var(--muted-foreground)]">
            <Command className="size-3" />K
          </kbd>
        </div>
      </div>

      {/* Right: circular icon buttons + profile */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden size-8 rounded-full bg-[var(--accent)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
        >
          <Search className="size-4" />
        </Button>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="relative size-8 rounded-full bg-[var(--accent)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <Bell className="size-4" />
                <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-[var(--destructive)] text-[0.55rem] font-bold text-white">
                  5
                </span>
              </Button>
            }
          />
          <TooltipContent side="bottom">5 notifications</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleAI}
                className="size-8 rounded-full bg-[var(--accent)] text-[var(--muted-foreground)] hover:text-[var(--primary)]"
              >
                <Sparkles className="size-4" />
              </Button>
            }
          />
          <TooltipContent side="bottom">AI Assistant</TooltipContent>
        </Tooltip>
        {/* Profile chip — static identity */}
        <div className="ml-1 flex items-center gap-1.5 rounded-full bg-[var(--accent)] pl-1 pr-2.5 py-1">
          <div className="flex size-7 items-center justify-center rounded-full bg-[var(--primary-dark)] text-[0.65rem] font-semibold text-white">
            {currentUser.initials}
          </div>
          <span className="hidden text-sm font-medium text-[var(--foreground)] sm:inline">
            {currentUser.name.split(" ")[0]}
          </span>
        </div>
      </div>
    </header>
  )
}
