export type TransitionType = "move-in" | "move-out" | "hospital-return" | "loa" | "internal-transfer"

export type TransitionStatus = "blocked" | "in-progress" | "scheduled" | "completed"

export type CrossFunctionalTag = "maintenance" | "clinical" | "admissions" | "billing" | "pharmacy" | "family"

export interface Transition {
  id: string
  resident: string
  unit: string
  careLevel: "IL" | "AL" | "MC"
  type: TransitionType
  status: TransitionStatus
  date: string
  blockers: string[]
  nextAction: string
  owner: string
  crossFunctional: CrossFunctionalTag[]
  aiAction?: { label: string; description: string }
}

export interface TransitionsData {
  summary: {
    activeTransitions: number
    blocked: number
    completingThisWeek: number
    recentlyCompleted: number
  }
  aiSignals: string[]
  activeTransitions: Transition[]
  recentCompletions: Transition[]
}

// ---------------------------------------------------------------------------
// Oxnard Vista — story-consistent transitions data
// ---------------------------------------------------------------------------
const oxnardVistaTransitionsData: TransitionsData = {
  summary: {
    activeTransitions: 4,
    blocked: 1,
    completingThisWeek: 2,
    recentlyCompleted: 3,
  },

  aiSignals: [
    "Sullivan move-in blocked by HVAC — 2 business days needed, move-in Mar 19",
    "Anderson LOA return Mar 20 — room re-inspection and med reconciliation needed",
    "Garcia 30-day post-hospital follow-up due Mar 31 — INTERACT protocol active",
  ],

  activeTransitions: [
    {
      id: "tr-001",
      resident: "George Sullivan",
      unit: "204-B",
      careLevel: "AL",
      type: "move-in",
      status: "blocked",
      date: "Mar 19",
      blockers: ["HVAC repair pending 3 days"],
      nextAction: "Escalate HVAC — contractor callback overdue",
      owner: "Maria Santos MSW",
      crossFunctional: ["maintenance", "admissions", "pharmacy", "family"],
      aiAction: {
        label: "Escalate to Director",
        description: "HVAC blocking $5,400/mo move-in — escalate to maintenance director",
      },
    },
    {
      id: "tr-002",
      resident: "Catherine Moore",
      unit: "310-A",
      careLevel: "AL",
      type: "move-in",
      status: "scheduled",
      date: "Mar 22",
      blockers: [],
      nextAction: "Schedule family orientation before Mar 20",
      owner: "Maria Santos MSW",
      crossFunctional: ["admissions", "family"],
    },
    {
      id: "tr-003",
      resident: "Betty Anderson",
      unit: "208-A",
      careLevel: "AL",
      type: "loa",
      status: "in-progress",
      date: "Mar 20",
      blockers: [],
      nextAction: "Room re-inspection + medication reconciliation before return",
      owner: "Nursing",
      crossFunctional: ["clinical", "pharmacy"],
    },
    {
      id: "tr-004",
      resident: "Robert Garcia",
      unit: "305-A",
      careLevel: "AL",
      type: "hospital-return",
      status: "in-progress",
      date: "Mar 31",
      blockers: [],
      nextAction: "30-day INTERACT follow-up — 3rd hospitalization, monitor closely",
      owner: "Dr. Sarah Patel",
      crossFunctional: ["clinical", "pharmacy", "billing"],
    },
  ],

  recentCompletions: [
    {
      id: "tr-c01",
      resident: "Eleanor Vance",
      unit: "204-A",
      careLevel: "AL",
      type: "move-in",
      status: "completed",
      date: "Mar 12",
      blockers: [],
      nextAction: "Initial care plan due Mar 26",
      owner: "Maria Santos MSW",
      crossFunctional: ["admissions", "clinical"],
    },
    {
      id: "tr-c02",
      resident: "Harold Mitchell",
      unit: "MC-12",
      careLevel: "MC",
      type: "move-in",
      status: "completed",
      date: "Mar 8",
      blockers: [],
      nextAction: "Behavioral assessment update due Mar 18",
      owner: "Maria Santos MSW",
      crossFunctional: ["admissions", "clinical"],
    },
    {
      id: "tr-c03",
      resident: "Thomas Keller",
      unit: "IL-09",
      careLevel: "IL",
      type: "move-in",
      status: "completed",
      date: "Mar 3",
      blockers: [],
      nextAction: "30-day check-in due Apr 2",
      owner: "Maria Santos MSW",
      crossFunctional: ["admissions"],
    },
  ],
}

// ---------------------------------------------------------------------------
// Fallback transitions data for non-Oxnard communities
// ---------------------------------------------------------------------------
function createFallbackTransitionsData(): TransitionsData {
  return {
    summary: {
      activeTransitions: 0,
      blocked: 0,
      completingThisWeek: 0,
      recentlyCompleted: 1,
    },
    aiSignals: [],
    activeTransitions: [],
    recentCompletions: [
      {
        id: "tr-f1",
        resident: "Recent Resident",
        unit: "101-A",
        careLevel: "AL",
        type: "move-in",
        status: "completed",
        date: "Mar 1",
        blockers: [],
        nextAction: "30-day check-in due Apr 1",
        owner: "Admissions",
        crossFunctional: ["admissions"],
      },
    ],
  }
}

// ---------------------------------------------------------------------------
// Public getter
// ---------------------------------------------------------------------------
export function getTransitionsData(communityId: string): TransitionsData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaTransitionsData
  }
  return createFallbackTransitionsData()
}
