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

// ---------------------------------------------------------------------------
// Oxnard Vista — story-consistent admissions data
// ---------------------------------------------------------------------------
const oxnardVistaAdmissionsData: AdmissionsData = {
  summary: {
    activeReferrals: 5,
    scheduledMoveIns: 1,
    blockedMoveIns: 1,
    paperworkPending: 2,
    clinicalReviewPending: 2,
    revenueAtRisk: 5400,
  },

  aiSignals: [
    "Sullivan move-in at risk — HVAC repair pending 3 days, move-in Mar 19",
    "Hughes admission packet unsigned >48h — follow up today",
    "Vance initial care plan due Mar 26 — 10 days remaining",
  ],

  prospects: [
    // 1. George Sullivan — BLOCKED, Move-In Scheduled
    {
      id: "adm-001",
      name: "George Sullivan",
      careLevel: "AL",
      stage: "move-in-scheduled",
      unit: "204-B",
      moveInDate: "Mar 19",
      source: "family",
      referralDate: "Feb 28",
      owner: "Maria Santos MSW",
      nextAction: "Escalate HVAC repair — contractor needs 2 business days",
      urgency: "critical",
      blockers: ["HVAC repair pending 3 days"],
      blocked: true,
      readiness: {
        roomReady: false,
        maintenanceComplete: false,
        paperworkSigned: true,
        clinicalAssessment: true,
        physicianForms: true,
        familyOrientation: false,
        pharmacySetup: false,
      },
      aiAction: {
        label: "Escalate Maintenance",
        description: "HVAC repair blocking $5,400/mo move-in — escalate to maintenance director",
      },
      revenue: 5400,
    },
    // 2. Catherine Moore — Ready for Move-In
    {
      id: "adm-002",
      name: "Catherine Moore",
      careLevel: "AL",
      stage: "ready-for-move-in",
      unit: "310-A",
      moveInDate: "Mar 22",
      source: "family",
      referralDate: "Mar 1",
      owner: "Maria Santos MSW",
      nextAction: "Schedule family orientation before Mar 20",
      urgency: "high",
      blockers: [],
      blocked: false,
      readiness: {
        roomReady: true,
        maintenanceComplete: true,
        paperworkSigned: true,
        clinicalAssessment: true,
        physicianForms: true,
        familyOrientation: false,
        pharmacySetup: true,
      },
      revenue: 5100,
    },
    // 3. Patricia Hughes — Approved / Pending Docs
    {
      id: "adm-003",
      name: "Patricia Hughes",
      careLevel: "MC",
      stage: "approved-pending-docs",
      unit: null,
      moveInDate: null,
      source: "physician",
      referralDate: "Mar 6",
      owner: "Maria Santos MSW",
      nextAction: "Follow up on unsigned admission packet — sent 48h ago",
      urgency: "high",
      blockers: ["Admission packet unsigned >48h", "Pharmacy setup pending"],
      blocked: false,
      readiness: {
        roomReady: null,
        maintenanceComplete: null,
        paperworkSigned: false,
        clinicalAssessment: true,
        physicianForms: true,
        familyOrientation: false,
        pharmacySetup: false,
      },
      aiAction: {
        label: "Draft Family Reminder",
        description: "Admission packet unsigned for 48 hours — draft reminder to family",
      },
      revenue: 8200,
    },
    // 4. William Park — Assessment
    {
      id: "adm-004",
      name: "William Park",
      careLevel: "AL",
      stage: "assessment",
      unit: null,
      moveInDate: null,
      source: "family",
      referralDate: "Mar 10",
      owner: "Maria Santos MSW",
      nextAction: "Schedule clinical assessment — family interested, tour completed",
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
    // 5. James Barrett — Inquiry
    {
      id: "adm-005",
      name: "James Barrett",
      careLevel: "MC",
      stage: "inquiry",
      unit: null,
      moveInDate: null,
      source: "hospital",
      referralDate: "Mar 15",
      owner: "Maria Santos MSW",
      nextAction: "Complete initial screening — hospital referral received yesterday",
      urgency: "medium",
      blockers: [],
      blocked: false,
      readiness: {
        roomReady: null,
        maintenanceComplete: null,
        paperworkSigned: null,
        clinicalAssessment: null,
        physicianForms: null,
        familyOrientation: null,
        pharmacySetup: null,
      },
    },
  ],

  recentAdmissions: [
    // Eleanor Vance — Moved In Mar 12
    {
      id: "adm-ra-001",
      name: "Eleanor Vance",
      careLevel: "AL",
      stage: "moved-in",
      unit: "204-A",
      moveInDate: "Mar 12",
      source: "family",
      referralDate: "Feb 15",
      owner: "Maria Santos MSW",
      nextAction: "Finalize initial care plan by Mar 26",
      urgency: "medium",
      blockers: [],
      blocked: false,
      readiness: {
        roomReady: true,
        maintenanceComplete: true,
        paperworkSigned: true,
        clinicalAssessment: true,
        physicianForms: true,
        familyOrientation: true,
        pharmacySetup: true,
      },
      aiAction: {
        label: "Flag Care Plan Deadline",
        description: "Initial care plan due Mar 26 — 10 days remaining",
      },
      revenue: 5200,
      postAdmission: {
        carePlanDue: "Mar 26",
        cognitiveScreeningDue: "Mar 16",
        portalAccessStatus: "Pending IT setup",
        orientationComplete: true,
      },
    },
    // Harold Mitchell — Moved In Mar 8
    {
      id: "adm-ra-002",
      name: "Harold Mitchell",
      careLevel: "MC",
      stage: "moved-in",
      unit: "MC-12",
      moveInDate: "Mar 8",
      source: "family",
      referralDate: "Feb 10",
      owner: "Maria Santos MSW",
      nextAction: "Behavioral assessment update due Mar 18",
      urgency: "low",
      blockers: [],
      blocked: false,
      readiness: {
        roomReady: true,
        maintenanceComplete: true,
        paperworkSigned: true,
        clinicalAssessment: true,
        physicianForms: true,
        familyOrientation: true,
        pharmacySetup: true,
      },
      revenue: 7800,
      postAdmission: {
        carePlanDue: null,
        cognitiveScreeningDue: null,
        portalAccessStatus: "Active",
        orientationComplete: true,
      },
    },
    // Thomas Keller — Moved In Mar 3
    {
      id: "adm-ra-003",
      name: "Thomas Keller",
      careLevel: "IL",
      stage: "moved-in",
      unit: "IL-09",
      moveInDate: "Mar 3",
      source: "website",
      referralDate: "Feb 5",
      owner: "Maria Santos MSW",
      nextAction: "30-day check-in due Apr 2",
      urgency: "low",
      blockers: [],
      blocked: false,
      readiness: {
        roomReady: true,
        maintenanceComplete: true,
        paperworkSigned: true,
        clinicalAssessment: true,
        physicianForms: true,
        familyOrientation: true,
        pharmacySetup: true,
      },
      revenue: 3400,
      postAdmission: {
        carePlanDue: null,
        cognitiveScreeningDue: null,
        portalAccessStatus: "Active",
        orientationComplete: true,
      },
    },
  ],
}

// ---------------------------------------------------------------------------
// Fallback admissions data for non-Oxnard communities
// ---------------------------------------------------------------------------
function createFallbackAdmissionsData(): AdmissionsData {
  return {
    summary: {
      activeReferrals: 2,
      scheduledMoveIns: 1,
      blockedMoveIns: 0,
      paperworkPending: 1,
      clinicalReviewPending: 1,
      revenueAtRisk: 0,
    },
    aiSignals: [],
    prospects: [
      {
        id: "adm-f1",
        name: "Pending Prospect",
        careLevel: "AL",
        stage: "assessment",
        unit: null,
        moveInDate: null,
        source: "family",
        referralDate: "Mar 10",
        owner: "Admissions Coordinator",
        nextAction: "Complete clinical assessment",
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
      {
        id: "adm-f2",
        name: "New Inquiry",
        careLevel: "AL",
        stage: "inquiry",
        unit: null,
        moveInDate: null,
        source: "website",
        referralDate: "Mar 14",
        owner: "Admissions Coordinator",
        nextAction: "Schedule initial tour",
        urgency: "low",
        blockers: [],
        blocked: false,
        readiness: {
          roomReady: null,
          maintenanceComplete: null,
          paperworkSigned: null,
          clinicalAssessment: null,
          physicianForms: null,
          familyOrientation: null,
          pharmacySetup: null,
        },
      },
    ],
    recentAdmissions: [
      {
        id: "adm-fr1",
        name: "Recent Resident",
        careLevel: "AL",
        stage: "moved-in",
        unit: "105-A",
        moveInDate: "Mar 5",
        source: "family",
        referralDate: "Feb 10",
        owner: "Admissions Coordinator",
        nextAction: "30-day check-in",
        urgency: "low",
        blockers: [],
        blocked: false,
        readiness: {
          roomReady: true,
          maintenanceComplete: true,
          paperworkSigned: true,
          clinicalAssessment: true,
          physicianForms: true,
          familyOrientation: true,
          pharmacySetup: true,
        },
        postAdmission: {
          carePlanDue: null,
          cognitiveScreeningDue: null,
          portalAccessStatus: "Active",
          orientationComplete: true,
        },
      },
    ],
  }
}

// ---------------------------------------------------------------------------
// Public getter
// ---------------------------------------------------------------------------
export function getAdmissionsData(communityId: string): AdmissionsData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaAdmissionsData
  }
  return createFallbackAdmissionsData()
}
