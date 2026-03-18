"use client"

import Link from "next/link"
import { Zap, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface AINextActionsProps {
  items: {
    id: string
    action: string
    reason: string
    impact: string
    link?: string
  }[]
}

export function AINextActions({ items }: AINextActionsProps) {
  const visible = items.slice(0, 3)
  if (visible.length === 0) return null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {visible.map((item, index) => (
        <div
          key={item.id}
          className={cn(
            "rounded-xl border border-[var(--border)] bg-[var(--card)] p-3.5 shadow-[var(--shadow-card)]",
            "flex flex-col"
          )}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <Zap className="size-3.5 text-[var(--primary)]" />
            <span className="text-[10px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
              Action {index + 1}
            </span>
          </div>

          <p className="text-[13px] font-semibold text-[var(--foreground)] leading-snug mb-1">
            {item.action}
          </p>

          <p className="text-[11px] text-[var(--muted-foreground)] leading-relaxed mb-1">
            {item.reason}
          </p>

          <p className="text-[11px] text-[var(--primary-dark)] leading-relaxed mb-2">
            {item.impact}
          </p>

          {item.link && (
            <Link
              href={item.link}
              className="mt-auto inline-flex items-center gap-0.5 text-[11px] font-medium text-[var(--primary)] hover:text-[var(--primary-dark)] transition-colors"
            >
              Take action
              <ArrowRight className="size-3" />
            </Link>
          )}
        </div>
      ))}
    </div>
  )
}
