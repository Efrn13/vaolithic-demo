"use client"

import { Sparkles, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface AIInsightCardProps {
  title: string
  description: string
  type?: "info" | "warning" | "action" | "success"
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function AIInsightCard({ title, description, type = "info", actionLabel, onAction, className }: AIInsightCardProps) {
  const typeStyles = {
    info: {
      border: "border-l-[var(--primary)]",
      bg: "bg-[var(--sidebar-accent)]",
      icon: "text-[var(--primary)]",
    },
    warning: {
      border: "border-l-amber-400",
      bg: "bg-amber-50/80",
      icon: "text-amber-600",
    },
    action: {
      border: "border-l-[var(--primary)]",
      bg: "bg-[var(--sidebar-accent)]",
      icon: "text-[var(--primary)]",
    },
    success: {
      border: "border-l-teal-500",
      bg: "bg-teal-50/80",
      icon: "text-teal-600",
    },
  }

  const style = typeStyles[type]

  return (
    <div className={cn(
      "rounded-2xl border-l-[3px] p-4 transition-colors hover:bg-[var(--secondary)]",
      style.border, style.bg,
      className
    )}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5">
          <Sparkles className={cn("size-4", style.icon)} />
        </div>
        <div className="flex-1 min-w-0 space-y-1">
          <p className="text-sm font-semibold text-[var(--foreground)] leading-snug">{title}</p>
          <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">{description}</p>
          {actionLabel && (
            <Button variant="ghost" size="xs" className="mt-1.5 -ml-2 gap-1 text-[var(--primary)] hover:text-[var(--primary-dark)]" onClick={onAction}>
              {actionLabel}
              <ArrowRight className="size-3" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
