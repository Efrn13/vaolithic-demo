import type { UserRole } from "@/types/role"
import { demoAIScenarios } from "@/data/ai/ai-scenarios"

type Tone = "focus" | "watch" | "good"

export interface DemoAISignal {
  id: string
  title: string
  detail: string
  severityLabel: "Critical" | "Watch" | "Info"
  why?: string
  action?: {
    label: string
    href: string
    draft?: string
  }
}

export interface DemoAIBrief {
  tone: Tone
  toneLabel: string
  contextHeadline: string
  contextDetail: string
  signals: DemoAISignal[]
}

function seededPick<T>(seed: number, arr: T[]): T {
  const idx = Math.abs(seed) % arr.length
  return arr[idx]
}

function hashString(input: string) {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i)
    h |= 0
  }
  return h
}

export function getDemoAIBriefForRoute(args: {
  communityId: string
  userRole: UserRole
  pathname: string
  storylineId?: string
}): DemoAIBrief {
  const seed = hashString(`${args.communityId}|${args.userRole}|${args.pathname}|${args.storylineId ?? ""}`)

  const scenario = (() => {
    const candidates = demoAIScenarios.filter((s) => {
      const routeMatch = s.routes.some((r) => r === "/" || args.pathname.startsWith(r))
      const roleMatch = s.roles.includes(args.userRole)
      return routeMatch && roleMatch
    })
    if (candidates.length === 0) return undefined
    return seededPick(seed, candidates)
  })()

  const roleFocus =
    args.userRole === "executive-director"
      ? "execution risk across staffing, compliance, and revenue"
      : args.userRole === "clinical-director"
        ? "clinical debt and resident safety signals"
        : "today’s highest-impact queue"

  const baseSignals: DemoAISignal[] = [
    {
      id: "sig-1",
      title: "2 items are blocking move-ins",
      detail: "One HVAC ticket and one missing assessment packet are holding admissions throughput.",
      severityLabel: "Watch",
      why: "Move-ins create cascading impacts on staffing and revenue; unblock first.",
      action: {
        label: "Open worklist",
        href: "/worklist",
        draft:
          "Quick unblock plan: (1) confirm vendor ETA for HVAC in 204-B, (2) assign clinical review for the pending packet, (3) set a same-day check-in time.",
      },
    },
    {
      id: "sig-2",
      title: "3 residents trending higher fall risk",
      detail: "Medication changes and nighttime toileting needs are the common driver this week.",
      severityLabel: "Critical",
      why: "Falls are high-cost events and create documentation + family escalation debt.",
      action: {
        label: "Open residents",
        href: "/residents?filter=high-risk",
        draft:
          "Recommended actions: increase overnight rounding for flagged residents, review sedating meds, and align PT consults for gait instability.",
      },
    },
    {
      id: "sig-3",
      title: "Revenue capture gap detected",
      detail: "Care-level changes are not fully reflected in billing for 2 residents.",
      severityLabel: "Watch",
      why: "Small misses compound; fixing now prevents downstream AR aging.",
      action: {
        label: "Open billing",
        href: "/billing",
        draft:
          "Billing follow-up: confirm assessment dates, validate payer coverage, and update service level effective dates; then re-run invoice preview.",
      },
    },
    {
      id: "sig-4",
      title: "Compliance deadline approaching",
      detail: "2 policies need acknowledgement and 1 deficiency has follow-up due.",
      severityLabel: "Info",
      why: "Closing loop early reduces survey-day scramble.",
      action: { label: "Open compliance", href: "/compliance" },
    },
  ]

  const contextHeadlineOptions = [
    `Today’s focus: ${roleFocus}.`,
    `Operating brief: keep the system quiet by clearing blockers.`,
    `Executive pulse: reduce surprises by turning signals into tasks.`,
  ]

  const contextDetailOptions = [
    "This is a demo-only AI layer: consistent, scenario-driven outputs mapped from your current dataset and route.",
    "Use this brief as the top-of-page summary and the drawer as the action + draft surface.",
    "The goal is information → decision → action, with minimal reading.",
  ]

  const tone: Tone = seededPick(seed, ["focus", "watch", "good"])
  const toneLabel =
    tone === "focus" ? "Focus" : tone === "watch" ? "Watchlist" : "In control"

  const signalCount = seededPick(seed + 7, [3, 4])
  const signals = baseSignals
    .slice()
    .sort((a, b) => hashString(a.id + seed) - hashString(b.id + seed))
    .slice(0, signalCount)

  return {
    tone,
    toneLabel: scenario?.toneLabel ?? toneLabel,
    contextHeadline: scenario?.contextHeadline ?? seededPick(seed + 13, contextHeadlineOptions),
    contextDetail: scenario?.contextDetail ?? seededPick(seed + 29, contextDetailOptions),
    signals: scenario
      ? scenario.steps.map((step) => ({
          id: step.id,
          title: step.title,
          detail: step.detail,
          severityLabel: step.severity,
          why:
            step.severity === "Critical"
              ? "This is a safety/financial multiplier; address before it creates downstream work."
              : step.severity === "Watch"
                ? "This is a near-term risk; clearing it keeps the day quiet."
                : "Low risk now, but important to keep tidy.",
          action: step.href && step.actionLabel
            ? { label: step.actionLabel, href: step.href, draft: step.draft }
            : undefined,
        }))
      : signals,
  }
}

