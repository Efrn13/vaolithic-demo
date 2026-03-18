"use client"

import { useMemo } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { Sparkles, ArrowRight, ClipboardCopy } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCommunity } from "@/providers/community-provider"
import { useRole } from "@/providers/role-provider"
import { getDemoAIBriefForRoute } from "@/data/ai/ai-generators"

interface AIDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AIDrawer({ open, onOpenChange }: AIDrawerProps) {
  const pathname = usePathname()
  const params = useSearchParams()
  const { currentCommunity } = useCommunity()
  const { currentUser } = useRole()

  const storylineId = params.get("storyline") ?? undefined

  const brief = useMemo(() => {
    return getDemoAIBriefForRoute({
      communityId: currentCommunity.id,
      userRole: currentUser.role,
      pathname,
      storylineId,
    })
  }, [currentCommunity.id, currentUser.role, pathname, storylineId])

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[420px] sm:max-w-[420px]">
        <SheetHeader className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex size-9 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                <Sparkles className="size-4" />
              </div>
              <div className="min-w-0">
                <SheetTitle className="truncate">AI Brief</SheetTitle>
                <SheetDescription className="truncate">
                  Demo-only. Personalized for {currentCommunity.shortName}.
                </SheetDescription>
              </div>
            </div>
            <Badge variant="secondary" className="rounded-full">
              {brief.toneLabel}
            </Badge>
          </div>
        </SheetHeader>

        <div className="px-4 pb-4 space-y-4">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--secondary)]/40 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
              Context
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
              {brief.contextHeadline}
            </p>
            <p className="mt-1 text-xs text-[var(--muted-foreground)] leading-relaxed">
              {brief.contextDetail}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
              Top signals
            </p>
            <div className="space-y-2">
              {brief.signals.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--foreground)]">
                        {s.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--muted-foreground)] leading-relaxed">
                        {s.detail}
                      </p>
                    </div>
                    <Badge variant="secondary" className="shrink-0 rounded-full">
                      {s.severityLabel}
                    </Badge>
                  </div>
                  {s.why && (
                    <p className="mt-2 text-[11px] text-[var(--muted-foreground)]">
                      <span className="font-semibold text-[var(--foreground)]">Why:</span>{" "}
                      {s.why}
                    </p>
                  )}
                  {s.action && (
                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        size="sm"
                        className="gap-1.5 rounded-lg"
                        onClick={() => {
                          onOpenChange(false)
                          window.location.assign(s.action!.href)
                        }}
                      >
                        {s.action.label}
                        <ArrowRight className="size-3.5" />
                      </Button>
                      {s.action.draft && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1.5 rounded-lg"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(s.action!.draft!)
                            } catch {}
                          }}
                        >
                          Copy draft
                          <ClipboardCopy className="size-3.5" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

