import Link from "next/link"
import { ArrowRight, Building2, DollarSign, ShieldAlert, Sparkles } from "lucide-react"
import type { DemoStoryline, DemoStorylineTone } from "@/data/demo-storylines"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function toneMeta(tone: DemoStorylineTone) {
  switch (tone) {
    case "red":
      return {
        icon: ShieldAlert,
        border: "border-red-500/20",
        iconWrap: "bg-red-500/10 text-red-600 dark:text-red-400",
        step: "bg-red-500/10 text-red-600 dark:text-red-400",
        impact: "bg-red-500/10 text-red-600 dark:text-red-400",
      }
    case "amber":
      return {
        icon: Building2,
        border: "border-amber-500/20",
        iconWrap: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
        step: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
        impact: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      }
    default:
      return {
        icon: DollarSign,
        border: "border-blue-500/20",
        iconWrap: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
        step: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
        impact: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      }
  }
}

interface DemoStorylinesSectionProps {
  title: string
  description: string
  storylines: DemoStoryline[]
  stepLimit?: number
}

export function DemoStorylinesSection({
  title,
  description,
  storylines,
  stepLimit,
}: DemoStorylinesSectionProps) {
  return (
    <GlassCard className="!p-4 space-y-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
              <Sparkles className="size-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">{title}</h2>
              <p className="text-xs text-[var(--muted-foreground)]">{description}</p>
            </div>
          </div>
        </div>
        <Badge variant="secondary" className="h-6 w-fit rounded-full px-2.5 text-[0.65rem]">
          {storylines.length} guided paths
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 2xl:grid-cols-3">
        {storylines.map((storyline) => {
          const tone = toneMeta(storyline.tone)
          const Icon = tone.icon
          const visibleSteps =
            typeof stepLimit === "number" ? storyline.steps.slice(0, stepLimit) : storyline.steps

          return (
            <div
              key={storyline.id}
              className={cn(
                "rounded-2xl border bg-[var(--card)]/70 p-4 shadow-sm",
                "space-y-4",
                tone.border,
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className={cn("flex size-8 items-center justify-center rounded-xl", tone.iconWrap)}>
                      <Icon className="size-4" />
                    </div>
                    <Badge variant="secondary" className="h-5 rounded-full px-2 text-[0.65rem]">
                      {storyline.category}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-[var(--foreground)]">
                      {storyline.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">
                      {storyline.summary}
                    </p>
                  </div>
                </div>
                <Badge className={cn("border-0 rounded-full px-2.5 text-[0.65rem]", tone.impact)}>
                  {storyline.impactLabel}
                </Badge>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)]/60 bg-[var(--background)]/45 px-3 py-2.5">
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                    Focus
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
                    {storyline.focusLabel}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)]/60 bg-[var(--background)]/45 px-3 py-2.5">
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                    Outcome
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
                    {storyline.outcomeLabel}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {visibleSteps.map((step, index) => (
                  <Link
                    key={step.id}
                    href={`${step.href}?storyline=${encodeURIComponent(storyline.id)}&step=${encodeURIComponent(step.id)}`}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-[var(--border)]/60 bg-[var(--background)]/45 px-3 py-2.5 transition-colors hover:border-[var(--primary)]/30 hover:bg-[var(--card)]"
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-semibold", tone.step)}>
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[var(--foreground)]">{step.title}</p>
                        <p className="mt-0.5 text-xs leading-5 text-[var(--muted-foreground)]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="mt-1 size-4 shrink-0 text-[var(--muted-foreground)] transition-colors group-hover:text-[var(--primary)]" />
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {storyline.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="h-5 rounded-full px-2 text-[0.65rem]">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Link
                  href={`${storyline.href}?storyline=${encodeURIComponent(storyline.id)}`}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "gap-1 rounded-xl text-[var(--primary)]",
                  )}
                >
                  {storyline.actionLabel}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </GlassCard>
  )
}
