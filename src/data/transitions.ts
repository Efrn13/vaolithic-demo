import { buildOxnardTransitionsData } from "./oxnard-facility"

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

const oxnardVistaTransitionsData = buildOxnardTransitionsData()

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

export function getTransitionsData(communityId: string): TransitionsData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaTransitionsData
  }
  return createFallbackTransitionsData()
}
