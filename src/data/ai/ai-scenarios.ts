import type { UserRole } from "@/types/role"

export type AIScenarioId =
  | "default"
  | "execDashboard"
  | "clinicalDashboard"
  | "billingRevenue"
  | "worklistFocus"
  | "residentSafety"

export interface AIScenarioStep {
  id: string
  title: string
  detail: string
  severity: "Critical" | "Watch" | "Info"
  href?: string
  actionLabel?: string
  draft?: string
}

export interface AIScenario {
  id: AIScenarioId
  label: string
  routes: string[]
  roles: UserRole[]
  toneLabel: string
  contextHeadline: string
  contextDetail: string
  steps: AIScenarioStep[]
}

export const demoAIScenarios: AIScenario[] = [
  {
    id: "default",
    label: "Default operating brief",
    routes: ["/"],
    roles: ["executive-director", "clinical-director"],
    toneLabel: "Focus",
    contextHeadline: "Turn signals into actions, fast.",
    contextDetail:
      "Demo-only AI: scenario-driven briefs and drafts (no external model calls).",
    steps: [
      {
        id: "default-1",
        title: "Start from the Worklist",
        detail: "Clear blockers first to keep the rest of the day quiet.",
        severity: "Watch",
        href: "/worklist",
        actionLabel: "Open worklist",
      },
      {
        id: "default-2",
        title: "Review high-risk residents",
        detail: "Focus on fall risk, post-incident follow-ups, and med changes.",
        severity: "Critical",
        href: "/residents?filter=high-risk",
        actionLabel: "Open residents",
      },
    ],
  },
  {
    id: "execDashboard",
    label: "Executive control center",
    routes: ["/dashboard"],
    roles: ["executive-director"],
    toneLabel: "Watchlist",
    contextHeadline: "Executive pulse: reduce surprises.",
    contextDetail: "Prioritize move-ins, staffing gaps, and revenue capture before noon.",
    steps: [
      {
        id: "exec-1",
        title: "2 blockers are delaying move-ins",
        detail: "Assign owners and set check-in times for HVAC + missing packet.",
        severity: "Watch",
        href: "/worklist?status=blocked",
        actionLabel: "Open blocked queue",
        draft:
          "Move-in unblock plan: confirm vendor ETA for HVAC in 204-B, assign clinical review for the packet, and set a 2pm check-in.",
      },
      {
        id: "exec-2",
        title: "Revenue capture gap detected",
        detail: "2 residents have care-level changes pending billing posting.",
        severity: "Watch",
        href: "/billing",
        actionLabel: "Open billing",
      },
    ],
  },
  {
    id: "clinicalDashboard",
    label: "Clinical focus",
    routes: ["/clinical", "/dashboard"],
    roles: ["clinical-director"],
    toneLabel: "Focus",
    contextHeadline: "Clinical debt: keep residents stable.",
    contextDetail: "Close loop on assessments, incidents, and med watch — then document.",
    steps: [
      {
        id: "cd-1",
        title: "Assessments are coming due",
        detail: "Prioritize overdue first, then due-today.",
        severity: "Watch",
        href: "/clinical/assessments",
        actionLabel: "Open assessments",
      },
      {
        id: "cd-2",
        title: "3 residents trending higher fall risk",
        detail: "Nighttime toileting + med changes are the driver this week.",
        severity: "Critical",
        href: "/residents?filter=high-risk",
        actionLabel: "Review residents",
        draft:
          "Clinical plan: increase overnight rounding, review sedating meds, place PT consults, and update care plans for flagged residents.",
      },
    ],
  },
  {
    id: "billingRevenue",
    label: "Billing focus",
    routes: ["/billing"],
    roles: ["executive-director", "clinical-director"],
    toneLabel: "Focus",
    contextHeadline: "Revenue protection: prevent AR creep.",
    contextDetail: "Confirm care-level effective dates and re-run invoice previews.",
    steps: [
      {
        id: "bill-1",
        title: "Care-level changes pending posting",
        detail: "Validate assessment dates and payer coverage.",
        severity: "Watch",
        href: "/billing/accounts-receivable",
        actionLabel: "Open AR",
      },
    ],
  },
  {
    id: "worklistFocus",
    label: "Worklist focus",
    routes: ["/worklist"],
    roles: ["executive-director", "clinical-director"],
    toneLabel: "Focus",
    contextHeadline: "Today’s queue: pick the 3 that change the day.",
    contextDetail: "Reduce escalations by removing blockers and closing loops.",
    steps: [
      {
        id: "wl-1",
        title: "Clear blocked items first",
        detail: "Blocked work creates churn and hides true risk.",
        severity: "Watch",
        href: "/worklist?status=blocked",
        actionLabel: "View blocked",
      },
    ],
  },
  {
    id: "residentSafety",
    label: "Resident safety",
    routes: ["/residents"],
    roles: ["executive-director", "clinical-director"],
    toneLabel: "Watchlist",
    contextHeadline: "Resident safety: prevent the next fall.",
    contextDetail: "Target highest-risk residents with simple interventions today.",
    steps: [
      {
        id: "rs-1",
        title: "Review high-risk cohort",
        detail: "Falls and post-incident follow-ups are the main drivers.",
        severity: "Critical",
        href: "/residents?filter=high-risk",
        actionLabel: "Open high risk",
      },
    ],
  },
]

