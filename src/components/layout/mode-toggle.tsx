"use client"

import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface ModeToggleProps {
  collapsed?: boolean
}

export function ModeToggle({ collapsed }: ModeToggleProps) {
  const { theme, setTheme } = useTheme()

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size={collapsed ? "icon" : "default"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={cn(
              "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-white/50 dark:hover:bg-white/8",
              !collapsed && "w-full justify-start gap-2"
            )}
          >
            <Sun className="size-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute size-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
            {!collapsed && (
              <span className="text-sm">Toggle theme</span>
            )}
          </Button>
        }
      />
      {collapsed && (
        <TooltipContent side="right">
          Toggle theme
        </TooltipContent>
      )}
    </Tooltip>
  )
}
