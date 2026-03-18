"use client"

import Link from "next/link"
import { Sparkles, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface AIOperatingBriefProps {
  userName: string
  items: {
    id: string
    severity: "critical" | "warning" | "info"
    title: string
    detail: string
    suggestedAction: string
    link?: string
    category:
      | "staffing"
      | "admissions"
      | "clinical"
      | "compliance"
      | "operations"
      | "family"
  }[]
  updatedAgo: string
  onDismiss?: () => void
}

const severityDotClass: Record<AIOperatingBriefProps["items"][number]["severity"], string> = {
  critical: "bg-red-500",
  warning: "bg-amber-400",
  info: "bg-[var(--primary)]",
}

export function AIOperatingBrief({
  userName,
  items,
  updatedAgo,
  onDismiss,
}: AIOperatingBriefProps) {
  const visibleItems = items.slice(0, 5)

  return (
    <div
      className={cn(
        "w-full rounded-xl border border-[var(--primary)]/20 p-5",
        "bg-gradient-to-br from-[var(--sidebar-accent)] via-white via-30% to-white",
        "shadow-sm"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5">
          <Sparkles className="size-4 text-[var(--primary)]" />
          <span className="text-sm font-semibold text-[var(--foreground)]">
            AI Operating Brief
          </span>
        </div>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="inline-flex items-center justify-center size-7 rounded-md text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)] transition-colors"
          >
            <X className="size-4" />
            <span className="sr-only">Dismiss</span>
          </button>
        )}
      </div>

      {/* Greeting */}
      <p className="text-xs text-[var(--muted-foreground)] mb-3">
        Good morning, {userName}
      </p>

      {/* Items List */}
      <div className="flex flex-col">
        {visibleItems.map((item, index) => (
          <div
            key={item.id}
            className={cn(
              "flex items-start gap-2.5 py-2",
              index < visibleItems.length - 1 &&
                "border-b border-[var(--border)]"
            )}
          >
            {/* Severity Dot */}
            <span
              className={cn(
                "mt-[6px] size-2 shrink-0 rounded-full",
                severityDotClass[item.severity]
              )}
            />

            {/* Content */}
            <div className="flex-1 min-w-0 flex flex-wrap items-baseline gap-x-1">
              <span className="text-[13px] font-semibold text-[var(--foreground)]">
                {item.title}
              </span>
              <span className="text-[13px] text-[var(--muted-foreground)]">
                &mdash;
              </span>
              <span className="text-[13px] text-[var(--muted-foreground)] truncate">
                {item.detail}
              </span>
            </div>

            {/* Action */}
            {item.link ? (
              <Link
                href={item.link}
                className="shrink-0 text-xs font-medium text-[var(--primary)] hover:underline whitespace-nowrap"
              >
                {item.suggestedAction}
              </Link>
            ) : (
              <span className="shrink-0 text-xs font-medium text-[var(--primary)] hover:underline cursor-pointer whitespace-nowrap">
                {item.suggestedAction}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <p className="text-[11px] text-[var(--muted-foreground)] text-right mt-3">
        Updated {updatedAgo}
      </p>
    </div>
  )
}
