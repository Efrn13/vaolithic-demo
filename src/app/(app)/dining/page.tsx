"use client"

import {
  UtensilsCrossed, Sparkles, AlertTriangle, Heart,
  ThermometerSun, Star, Calendar,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getDiningData } from "@/data/dining"
import type { KitchenAlertSeverity } from "@/data/dining"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { cn } from "@/lib/utils"

/* --- Stat chip ---------------------------------------------------------- */
function StatChip({
  icon: Icon,
  count,
  label,
  tone,
}: {
  icon: React.ElementType
  count: number | string
  label: string
  tone: "red" | "amber" | "muted"
}) {
  const countColor =
    tone === "red" && count !== 0
      ? "text-red-600 dark:text-red-400"
      : tone === "amber" && count !== 0
        ? "text-amber-600 dark:text-amber-400"
        : "text-[var(--muted-foreground)]"

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-2.5 py-1 text-[0.7rem] leading-none">
      <Icon className="size-3 text-[var(--muted-foreground)]" />
      <span className={cn("font-semibold tabular-nums", countColor)}>{count}</span>
      <span className="text-[var(--muted-foreground)]">{label}</span>
    </span>
  )
}

/* --- Card header -------------------------------------------------------- */
function CardHeader({
  icon: Icon,
  title,
  badgeCount,
  badgeTone,
}: {
  icon: React.ElementType
  title: string
  badgeCount: number | string
  badgeTone?: "red" | "amber" | "neutral"
}) {
  const badgeBg =
    badgeTone === "red" && badgeCount !== 0
      ? "bg-red-500/15 text-red-600 dark:text-red-400"
      : badgeTone === "amber" && badgeCount !== 0
        ? "bg-amber-400/15 text-amber-600 dark:text-amber-400"
        : "bg-[var(--muted)]/60 text-[var(--muted-foreground)]"

  return (
    <div className="flex items-center gap-2">
      <Icon className="size-4 text-[var(--muted-foreground)]" />
      <span className="text-sm font-semibold text-[var(--foreground)]">{title}</span>
      <span className={cn("ml-auto inline-flex h-5 items-center rounded-full px-1.5 text-[0.65rem] font-semibold tabular-nums", badgeBg)}>
        {badgeCount}
      </span>
    </div>
  )
}

/* --- Severity dot ------------------------------------------------------- */
function SeverityDot({ level }: { level: KitchenAlertSeverity }) {
  const bg = level === "high" ? "bg-amber-400" : "bg-blue-400"
  return <span className={cn("mt-[5px] inline-block size-1.5 shrink-0 rounded-full", bg)} />
}

/* --- Restriction pill --------------------------------------------------- */
const textureRestrictions = new Set(["Mechanical Soft", "Minced", "Thickened Liquids", "Pureed"])
const preferenceRestrictions = new Set(["Vegetarian", "Vegan", "Kosher", "Halal"])

function RestrictionPill({ restriction }: { restriction: string }) {
  const bg = textureRestrictions.has(restriction)
    ? "bg-amber-400/15 text-amber-700 dark:text-amber-300"
    : preferenceRestrictions.has(restriction)
      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
      : "bg-blue-500/10 text-blue-700 dark:text-blue-400"
  return (
    <span className={cn("inline-flex items-center rounded-full px-1.5 py-0.5 text-[0.55rem] font-medium", bg)}>
      {restriction}
    </span>
  )
}

/* ======================================================================== */
export default function DiningPage() {
  const { currentCommunity } = useCommunity()
  const data = getDiningData(currentCommunity.id)

  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  const todayName = days[new Date().getDay()]

  return (
    <div className="space-y-6 p-6">
      {/* ── Header + stat chips ────────────────────────────────── */}
      <div>
        <PageHeader
          title="Dining"
          description={`Dining & hospitality operations for ${currentCommunity.name}`}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <StatChip icon={UtensilsCrossed} count={data.summary.mealsToday} label="meals today" tone="muted" />
          <StatChip icon={Heart} count={data.summary.dietaryAccommodations} label="dietary accom." tone="amber" />
          <StatChip icon={ThermometerSun} count={data.summary.textureModified} label="texture mod." tone="amber" />
          <StatChip icon={Star} count={`${data.summary.satisfaction}/5`} label="satisfaction" tone="muted" />
        </div>
      </div>

      {/* ── AI signal strip ────────────────────────────────────── */}
      {data.aiSignals.length > 0 && (
        <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-amber-500" />
          <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
            {data.aiSignals.join(" · ")}
          </p>
        </div>
      )}

      {/* ── Alerts + Today's Menu (2-col) ──────────────────────── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Kitchen alerts */}
        <GlassCard className="!p-4">
          <CardHeader icon={AlertTriangle} title="Kitchen Alerts" badgeCount={data.alerts.length} badgeTone="amber" />
          <div className="mt-3 space-y-3">
            {data.alerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-2">
                <SeverityDot level={alert.severity} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[var(--foreground)] leading-relaxed">{alert.text}</p>
                  <span className="inline-flex items-center rounded-full border border-[var(--border)]/50 px-1.5 py-0.5 text-[0.55rem] text-[var(--muted-foreground)] mt-1">
                    {alert.category}
                  </span>
                </div>
              </div>
            ))}
            {data.alerts.length === 0 && (
              <p className="text-xs text-[var(--muted-foreground)] italic">No active alerts</p>
            )}
          </div>
        </GlassCard>

        {/* Today's menu */}
        <GlassCard className="!p-4">
          <CardHeader icon={UtensilsCrossed} title="Today's Menu" badgeCount="Mon" badgeTone="neutral" />
          <div className="mt-3 space-y-3">
            {[
              { label: "Breakfast", value: data.todayMenu.breakfast },
              { label: "Lunch", value: data.todayMenu.lunch },
              { label: "Dinner", value: data.todayMenu.dinner },
            ].map((meal) => (
              <div key={meal.label}>
                <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">{meal.label}</p>
                <p className="mt-0.5 text-xs text-[var(--foreground)]">{meal.value}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* ── Dietary Accommodations ─────────────────────────────── */}
      <GlassCard className="!p-0 overflow-hidden">
        <div className="px-4 pt-4 pb-2">
          <CardHeader icon={Heart} title="Dietary Accommodations" badgeCount={data.dietaryProfiles.length} badgeTone="amber" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]/50">
                <th className="px-4 py-2 text-left text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Resident</th>
                <th className="px-4 py-2 text-left text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Unit</th>
                <th className="px-4 py-2 text-left text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Care</th>
                <th className="px-4 py-2 text-left text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Restrictions</th>
                <th className="px-4 py-2 text-left text-[0.65rem] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]/30">
              {data.dietaryProfiles.map((dp) => (
                <tr key={dp.unit} className="transition-colors hover:bg-[var(--muted)]/30">
                  <td className="px-4 py-2.5 text-xs font-medium text-[var(--foreground)]">{dp.resident}</td>
                  <td className="px-4 py-2.5 text-xs font-mono text-[var(--muted-foreground)]">{dp.unit}</td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center rounded-full border border-[var(--border)]/50 px-1.5 py-0.5 text-[0.55rem] text-[var(--muted-foreground)]">
                      {dp.careLevel}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex flex-wrap gap-1">
                      {dp.restrictions.map((r) => (
                        <RestrictionPill key={r} restriction={r} />
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    {dp.isLOA ? (
                      <span className="inline-flex items-center rounded-full bg-blue-500/10 px-1.5 py-0.5 text-[0.55rem] font-medium text-blue-600 dark:text-blue-400">
                        LOA
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[0.55rem] font-medium text-emerald-600 dark:text-emerald-400">
                        Active
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-[var(--border)]/50 px-4 py-2.5 flex items-center justify-between text-[0.65rem] text-[var(--muted-foreground)]">
          <span>{data.dietaryProfiles.length} residents with dietary accommodations</span>
          <span>{data.dietaryProfiles.filter((d) => d.isLOA).length} on LOA</span>
        </div>
      </GlassCard>

      {/* ── Weekly Menu ────────────────────────────────────────── */}
      {data.weekMenu.length > 0 && (
        <GlassCard className="!p-4">
          <CardHeader icon={Calendar} title="Weekly Menu" badgeCount={7} badgeTone="neutral" />
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.weekMenu.map((day) => {
              const isToday = day.day === todayName
              return (
                <div
                  key={day.day}
                  className={cn(
                    "rounded-lg border p-3",
                    isToday
                      ? "border-[var(--primary)]/40 bg-[var(--primary)]/5"
                      : "border-[var(--border)]/50",
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    <span className={cn(
                      "text-xs font-semibold",
                      isToday ? "text-[var(--primary)]" : "text-[var(--foreground)]",
                    )}>
                      {day.day}
                    </span>
                    {isToday && (
                      <span className="inline-flex items-center rounded-full bg-[var(--primary)]/10 px-1.5 py-0.5 text-[0.5rem] font-medium text-[var(--primary)]">
                        TODAY
                      </span>
                    )}
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <div>
                      <p className="text-[0.5rem] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">B</p>
                      <p className="text-[0.6rem] text-[var(--foreground)] leading-tight">{day.meals.breakfast}</p>
                    </div>
                    <div>
                      <p className="text-[0.5rem] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">L</p>
                      <p className="text-[0.6rem] text-[var(--foreground)] leading-tight">{day.meals.lunch}</p>
                    </div>
                    <div>
                      <p className="text-[0.5rem] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">D</p>
                      <p className="text-[0.6rem] text-[var(--foreground)] leading-tight">{day.meals.dinner}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </GlassCard>
      )}
    </div>
  )
}
