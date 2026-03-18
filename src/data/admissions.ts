import { buildOxnardAdmissionsData } from "./oxnard-facility"

export type AdmissionStage =
  | "inquiry"
  | "assessment"
  | "approved-pending-docs"
  | "ready-for-move-in"
  | "move-in-scheduled"
  | "moved-in"

export interface ReadinessChecklist {
  roomReady: boolean | null
  maintenanceComplete: boolean | null
  paperworkSigned: boolean | null
  clinicalAssessment: boolean | null
  physicianForms: boolean | null
  familyOrientation: boolean | null
  pharmacySetup: boolean | null
}

export interface AdmissionProspect {
  id: string
  name: string
  careLevel: "IL" | "AL" | "MC"
  stage: AdmissionStage
  unit: string | null
  moveInDate: string | null
  source: "physician" | "family" | "hospital" | "website" | "agency"
  referralDate: string
  owner: string
  nextAction: string
  urgency: "critical" | "high" | "medium" | "low"
  blockers: string[]
  blocked: boolean
  readiness: ReadinessChecklist
  aiAction?: { label: string; description: string }
  revenue?: number
  postAdmission?: {
    carePlanDue: string | null
    cognitiveScreeningDue: string | null
    portalAccessStatus: string | null
    orientationComplete: boolean
  }
}

export interface AdmissionsData {
  summary: {
    activeReferrals: number
    scheduledMoveIns: number
    blockedMoveIns: number
    paperworkPending: number
    clinicalReviewPending: number
    revenueAtRisk: number
  }
  aiSignals: string[]
  prospects: AdmissionProspect[]
  recentAdmissions: AdmissionProspect[]
}

const oxnardVistaAdmissionsData = buildOxnardAdmissionsData()

function createFallbackAdmissionsData(): AdmissionsData {
  return {
    summary: {
      activeReferrals: 2,
      scheduledMoveIns: 0,
      blockedMoveIns: 0,
      paperworkPending: 1,
      clinicalReviewPending: 1,
      revenueAtRisk: 0,
    },
    aiSignals: [],
    prospects: [
      {
        id: "adm-f-001",
        name: "Pending Inquiry",
        careLevel: "AL",
        stage: "assessment",
        unit: null,
        moveInDate: null,
        source: "family",
        referralDate: "Mar 10",
        owner: "Admissions",
        nextAction: "Schedule assessment",
        urgency: "medium",
        blockers: [],
        blocked: false,
        readiness: {
          roomReady: null,
          maintenanceComplete: null,
          paperworkSigned: false,
          clinicalAssessment: false,
          physicianForms: false,
          familyOrientation: false,
          pharmacySetup: null,
        },
      },
    ],
    recentAdmissions: [],
  }
}

export function getAdmissionsData(communityId: string): AdmissionsData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaAdmissionsData
  }
  return createFallbackAdmissionsData()
}
