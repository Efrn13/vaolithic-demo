import { buildOxnardClinicalDashboardData } from "./oxnard-facility"

export interface ClinicalDashboardData {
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
  highRiskResidents: {
    items: {
      id: string
      residentId: string
      name: string
      room: string
      riskReason: string
      tags: string[]
      severity: "critical" | "elevated"
    }[]
  }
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
  assessmentsDue: {
    totalOverdue: number
    dueToday: number
    dueSoon: number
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
  clinicalHandoff: {
    shiftName: string
    preparedBy: string
    items: { id: string; color: string; text: string }[]
  }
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
  censusMix: {
    total: number
    byLevel: { level: string; count: number; pct: number }[]
    highAcuity: number
    avgAcuityScore: number
  }
}

const oxnardVistaClinicalData = buildOxnardClinicalDashboardData()

function createFallbackClinicalData(): ClinicalDashboardData {
  return {
    clinicalBrief: {
      items: [
        {
          id: "cb-f1",
          severity: "info",
          title: "No urgent clinical escalations",
          detail: "Routine follow-up work only for this community.",
          suggestedAction: "View Residents",
          link: "/residents",
        },
      ],
      updatedAgo: "5 minutes ago",
    },
    highRiskResidents: { items: [] },
    medWatch: {
      expiringMeds: 0,
      missedPasses: 0,
      pendingPharmacy: 0,
      residentsAffected: 0,
      items: [],
    },
    assessmentsDue: {
      totalOverdue: 0,
      dueToday: 0,
      dueSoon: 2,
      items: [
        {
          id: "ad-f1",
          residentName: "Pending Review",
          room: "---",
          assessmentType: "Quarterly nursing review",
          dueDate: "Mar 22",
          status: "due-soon",
        },
      ],
    },
    documentationRisk: {
      unsignedOrders: 0,
      overdueCarePlans: 0,
      missingDocumentation: 0,
      items: [],
    },
    incidentFollowUp: {
      openIncidents: 0,
      pendingFollowUp: 0,
      items: [],
    },
    physicianOrders: {
      pendingSignatures: 0,
      expiringOrders: 0,
      newRecommendations: 0,
      items: [],
    },
    staffingByAcuity: {
      summary: "Current staffing matches expected acuity.",
      concernAreas: [],
      nurseToResidentRatio: "1:8",
    },
    familyClinicalFollowUp: {
      pendingFollowUps: 0,
      items: [],
    },
    carePlans: {
      overdueReviews: 0,
      pendingUpdates: 1,
      items: [
        {
          id: "cp-f1",
          residentName: "Pending Review",
          room: "---",
          reason: "Quarterly review scheduled this week.",
          dueDate: "Mar 22",
        },
      ],
    },
    declineWatch: { items: [] },
    clinicalHandoff: {
      shiftName: "Morning Shift (6 AM – 2 PM)",
      preparedBy: "Charge Nurse",
      items: [
        {
          id: "ch-f1",
          color: "#50B86B",
          text: "Morning clinical rounds completed with no acute concerns.",
        },
      ],
    },
    progressNotes: { items: [] },
    conditionWatch: { items: [] },
    hospitalReturns: { items: [] },
    labsWatch: { items: [] },
    censusMix: {
      total: 0,
      byLevel: [],
      highAcuity: 0,
      avgAcuityScore: 0,
    },
  }
}

export function getClinicalDashboardData(communityId: string): ClinicalDashboardData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaClinicalData
  }
  return createFallbackClinicalData()
}
