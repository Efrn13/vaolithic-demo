"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  Building2,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { useRole } from "@/providers/role-provider"
import { navGroups } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

const SIDEBAR_WIDTH = 260
const SIDEBAR_COLLAPSED_WIDTH = 64

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const { currentCommunity, communities, switchCommunity } = useCommunity()
  const { currentUser } = useRole()

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH }}
      transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        "relative z-[1] flex h-full flex-col",
        "bg-[var(--sidebar)]",
        "border-r border-[var(--sidebar-border)]",
        "overflow-hidden"
      )}
    >
      {/* Logo + Collapse toggle */}
      <div className="flex h-14 items-center justify-between px-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 overflow-hidden"
        >
          {/* Logo mark — four rounded squares (2x2) */}
          <div className="grid grid-cols-2 gap-0.5 size-8 shrink-0 p-1 rounded-lg bg-[var(--primary)]">
            <div className="rounded-sm bg-white/90" />
            <div className="rounded-sm bg-white/90" />
            <div className="rounded-sm bg-white/90" />
            <div className="rounded-sm bg-white/90" />
          </div>

          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="text-base font-bold tracking-tight text-[var(--foreground)] whitespace-nowrap"
              >
                Vaolithic
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1 }}
            >
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={onToggle}
                className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--secondary)]"
              >
                <ChevronsLeft className="size-4" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Community Selector */}
      <div className="px-3 pb-2">
        <DropdownMenu>
          <Tooltip>
            <TooltipTrigger
              render={
                <DropdownMenuTrigger
                  render={
                    <button
                      className={cn(
                        "flex w-full items-center gap-2 rounded-xl border border-[var(--sidebar-border)] px-2.5 py-1.5",
                        "text-sm text-[var(--foreground)] transition-colors",
                        "bg-white/60",
                        "hover:bg-white/80",
                        collapsed && "justify-center px-0"
                      )}
                    >
                      <Building2 className="size-4 shrink-0 text-[var(--muted-foreground)]" />
                      {!collapsed && (
                        <>
                          <span className="flex-1 truncate text-left text-xs font-medium">
                            {currentCommunity.shortName}
                          </span>
                          <ChevronDown className="size-3 shrink-0 text-[var(--muted-foreground)]" />
                        </>
                      )}
                    </button>
                  }
                />
              }
            />
            {collapsed && (
              <TooltipContent side="right">
                {currentCommunity.name}
              </TooltipContent>
            )}
          </Tooltip>

          <DropdownMenuContent
            side="bottom"
            align="start"
            sideOffset={4}
            className="w-64"
          >
            <DropdownMenuLabel>Switch Community</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {communities.map((community) => (
              <DropdownMenuItem
                key={community.id}
                onClick={() => switchCommunity(community.id)}
                className={cn(
                  "flex flex-col items-start gap-0.5 py-2",
                  community.id === currentCommunity.id &&
                    "bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)]"
                )}
              >
                <span className="text-sm font-medium">{community.name}</span>
                <span className="text-xs text-[var(--muted-foreground)]">
                  {community.type}
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Separator className="bg-[var(--border)]" />

      {/* Navigation */}
      <ScrollArea className="flex-1 py-2">
        <nav className="space-y-1 px-2">
          {navGroups.map((group) => (
            <div key={group.label} className="py-1">
              {/* Group label */}
              <AnimatePresence mode="wait">
                {!collapsed && group.label && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.15 }}
                    className="overflow-hidden"
                  >
                    <span className="mb-1 block px-2.5 text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                      {group.label}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Nav items */}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(item.href + "/")
                  const Icon = item.icon

                  const navButton = (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "group relative flex items-center gap-2.5 rounded-r-xl px-2.5 py-1.5 text-sm font-medium transition-all duration-150",
                        "text-[var(--foreground)]",
                        !isActive && "hover:bg-white/60",
                        isActive &&
                          "bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)] rounded-r-xl",
                        collapsed && "justify-center px-0 rounded-r-xl"
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-4 shrink-0 transition-colors",
                          isActive
                            ? "text-white"
                            : "text-[var(--muted-foreground)] group-hover:text-[var(--foreground)]"
                        )}
                      />
                      <AnimatePresence mode="wait">
                        {!collapsed && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.15 }}
                            className="truncate whitespace-nowrap"
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {!collapsed && item.badge !== undefined && (
                        <Badge
                          variant="secondary"
                          className="ml-auto h-4 min-w-4 px-1 text-[0.6rem] bg-white/80"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  )

                  if (collapsed) {
                    return (
                      <Tooltip key={item.href}>
                        <TooltipTrigger render={navButton} />
                        <TooltipContent side="right">
                          {item.label}
                        </TooltipContent>
                      </Tooltip>
                    )
                  }

                  return navButton
                })}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      <Separator className="bg-[var(--border)]" />

      {/* Bottom section: theme toggle + user */}
      <div className="space-y-1 p-2">
        {/* Collapsed expand button */}
        {collapsed && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onToggle}
                  className="w-full text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-white/60"
                >
                  <ChevronsRight className="size-4" />
                </Button>
              }
            />
            <TooltipContent side="right">
              Expand sidebar
            </TooltipContent>
          </Tooltip>
        )}

        {/* Building status card */}
        {!collapsed && (
          <div className="rounded-xl bg-[var(--primary-dark)] p-3 text-white">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="size-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[11px] font-medium opacity-90">
                Priority issues active today
              </span>
            </div>
            <p className="text-[10px] leading-snug opacity-70">
              AI monitoring active &middot; building watchlist on
            </p>
          </div>
        )}

        <Separator className="bg-[var(--sidebar-border)]" />

        {/* User info */}
        <Tooltip>
          <TooltipTrigger
            render={
              <div
                className={cn(
                  "flex items-center gap-2.5 rounded-2xl px-2 py-1.5 transition-colors",
                  "hover:bg-white/60 cursor-pointer",
                  collapsed && "justify-center px-0"
                )}
              >
                <Avatar size="sm">
                  <AvatarFallback className="bg-[var(--primary-dark)] text-white text-[0.6rem] font-semibold">
                    {currentUser.initials}
                  </AvatarFallback>
                </Avatar>
                <AnimatePresence mode="wait">
                  {!collapsed && (
                    <motion.div
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.15 }}
                      className="flex min-w-0 flex-col overflow-hidden"
                    >
                      <span className="truncate text-xs font-medium text-[var(--foreground)]">
                        {currentUser.name}
                      </span>
                      <span className="truncate text-[0.65rem] text-[var(--muted-foreground)]">
                        {currentUser.roleLabel}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            }
          />
          {collapsed && (
            <TooltipContent side="right">
              {currentUser.name} &middot; {currentUser.roleLabel}
            </TooltipContent>
          )}
        </Tooltip>
      </div>
    </motion.aside>
  )
}
