export interface ClinicalDashboardData {
  // Section 1: Clinical AI Brief
  clinicalBrief: {
    items: {
      id: string
      severity: "critical" | "warning" | "info"
      title: string
      detail: string
      suggestedAction: string
      link?: string
    }[]
    updatedAgo: string
  }

  // Section 2a: High-Risk Residents
  highRiskResidents: {
    items: {
      id: string
      residentId: string // for linking to /residents/[id]
      name: string
      room: string
      riskReason: string
      tags: string[] // e.g. "Fall Risk", "Post-Hospital", "Med Change"
      severity: "critical" | "elevated"
    }[]
  }

  // Section 2b: Med Watch
  medWatch: {
    expiringMeds: number
    missedPasses: number
    pendingPharmacy: number
    residentsAffected: number
    items: {
      id: string
      residentId?: string
      description: string
      urgency: "high" | "medium"
    }[]
  }

  // Section 2c: Assessments Due
  assessmentsDue: {
    totalOverdue: number
    dueToday: number
    dueSoon: number // within 7 days
    items: {
      id: string
      residentId?: string
      residentName: string
      room: string
      assessmentType: string
      dueDate: string
      status: "overdue" | "due-today" | "due-soon"
      assignedTo?: string
      careLevel?: string
    }[]
  }

  // Section 2d: Compliance / Documentation Risk
  documentationRisk: {
    unsignedOrders: number
    overdueCarePlans: number
    missingDocumentation: number
    items: {
      id: string
      residentId?: string
      description: string
      severity: "high" | "medium"
      dueDate: string
    }[]
  }

  // Section 3a: Incident Follow-Up
  incidentFollowUp: {
    openIncidents: number
    pendingFollowUp: number
    items: {
      id: string
      residentId?: string
      residentName: string
      room: string
      incidentType: string
      status: string
      daysOpen: number
    }[]
  }

  // Section 3b: Physician Orders
  physicianOrders: {
    pendingSignatures: number
    expiringOrders: number
    newRecommendations: number
    items: {
      id: string
      residentId?: string
      description: string
      residentName: string
      urgency: "high" | "medium" | "routine"
      orderType?: string
      physician?: string
      orderDate?: string
      status?: string
      room?: string
      careLevel?: string
    }[]
  }

  // Section 3c: Staffing by Acuity
  staffingByAcuity: {
    summary: string
    concernAreas: {
      id: string
      area: string
      issue: string
      severity: "high" | "medium"
    }[]
    nurseToResidentRatio: string
  }

  // Section 3d: Family / Clinical Follow-Up
  familyClinicalFollowUp: {
    pendingFollowUps: number
    items: {
      id: string
      residentId?: string
      familyMember: string
      residentName: string
      room: string
      reason: string
      timeAgo: string
    }[]
  }

  // Section 4a: Care Plans
  carePlans: {
    overdueReviews: number
    pendingUpdates: number
    items: {
      id: string
      residentId?: string
      residentName: string
      room: string
      reason: string
      dueDate: string
      carePlanType?: string
      status?: string
      startDate?: string
      careLevel?: string
      aiSuggestions?: number
    }[]
  }

  // Section 4b: Hospital Return / Decline Watch
  declineWatch: {
    items: {
      id: string
      residentId?: string
      residentName: string
      room: string
      reason: string
      status: "returned" | "declining" | "monitoring"
      daysSince: number
    }[]
  }

  // Section 4c: Clinical Shift Handoff
  clinicalHandoff: {
    shiftName: string
    preparedBy: string
    items: { id: string; color: string; text: string }[]
  }

  // Section 5a: Progress Notes / Clinical Notes
  progressNotes?: {
    items: {
      id: string
      residentId: string
      residentName: string
      room: string
      noteType: string
      author: string
      timestamp: string
      snippet: string
      flagged?: boolean
    }[]
  }

  // Section 5b: Condition Watch
  conditionWatch?: {
    items: {
      id: string
      residentId: string
      residentName: string
      room: string
      indicator: string
      trend: "worsening" | "stable" | "improving"
      lastChecked: string
      aiAlert?: string
    }[]
  }

  // Section 5c: Hospital Returns
  hospitalReturns?: {
    items: {
      id: string
      residentId: string
      residentName: string
      room: string
      returnDate: string
      diagnosis: string
      daysSinceReturn: number
      followUpStatus: string
      nextAction: string
    }[]
  }

  // Section 5d: Labs Watch
  labsWatch?: {
    items: {
      id: string
      residentId: string
      residentName: string
      room: string
      testName: string
      status: "pending" | "abnormal" | "critical" | "normal"
      orderedDate: string
      resultDate?: string
      flagNote?: string
    }[]
  }

  // Section 4d: Census / Care Mix
  censusMix: {
    total: number
    byLevel: { level: string; count: number; pct: number }[]
    highAcuity: number
    avgAcuityScore: number
  }
}

// ---------------------------------------------------------------------------
// Oxnard Vista -- rich, story-consistent clinical data
// ---------------------------------------------------------------------------
const oxnardVistaClinicalData: ClinicalDashboardData = {
  // ── Section 1: Clinical AI Brief ──────────────────────────────────────────
  clinicalBrief: {
    items: [
      {
        id: "cb-1",
        severity: "critical",
        title: "Margaret Thompson fall — PT reassessment not scheduled",
        detail:
          "Room 214-B resident fell at 2:30 AM. Vitals stable, no visible injury. Physical therapy reassessment has not been scheduled. Fall prevention plan needs immediate update.",
        suggestedAction: "View Resident",
        link: "/residents/r-005",
      },
      {
        id: "cb-2",
        severity: "critical",
        title: "MC evening shift 2 CNAs short — high-acuity residents at risk",
        detail:
          "Memory Care evening shift (2 PM–10 PM) has only 6 of 8 required CNAs. 12 MC residents include 4 high-acuity individuals requiring 1:3 staffing ratio. Two call-outs received at 11 AM.",
        suggestedAction: "Escalate Coverage Risk",
        link: "/staff/scheduling",
      },
      {
        id: "cb-3",
        severity: "warning",
        title: "3 medications expiring within 7 days affecting 5 residents",
        detail:
          "Metformin 500mg (exp Mar 20), Omeprazole 20mg (exp Mar 21), Lisinopril 10mg (exp Mar 22) in MC wing pharmacy. Pharmacy reorder has not been confirmed. 5 residents depend on these medications for daily administration.",
        suggestedAction: "View Med Watch",
        link: "/clinical/emar",
      },
      {
        id: "cb-4",
        severity: "warning",
        title: "4 quarterly assessments overdue in AL wing",
        detail:
          "Quarterly nursing assessments overdue for Margaret Thompson (214-B), Robert Garcia (305-A), Virginia Delgado (210-A), and George Yamamoto (302-B). State survey anticipated within 30 days — overdue assessments pose compliance risk.",
        suggestedAction: "View Assessments",
        link: "/clinical/assessments",
      },
      {
        id: "cb-5",
        severity: "info",
        title: "Harold Mitchell — increased agitation, may need care level reassessment",
        detail:
          "MC-12 resident showing 40% increase in agitation episodes over the past 7 days. Current Trazodone 50mg at bedtime may need dosage review. Behavioral log indicates episodes cluster between 3–6 PM (sundowning pattern).",
        suggestedAction: "Review Care Plan",
        link: "/residents/r-002",
      },
    ],
    updatedAgo: "2 minutes ago",
  },

  // ── Section 2a: High-Risk Residents ───────────────────────────────────────
  highRiskResidents: {
    items: [
      {
        id: "hr-1",
        residentId: "r-005",
        name: "Margaret Thompson",
        room: "214-B",
        riskReason: "Fall incident at 2:30 AM — PT reassessment not yet scheduled, updated fall prevention plan required",
        tags: ["Fall Risk", "Post-Incident"],
        severity: "critical",
      },
      {
        id: "hr-2",
        residentId: "r-002",
        name: "Harold Mitchell",
        room: "MC-12",
        riskReason: "40% increase in agitation episodes over 7 days — sundowning pattern, may need care level adjustment",
        tags: ["Decline Watch", "High Acuity"],
        severity: "critical",
      },
      {
        id: "hr-3",
        residentId: "r-004",
        name: "Robert Garcia",
        room: "305-A",
        riskReason: "Family raised medication concern — daughter Linda Garcia contacted about recent Furosemide dosage change, awaiting clinical review",
        tags: ["Med Change"],
        severity: "elevated",
      },
      {
        id: "hr-4",
        residentId: "r-001",
        name: "Eleanor Vance",
        room: "204-A",
        riskReason: "New admission Mar 12 — BP trending elevated at 138/82, mild cognitive impairment baseline assessment due within 30 days",
        tags: ["New Admission", "BP Watch"],
        severity: "elevated",
      },
    ],
  },

  // ── Section 2b: Med Watch ─────────────────────────────────────────────────
  medWatch: {
    expiringMeds: 3,
    missedPasses: 1,
    pendingPharmacy: 2,
    residentsAffected: 5,
    items: [
      {
        id: "mw-1",
        description: "Metformin 500mg — MC pharmacy stock expires Mar 20 (affects 2 residents)",
        urgency: "high",
      },
      {
        id: "mw-2",
        description: "Omeprazole 20mg — MC pharmacy stock expires Mar 21 (affects 1 resident)",
        urgency: "high",
      },
      {
        id: "mw-3",
        description: "Lisinopril 10mg — MC pharmacy stock expires Mar 22 (affects 2 residents)",
        urgency: "high",
      },
      {
        id: "mw-4",
        description: "Evening med pass delayed 25 min on Mar 15 — MC wing short-staffed",
        urgency: "medium",
      },
      {
        id: "mw-5",
        residentId: "r-004",
        description: "Robert Garcia — Furosemide dosage change pending pharmacy confirmation",
        urgency: "medium",
      },
    ],
  },

  // ── Section 2c: Assessments Due ───────────────────────────────────────────
  assessmentsDue: {
    totalOverdue: 4,
    dueToday: 1,
    dueSoon: 3,
    items: [
      {
        id: "ad-1",
        residentId: "r-005",
        residentName: "Margaret Thompson",
        room: "214-B",
        assessmentType: "Quarterly Nursing Assessment",
        dueDate: "Mar 10",
        status: "overdue",
        assignedTo: "Jennifer Adams RN",
        careLevel: "AL",
      },
      {
        id: "ad-2",
        residentId: "r-004",
        residentName: "Robert Garcia",
        room: "305-A",
        assessmentType: "Quarterly Nursing Assessment",
        dueDate: "Mar 12",
        status: "overdue",
        assignedTo: "Lisa Park RN",
        careLevel: "AL",
      },
      {
        id: "ad-3",
        residentId: "r-015",
        residentName: "Virginia Delgado",
        room: "210-A",
        assessmentType: "Quarterly Nursing Assessment",
        dueDate: "Mar 8",
        status: "overdue",
        assignedTo: "Jennifer Adams RN",
        careLevel: "AL",
      },
      {
        id: "ad-4",
        residentId: "r-012",
        residentName: "George Yamamoto",
        room: "302-B",
        assessmentType: "Quarterly Nursing Assessment",
        dueDate: "Mar 14",
        status: "overdue",
        assignedTo: "Lisa Park RN",
        careLevel: "AL",
      },
      {
        id: "ad-5",
        residentId: "r-001",
        residentName: "Eleanor Vance",
        room: "204-A",
        assessmentType: "Initial Cognitive Screening (MoCA)",
        dueDate: "Mar 16",
        status: "due-today",
        assignedTo: "Dr. James Nguyen",
        careLevel: "AL",
      },
      {
        id: "ad-6",
        residentId: "r-002",
        residentName: "Harold Mitchell",
        room: "MC-12",
        assessmentType: "Behavioral Assessment Update",
        dueDate: "Mar 18",
        status: "due-soon",
        assignedTo: "Dr. James Nguyen",
        careLevel: "MC",
      },
      {
        id: "ad-7",
        residentId: "r-007",
        residentName: "Dorothy Campbell",
        room: "MC-08",
        assessmentType: "Fall Risk Reassessment",
        dueDate: "Mar 20",
        status: "due-soon",
        assignedTo: "Dr. Sarah Patel",
        careLevel: "MC",
      },
      {
        id: "ad-8",
        residentId: "r-005",
        residentName: "Margaret Thompson",
        room: "214-B",
        assessmentType: "Post-Fall PT Reassessment",
        dueDate: "Mar 19",
        status: "due-soon",
        assignedTo: "Dr. Sarah Patel",
        careLevel: "AL",
      },
    ],
  },

  // ── Section 2d: Compliance / Documentation Risk ───────────────────────────
  documentationRisk: {
    unsignedOrders: 3,
    overdueCarePlans: 4,
    missingDocumentation: 2,
    items: [
      {
        id: "dr-1",
        residentId: "r-005",
        description: "Margaret Thompson — fall incident report requires physician co-signature",
        severity: "high",
        dueDate: "Mar 17",
      },
      {
        id: "dr-2",
        residentId: "r-002",
        description: "Harold Mitchell — care transition documentation incomplete (agitation log gap)",
        severity: "high",
        dueDate: "Mar 18",
      },
      {
        id: "dr-3",
        residentId: "r-004",
        description: "Robert Garcia — Furosemide dosage change order unsigned by Dr. Patel",
        severity: "high",
        dueDate: "Mar 17",
      },
      {
        id: "dr-4",
        residentId: "r-001",
        description: "Eleanor Vance — initial care plan not finalized within 14-day window",
        severity: "medium",
        dueDate: "Mar 26",
      },
      {
        id: "dr-5",
        description: "4 quarterly care plan reviews overdue — state survey window open",
        severity: "high",
        dueDate: "Mar 16",
      },
    ],
  },

  // ── Section 3a: Incident Follow-Up ────────────────────────────────────────
  incidentFollowUp: {
    openIncidents: 3,
    pendingFollowUp: 2,
    items: [
      {
        id: "if-1",
        residentId: "r-005",
        residentName: "Margaret Thompson",
        room: "214-B",
        incidentType: "Fall",
        status: "Open — awaiting PT reassessment",
        daysOpen: 0,
      },
      {
        id: "if-2",
        residentId: "r-002",
        residentName: "Harold Mitchell",
        room: "MC-12",
        incidentType: "Behavioral — agitation",
        status: "Under review — care level reassessment pending",
        daysOpen: 3,
      },
      {
        id: "if-3",
        residentId: "r-011",
        residentName: "Frances Kowalski",
        room: "MC-15",
        incidentType: "Wandering — exit alarm triggered",
        status: "Resolved — GPS tracker verified active",
        daysOpen: 5,
      },
    ],
  },

  // ── Section 3b: Physician Orders ──────────────────────────────────────────
  physicianOrders: {
    pendingSignatures: 3,
    expiringOrders: 2,
    newRecommendations: 2,
    items: [
      {
        id: "po-1",
        residentId: "r-005",
        description: "Fall prevention protocol update — bed alarm + non-slip footwear order",
        residentName: "Margaret Thompson",
        urgency: "high",
        orderType: "Protocol",
        physician: "Dr. James Nguyen",
        orderDate: "Mar 16, 2026",
        status: "Active",
        room: "214-B",
        careLevel: "AL",
      },
      {
        id: "po-2",
        residentId: "r-002",
        description: "Trazodone dosage review — consider increase from 50mg to 75mg for sundowning",
        residentName: "Harold Mitchell",
        urgency: "high",
        orderType: "Medication",
        physician: "Dr. Sarah Patel",
        orderDate: "Mar 15, 2026",
        status: "Pending Review",
        room: "MC-12",
        careLevel: "MC",
      },
      {
        id: "po-3",
        residentId: "r-004",
        description: "Furosemide 40mg → 60mg dosage adjustment pending physician signature",
        residentName: "Robert Garcia",
        urgency: "high",
        orderType: "Medication",
        physician: "Dr. Sarah Patel",
        orderDate: "Mar 14, 2026",
        status: "Pending Review",
        room: "305-A",
        careLevel: "AL",
      },
      {
        id: "po-4",
        residentId: "r-001",
        description: "Amlodipine 5mg → 10mg — BP consistently above 135/80",
        residentName: "Eleanor Vance",
        urgency: "medium",
        orderType: "Medication",
        physician: "Dr. James Nguyen",
        orderDate: "Mar 16, 2026",
        status: "Active",
        room: "204-A",
        careLevel: "AL",
      },
      {
        id: "po-5",
        residentId: "r-002",
        description: "Warfarin INR recheck order expiring Mar 20",
        residentName: "Harold Mitchell",
        urgency: "medium",
        orderType: "Lab",
        physician: "Dr. Sarah Patel",
        orderDate: "Mar 10, 2026",
        status: "Active",
        room: "MC-12",
        careLevel: "MC",
      },
      {
        id: "po-6",
        residentId: "r-018",
        description: "Quarterly lab panel — renal function monitoring",
        residentName: "Donald Washington",
        urgency: "routine",
        orderType: "Lab",
        physician: "Dr. Sarah Patel",
        orderDate: "Mar 14, 2026",
        status: "Active",
        room: "306-A",
        careLevel: "AL",
      },
      {
        id: "po-7",
        residentId: "r-012",
        description: "A1C recheck — trending upward (7.2 → 7.8)",
        residentName: "George Yamamoto",
        urgency: "routine",
        orderType: "Lab",
        physician: "Dr. Sarah Patel",
        orderDate: "Mar 15, 2026",
        status: "Active",
        room: "302-B",
        careLevel: "AL",
      },
      {
        id: "po-8",
        residentId: "r-007",
        description: "Carbidopa-Levodopa timing adjustment — shift to 8am/1pm/6pm dosing schedule",
        residentName: "Dorothy Campbell",
        urgency: "medium",
        orderType: "Medication",
        physician: "Dr. James Nguyen",
        orderDate: "Mar 13, 2026",
        status: "Active",
        room: "MC-08",
        careLevel: "MC",
      },
    ],
  },

  // ── Section 3c: Staffing by Acuity ────────────────────────────────────────
  staffingByAcuity: {
    summary:
      "MC wing has 12 residents (4 high-acuity) with only 6 of 8 required CNAs for evening shift. AL wing adequately staffed. IL wing nominal.",
    concernAreas: [
      {
        id: "sa-1",
        area: "Memory Care — Evening Shift",
        issue: "2 CNAs short; 4 high-acuity residents require 1:3 ratio, currently at 1:4.5",
        severity: "high",
      },
      {
        id: "sa-2",
        area: "AL Wing — Night Shift",
        issue: "1 RN covering 24 AL residents alone; recommend 2 RN minimum for acuity mix",
        severity: "medium",
      },
    ],
    nurseToResidentRatio: "1:7.7",
  },

  // ── Section 3d: Family / Clinical Follow-Up ───────────────────────────────
  familyClinicalFollowUp: {
    pendingFollowUps: 3,
    items: [
      {
        id: "fc-1",
        residentId: "r-004",
        familyMember: "Linda Garcia",
        residentName: "Robert Garcia",
        room: "305-A",
        reason: "Medication concern — daughter asking about Furosemide dosage change and side effects",
        timeAgo: "3 hours ago",
      },
      {
        id: "fc-2",
        residentId: "r-005",
        familyMember: "James Thompson",
        residentName: "Margaret Thompson",
        room: "214-B",
        reason: "Fall incident follow-up — son requesting update on PT reassessment plan",
        timeAgo: "1 hour ago",
      },
      {
        id: "fc-3",
        residentId: "r-002",
        familyMember: "Susan Mitchell",
        residentName: "Harold Mitchell",
        room: "MC-12",
        reason: "Wife concerned about increased agitation — requesting care conference",
        timeAgo: "1 day ago",
      },
    ],
  },

  // ── Section 4a: Care Plans ────────────────────────────────────────────────
  carePlans: {
    overdueReviews: 4,
    pendingUpdates: 3,
    items: [
      {
        id: "cp-1",
        residentId: "r-005",
        residentName: "Margaret Thompson",
        room: "214-B",
        reason: "Quarterly review overdue + post-fall care plan update required",
        dueDate: "Mar 10",
        carePlanType: "Fall Prevention",
        status: "Review Due",
        startDate: "Sep 8, 2025",
        careLevel: "AL",
        aiSuggestions: 3,
      },
      {
        id: "cp-2",
        residentId: "r-004",
        residentName: "Robert Garcia",
        room: "305-A",
        reason: "Quarterly review overdue — medication change not reflected in care plan",
        dueDate: "Mar 12",
        carePlanType: "COPD/CHF Management",
        status: "Review Due",
        startDate: "Jun 3, 2024",
        careLevel: "AL",
        aiSuggestions: 2,
      },
      {
        id: "cp-3",
        residentId: "r-015",
        residentName: "Virginia Delgado",
        room: "210-A",
        reason: "Quarterly review overdue — pain management protocol update needed",
        dueDate: "Mar 8",
        carePlanType: "Pain Management",
        status: "Review Due",
        startDate: "Oct 14, 2025",
        careLevel: "AL",
        aiSuggestions: 2,
      },
      {
        id: "cp-4",
        residentId: "r-012",
        residentName: "George Yamamoto",
        room: "302-B",
        reason: "Quarterly review overdue — A1C trending upward, diabetes management update",
        dueDate: "Mar 14",
        carePlanType: "Diabetes Management",
        status: "Review Due",
        startDate: "Aug 18, 2025",
        careLevel: "AL",
        aiSuggestions: 4,
      },
      {
        id: "cp-5",
        residentId: "r-002",
        residentName: "Harold Mitchell",
        room: "MC-12",
        reason: "Agitation management plan needs revision — sundowning protocol addition",
        dueDate: "Mar 18",
        carePlanType: "Cognitive/Behavioral Care",
        status: "Active",
        startDate: "Nov 4, 2025",
        careLevel: "MC",
        aiSuggestions: 5,
      },
      {
        id: "cp-6",
        residentId: "r-001",
        residentName: "Eleanor Vance",
        room: "204-A",
        reason: "Initial care plan finalization — 14-day admission window closing",
        dueDate: "Mar 26",
        carePlanType: "Initial Care Plan",
        status: "Active",
        startDate: "Mar 12, 2026",
        careLevel: "AL",
        aiSuggestions: 3,
      },
      {
        id: "cp-7",
        residentId: "r-018",
        residentName: "Donald Washington",
        room: "306-A",
        reason: "Fluid retention concern — renal diet compliance review needed",
        dueDate: "Mar 20",
        carePlanType: "Renal/Cardiac Care",
        status: "Active",
        startDate: "Dec 1, 2025",
        careLevel: "AL",
        aiSuggestions: 2,
      },
      {
        id: "cp-8",
        residentId: "r-007",
        residentName: "Dorothy Campbell",
        room: "MC-08",
        reason: "Parkinson's mobility — fall risk reassessment needed",
        dueDate: "Apr 1",
        carePlanType: "Parkinson's Mobility",
        status: "Active",
        startDate: "Sep 15, 2025",
        careLevel: "MC",
        aiSuggestions: 1,
      },
      {
        id: "cp-9",
        residentId: "r-011",
        residentName: "Frances Kowalski",
        room: "MC-15",
        reason: "Review expired — wandering management protocol update",
        dueDate: "Feb 28",
        carePlanType: "Behavioral/Wandering Management",
        status: "Expired",
        startDate: "Nov 10, 2025",
        careLevel: "MC",
        aiSuggestions: 3,
      },
    ],
  },

  // ── Section 5a: Progress Notes / Clinical Notes ───────────────────────────
  progressNotes: {
    items: [
      {
        id: "pn-1",
        residentId: "r-005",
        residentName: "Margaret Thompson",
        room: "214-B",
        noteType: "Nursing Note",
        author: "Jennifer Adams RN",
        timestamp: "Today 2:15 PM",
        snippet: "Resident reports increased pain in right hip during ambulation. Gait unsteady, using walker.",
        flagged: true,
      },
      {
        id: "pn-2",
        residentId: "r-002",
        residentName: "Harold Mitchell",
        room: "MC-12",
        noteType: "Provider Note",
        author: "Dr. James Nguyen",
        timestamp: "Today 11:30 AM",
        snippet: "Behavioral assessment completed. Agitation episodes increasing, sundowning pattern confirmed.",
        flagged: true,
      },
      {
        id: "pn-3",
        residentId: "r-004",
        residentName: "Robert Garcia",
        room: "305-A",
        noteType: "Nursing Note",
        author: "Lisa Park RN",
        timestamp: "Today 9:45 AM",
        snippet: "Post-hospital follow-up: vitals stable, O2 sat 94% on room air. Appetite improving.",
        flagged: false,
      },
      {
        id: "pn-4",
        residentId: "r-001",
        residentName: "Eleanor Vance",
        room: "204-A",
        noteType: "Social Work",
        author: "Maria Santos MSW",
        timestamp: "Yesterday 4:00 PM",
        snippet: "Family meeting completed. Daughter requests update on cognitive screening results.",
        flagged: false,
      },
      {
        id: "pn-5",
        residentId: "r-007",
        residentName: "Dorothy Campbell",
        room: "MC-08",
        noteType: "Nursing Note",
        author: "Jennifer Adams RN",
        timestamp: "Yesterday 2:30 PM",
        snippet: "Parkinson's tremor assessment: slight increase in resting tremor, mobility declining.",
        flagged: true,
      },
      {
        id: "pn-6",
        residentId: "r-015",
        residentName: "Virginia Delgado",
        room: "210-A",
        noteType: "Dietary",
        author: "Karen Liu RD",
        timestamp: "Yesterday 10:15 AM",
        snippet: "Weight stable at 128 lbs. Texture-modified diet tolerated well, no swallowing concerns.",
        flagged: false,
      },
    ],
  },

  // ── Section 5b: Condition Watch ──────────────────────────────────────────
  conditionWatch: {
    items: [
      {
        id: "cw-1",
        residentId: "r-002",
        residentName: "Harold Mitchell",
        room: "MC-12",
        indicator: "Agitation episodes ↑ 40% / 2 wks",
        trend: "worsening",
        lastChecked: "2 hrs ago",
        aiAlert: "Pattern suggests sundowning — consider med timing review",
      },
      {
        id: "cw-2",
        residentId: "r-005",
        residentName: "Margaret Thompson",
        room: "214-B",
        indicator: "Pain score ↑ 3→6 / 1 wk",
        trend: "worsening",
        lastChecked: "4 hrs ago",
        aiAlert: "Post-fall pain escalation — orthopedic consult recommended",
      },
      {
        id: "cw-3",
        residentId: "r-018",
        residentName: "Donald Washington",
        room: "306-A",
        indicator: "Weight ↑ 4 lbs / 1 wk",
        trend: "worsening",
        lastChecked: "6 hrs ago",
        aiAlert: "Rapid weight gain — rule out fluid retention",
      },
      {
        id: "cw-4",
        residentId: "r-007",
        residentName: "Dorothy Campbell",
        room: "MC-08",
        indicator: "Tremor intensity ↑ mild / 1 wk",
        trend: "stable",
        lastChecked: "5 hrs ago",
      },
    ],
  },

  // ── Section 5c: Hospital Returns ─────────────────────────────────────────
  hospitalReturns: {
    items: [
      {
        id: "hr-1",
        residentId: "r-004",
        residentName: "Robert Garcia",
        room: "305-A",
        returnDate: "Mar 2, 2026",
        diagnosis: "Pneumonia exacerbation",
        daysSinceReturn: 15,
        followUpStatus: "On Track",
        nextAction: "30-day post-discharge assessment due Mar 17",
      },
    ],
  },

  // ── Section 5d: Labs Watch ───────────────────────────────────────────────
  labsWatch: {
    items: [
      {
        id: "lw-1",
        residentId: "r-004",
        residentName: "Robert Garcia",
        room: "305-A",
        testName: "CBC w/ Diff",
        status: "abnormal",
        orderedDate: "Mar 14, 2026",
        resultDate: "Mar 15, 2026",
        flagNote: "WBC elevated 14.2 (ref 4.5–11.0) — post-pneumonia",
      },
      {
        id: "lw-2",
        residentId: "r-005",
        residentName: "Margaret Thompson",
        room: "214-B",
        testName: "BMP",
        status: "pending",
        orderedDate: "Mar 16, 2026",
      },
      {
        id: "lw-3",
        residentId: "r-012",
        residentName: "George Yamamoto",
        room: "302-B",
        testName: "INR",
        status: "abnormal",
        orderedDate: "Mar 13, 2026",
        resultDate: "Mar 14, 2026",
        flagNote: "INR 3.8 (target 2.0–3.0) — warfarin dose adjustment needed",
      },
      {
        id: "lw-4",
        residentId: "r-002",
        residentName: "Harold Mitchell",
        room: "MC-12",
        testName: "TSH",
        status: "pending",
        orderedDate: "Mar 16, 2026",
      },
      {
        id: "lw-5",
        residentId: "r-001",
        residentName: "Eleanor Vance",
        room: "204-A",
        testName: "Vitamin D, 25-Hydroxy",
        status: "normal",
        orderedDate: "Mar 12, 2026",
        resultDate: "Mar 14, 2026",
        flagNote: "32 ng/mL — within range, continue supplement",
      },
    ],
  },

  // ── Section 4b: Hospital Return / Decline Watch ───────────────────────────
  declineWatch: {
    items: [
      {
        id: "dw-1",
        residentId: "r-004",
        residentName: "Robert Garcia",
        room: "305-A",
        reason: "Hospitalized for pneumonia exacerbation — 3rd admission in 6 months, INTERACT protocol recommended",
        status: "returned",
        daysSince: 15,
      },
      {
        id: "dw-2",
        residentId: "r-002",
        residentName: "Harold Mitchell",
        room: "MC-12",
        reason: "40% increase in agitation episodes — possible Alzheimer's progression, may need MC care level upgrade",
        status: "declining",
        daysSince: 7,
      },
      {
        id: "dw-3",
        residentId: "r-018",
        residentName: "Donald Washington",
        room: "306-A",
        reason: "Weight gain 4 lbs this week — fluid retention, CKD progression concern",
        status: "monitoring",
        daysSince: 3,
      },
      {
        id: "dw-4",
        residentId: "r-007",
        residentName: "Dorothy Campbell",
        room: "MC-08",
        reason: "Increased Parkinson's tremor and gait instability — fall risk elevation",
        status: "monitoring",
        daysSince: 5,
      },
    ],
  },

  // ── Section 4c: Clinical Shift Handoff ────────────────────────────────────
  clinicalHandoff: {
    shiftName: "Morning Shift (6 AM – 2 PM)",
    preparedBy: "Jennifer Adams, RN (Charge Nurse)",
    items: [
      {
        id: "ch-1",
        color: "#EF4444",
        text: "Room 214-B Margaret Thompson — fall at 2:30 AM, vitals stable, no visible injury. Family notified. PT reassessment not yet scheduled.",
      },
      {
        id: "ch-2",
        color: "#EF4444",
        text: "MC evening shift short 2 CNAs — agency coverage requested but not yet confirmed. High-acuity residents at increased risk.",
      },
      {
        id: "ch-3",
        color: "#F59E0B",
        text: "MC pharmacy flagged 3 near-expiry medications (Metformin, Omeprazole, Lisinopril). Reorder submitted, awaiting pharmacy confirmation.",
      },
      {
        id: "ch-4",
        color: "#F59E0B",
        text: "Harold Mitchell (MC-12) — two agitation episodes overnight, Trazodone administered. Sundowning pattern documented, care conference requested by wife.",
      },
      {
        id: "ch-5",
        color: "#3B82F6",
        text: "Eleanor Vance (204-A) — AM vitals: BP 138/82. Trending above baseline. Physician notified, Amlodipine dose adjustment under review.",
      },
      {
        id: "ch-6",
        color: "#50B86B",
        text: "Dr. Patel completed AM rounds — AL wing, updated 6 care plans. Signed off on 2 of 3 pending orders.",
      },
    ],
  },

  // ── Section 4d: Census / Care Mix ─────────────────────────────────────────
  censusMix: {
    total: 17,
    byLevel: [
      { level: "Independent Living", count: 5, pct: 29.4 },
      { level: "Assisted Living", count: 8, pct: 47.1 },
      { level: "Memory Care", count: 4, pct: 23.5 },
    ],
    highAcuity: 4,
    avgAcuityScore: 2.4,
  },
}

// ---------------------------------------------------------------------------
// Fallback clinical data for communities other than Oxnard Vista
// ---------------------------------------------------------------------------
function createFallbackClinicalData(): ClinicalDashboardData {
  return {
    clinicalBrief: {
      items: [
        {
          id: "cb-1",
          severity: "warning",
          title: "2 care plan reviews due this week",
          detail: "Routine quarterly care plan reviews scheduled. Both residents are stable with no acute concerns.",
          suggestedAction: "View Care Plans",
          link: "/clinical",
        },
        {
          id: "cb-2",
          severity: "info",
          title: "All medication passes completed on time",
          detail: "Morning and afternoon medication passes administered with no variances. Pharmacy stock levels adequate.",
          suggestedAction: "View Med Report",
          link: "/clinical",
        },
        {
          id: "cb-3",
          severity: "info",
          title: "1 resident flagged for fall risk reassessment",
          detail: "Routine 90-day fall risk reassessment due. Resident currently classified as moderate risk, no recent incidents.",
          suggestedAction: "View Assessment",
          link: "/clinical",
        },
      ],
      updatedAgo: "5 minutes ago",
    },

    highRiskResidents: {
      items: [
        {
          id: "hr-1",
          residentId: "r-001",
          name: "Pending Review",
          room: "---",
          riskReason: "Routine 90-day fall risk reassessment due — no recent incidents",
          tags: ["Fall Risk"],
          severity: "elevated",
        },
      ],
    },

    medWatch: {
      expiringMeds: 0,
      missedPasses: 0,
      pendingPharmacy: 1,
      residentsAffected: 1,
      items: [
        {
          id: "mw-1",
          description: "Routine pharmacy reorder submitted — expected delivery tomorrow",
          urgency: "medium",
        },
      ],
    },

    assessmentsDue: {
      totalOverdue: 0,
      dueToday: 0,
      dueSoon: 2,
      items: [
        {
          id: "ad-1",
          residentName: "Pending Review",
          room: "---",
          assessmentType: "Quarterly Nursing Assessment",
          dueDate: "Mar 20",
          status: "due-soon",
        },
        {
          id: "ad-2",
          residentName: "Pending Review",
          room: "---",
          assessmentType: "Fall Risk Reassessment",
          dueDate: "Mar 22",
          status: "due-soon",
        },
      ],
    },

    documentationRisk: {
      unsignedOrders: 1,
      overdueCarePlans: 0,
      missingDocumentation: 0,
      items: [
        {
          id: "dr-1",
          description: "Routine lab order pending physician co-signature",
          severity: "medium",
          dueDate: "Mar 20",
        },
      ],
    },

    incidentFollowUp: {
      openIncidents: 0,
      pendingFollowUp: 0,
      items: [],
    },

    physicianOrders: {
      pendingSignatures: 1,
      expiringOrders: 0,
      newRecommendations: 1,
      items: [
        {
          id: "po-1",
          description: "Quarterly lab panel — routine bloodwork",
          residentName: "Pending Review",
          urgency: "routine",
        },
      ],
    },

    staffingByAcuity: {
      summary: "All wings adequately staffed for current acuity levels. No immediate concerns.",
      concernAreas: [],
      nurseToResidentRatio: "1:6.0",
    },

    familyClinicalFollowUp: {
      pendingFollowUps: 0,
      items: [],
    },

    carePlans: {
      overdueReviews: 0,
      pendingUpdates: 2,
      items: [
        {
          id: "cp-1",
          residentName: "Pending Review",
          room: "---",
          reason: "Quarterly review — routine update",
          dueDate: "Mar 20",
        },
        {
          id: "cp-2",
          residentName: "Pending Review",
          room: "---",
          reason: "Quarterly review — routine update",
          dueDate: "Mar 22",
        },
      ],
    },

    progressNotes: { items: [] },
    conditionWatch: { items: [] },
    hospitalReturns: { items: [] },
    labsWatch: { items: [] },

    declineWatch: {
      items: [],
    },

    clinicalHandoff: {
      shiftName: "Morning Shift (6 AM – 2 PM)",
      preparedBy: "Charge Nurse",
      items: [
        {
          id: "ch-1",
          color: "#50B86B",
          text: "All morning vitals recorded — no anomalies detected.",
        },
        {
          id: "ch-2",
          color: "#50B86B",
          text: "Medication passes completed on schedule for all wings.",
        },
        {
          id: "ch-3",
          color: "#3B82F6",
          text: "2 quarterly care plan reviews scheduled for this week.",
        },
      ],
    },

    censusMix: {
      total: 0,
      byLevel: [],
      highAcuity: 0,
      avgAcuityScore: 0,
    },
  }
}

// ---------------------------------------------------------------------------
// Public getter
// ---------------------------------------------------------------------------
export function getClinicalDashboardData(communityId: string): ClinicalDashboardData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaClinicalData
  }
  return createFallbackClinicalData()
}
