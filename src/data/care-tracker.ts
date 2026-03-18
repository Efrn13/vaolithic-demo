import { buildOxnardCareTrackerData } from "./oxnard-facility"

export type CareServiceStatus = "completed" | "late" | "missed" | "partial" | "scheduled"

export type CareServiceCategory =
  | "adl"
  | "safety"
  | "nutrition"
  | "med-support"
  | "behavioral"
  | "laundry"
  | "housekeeping"
  | "respiratory"

export type CareRevenueStatus = "captured" | "pending-review"

export interface CareServiceEvent {
  id: string
  residentId: string
  residentName: string
  room: string
  careLevel: "IL" | "AL" | "MC"
  serviceName: string
  category: CareServiceCategory
  windowLabel: string
  assignedTo: string
  status: CareServiceStatus
  isUnscheduled?: boolean
  note?: string
  billableAmount?: number
  revenueStatus?: CareRevenueStatus
}

export interface CareTrackerResident {
  id: string
  residentId: string
  residentName: string
  room: string
  careLevel: "IL" | "AL" | "MC"
  riskFlags: string[]
  scheduledCount: number
  completedCount: number
  exceptionCount: number
  services: CareServiceEvent[]
}

export interface CareTrackerRevenueSignal {
  id: string
  residentId: string
  residentName: string
  room: string
  title: string
  description: string
  amount: number
  status: CareRevenueStatus
}

export interface CareTrackerData {
  operatingDate: string
  summary: {
    scheduledServices: number
    completedServices: number
    lateServices: number
    missedServices: number
    partialServices: number
    unscheduledServices: number
    completionPct: number
    exceptionCount: number
    revenueCaptured: number
    revenuePendingReview: number
  }
  aiSignals: string[]
  residents: CareTrackerResident[]
  exceptionQueue: CareServiceEvent[]
  revenueSignals: CareTrackerRevenueSignal[]
  serviceMix: {
    category: CareServiceCategory
    label: string
    count: number
  }[]
}

const oxnardVistaCareTrackerData = buildOxnardCareTrackerData()

function createFallbackCareTrackerData(): CareTrackerData {
  return {
    operatingDate: "2026-03-17",
    summary: {
      scheduledServices: 4,
      completedServices: 3,
      lateServices: 0,
      missedServices: 0,
      partialServices: 0,
      unscheduledServices: 1,
      completionPct: 75,
      exceptionCount: 1,
      revenueCaptured: 65,
      revenuePendingReview: 0,
    },
    aiSignals: [
      "Fallback communities show a lighter care tracker view so Oxnard remains the richest execution story in the demo.",
    ],
    residents: [
      {
        id: "ctr-fallback-1",
        residentId: "fallback-1",
        residentName: "Sample Resident",
        room: "101-A",
        careLevel: "AL",
        riskFlags: ["Morning support"],
        scheduledCount: 3,
        completedCount: 2,
        exceptionCount: 1,
        services: [
          {
            id: "svc-fallback-1",
            residentId: "fallback-1",
            residentName: "Sample Resident",
            room: "101-A",
            careLevel: "AL",
            serviceName: "Bathing assist",
            category: "adl",
            windowLabel: "7:00 AM",
            assignedTo: "Caregiver",
            status: "completed",
          },
          {
            id: "svc-fallback-2",
            residentId: "fallback-1",
            residentName: "Sample Resident",
            room: "101-A",
            careLevel: "AL",
            serviceName: "Meal setup",
            category: "nutrition",
            windowLabel: "8:30 AM",
            assignedTo: "Dining Aide",
            status: "completed",
          },
          {
            id: "svc-fallback-3",
            residentId: "fallback-1",
            residentName: "Sample Resident",
            room: "101-A",
            careLevel: "AL",
            serviceName: "Safety check",
            category: "safety",
            windowLabel: "10:00 AM",
            assignedTo: "Caregiver",
            status: "scheduled",
          },
          {
            id: "svc-fallback-4",
            residentId: "fallback-1",
            residentName: "Sample Resident",
            room: "101-A",
            careLevel: "AL",
            serviceName: "Escort support",
            category: "safety",
            windowLabel: "11:30 AM",
            assignedTo: "Caregiver",
            status: "completed",
            isUnscheduled: true,
            billableAmount: 65,
            revenueStatus: "captured",
          },
        ],
      },
    ],
    exceptionQueue: [
      {
        id: "svc-fallback-3",
        residentId: "fallback-1",
        residentName: "Sample Resident",
        room: "101-A",
        careLevel: "AL",
        serviceName: "Safety check",
        category: "safety",
        windowLabel: "10:00 AM",
        assignedTo: "Caregiver",
        status: "scheduled",
      },
    ],
    revenueSignals: [
      {
        id: "rev-fallback-1",
        residentId: "fallback-1",
        residentName: "Sample Resident",
        room: "101-A",
        title: "Escort support captured",
        description: "Unscheduled escort was documented and queued as billable support.",
        amount: 65,
        status: "captured",
      },
    ],
    serviceMix: [
      { category: "adl", label: "ADL", count: 1 },
      { category: "nutrition", label: "Nutrition", count: 1 },
      { category: "safety", label: "Safety", count: 2 },
    ],
  }
}

export function getCareTrackerData(communityId: string): CareTrackerData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaCareTrackerData
  }

  return createFallbackCareTrackerData()
}
