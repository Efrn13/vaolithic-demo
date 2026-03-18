"use client"

import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: {
    value: number
    label: string
  }
  icon?: React.ReactNode
  className?: string
}

export function StatCard({ title, value, subtitle, trend, icon, className }: StatCardProps) {
  const trendDirection = trend ? (trend.value > 0 ? "up" : trend.value < 0 ? "down" : "neutral") : null

  return (
    <div className={cn("rounded-xl border border-[var(--border)] bg-[var(--secondary)] p-5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]", className)}>
      <div className="flex items-start justify-between gap-3">
        {icon && (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-white">
            {icon}
          </div>
        )}
        <div className="min-w-0 flex-1 text-right">
          <p className="text-[22px] sm:text-[26px] lg:text-[22px] xl:text-[26px] leading-none font-bold tracking-tight text-[var(--foreground)] truncate">
            {value}
          </p>
          <p className="text-xs font-medium text-[var(--muted-foreground)] mt-1">
            {title}
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 flex-wrap">
        {subtitle && (
          <p className="text-[11px] text-[var(--muted-foreground)] font-medium">{subtitle}</p>
        )}
        {trend && (
          <div className="flex items-center gap-1.5 ml-auto">
            <span className={cn(
              "text-[11px] font-semibold",
              trendDirection === "up" && "text-[#2E7D32]",
              trendDirection === "down" && "text-[var(--destructive)]",
              trendDirection === "neutral" && "text-[var(--muted-foreground)]"
            )}>
              {trend.value > 0 ? "+" : ""}{trend.value}%
            </span>
            {trendDirection === "up" && <TrendingUp className="size-3 text-[#2E7D32]" />}
            {trendDirection === "down" && <TrendingDown className="size-3 text-[var(--destructive)]" />}
            {trendDirection === "neutral" && <Minus className="size-3" />}
            <span className="text-[11px] text-[var(--muted-foreground)] font-medium hidden sm:inline">{trend.label}</span>
          </div>
        )}
      </div>
    </div>
  )
}
