import { buildOxnardCareLevelWatchData } from "./oxnard-facility"

export type CareLevelReviewStatus =
  | "urgent"
  | "ready"
  | "pending-billing"
  | "monitoring"

export type CareLevelBillingState =
  | "pending-update"
  | "queued"
  | "awaiting-approval"
  | "monitor"

export interface CareLevelReview {
  id: string
  residentId: string
  residentName: string
  room: string
  currentCareLevel: string
  recommendedCareLevel: string
  assessmentType: string
  dueDate: string
  status: CareLevelReviewStatus
  reason: string
  monthlyRevenueDelta: number
  staffingHoursDeltaWeekly: number
  staffingCostDeltaMonthly: number
  staffingImpactLabel: string
  approvalStatus: string
  billingState: CareLevelBillingState
  billingStatus: string
  clinicalOwner: string
  billingOwner: string
  staffingOwner: string
  nextAction: string
  aiSummary: string
}

export interface CareLevelWatchData {
  summary: {
    activeReviews: number
    urgentReviews: number
    pendingBillingUpdates: number
    monthlyRevenueOpportunity: number
    monthlyRevenuePendingBilling: number
    staffingHoursDeltaWeekly: number
    staffingCostDeltaMonthly: number
  }
  aiSignals: string[]
  items: CareLevelReview[]
}

const oxnardVistaCareLevelWatchData = buildOxnardCareLevelWatchData()

function createFallbackCareLevelWatchData(): CareLevelWatchData {
  const items: CareLevelReview[] = [
    {
      id: "cl-fallback-1",
      residentId: "fallback-1",
      residentName: "Sample Resident",
      room: "101-A",
      currentCareLevel: "AL",
      recommendedCareLevel: "AL Level 2",
      assessmentType: "Quarterly nursing review",
      dueDate: "Mar 20",
      status: "monitoring",
      reason: "Observation volume is increasing, but the care plan still needs formal reassessment before billing changes are posted.",
      monthlyRevenueDelta: 150,
      staffingHoursDeltaWeekly: 3,
      staffingCostDeltaMonthly: 120,
      staffingImpactLabel: "+3 support hrs/wk",
      approvalStatus: "Awaiting reassessment",
      billingState: "awaiting-approval",
      billingStatus: "Waiting on clinical sign-off",
      clinicalOwner: "Charge Nurse",
      billingOwner: "Revenue Lead",
      staffingOwner: "Scheduler",
      nextAction: "Complete assessment and decide whether the revised level should be posted to billing.",
      aiSummary: "Fallback communities keep a light care-level watch so Oxnard remains the richest demo story.",
    },
  ]

  return {
    summary: {
      activeReviews: items.length,
      urgentReviews: 0,
      pendingBillingUpdates: 0,
      monthlyRevenueOpportunity: items.reduce((sum, item) => sum + item.monthlyRevenueDelta, 0),
      monthlyRevenuePendingBilling: 0,
      staffingHoursDeltaWeekly: items.reduce((sum, item) => sum + item.staffingHoursDeltaWeekly, 0),
      staffingCostDeltaMonthly: items.reduce((sum, item) => sum + item.staffingCostDeltaMonthly, 0),
    },
    aiSignals: [
      "Fallback care-level data stays intentionally light outside Oxnard Vista.",
    ],
    items,
  }
}

export function getCareLevelWatchData(communityId: string): CareLevelWatchData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaCareLevelWatchData
  }

  return createFallbackCareLevelWatchData()
}
