import { buildOxnardIncidentCenterData } from "./oxnard-facility"

export type IncidentCategory = "fall" | "behavioral" | "care-variance"
export type IncidentSeverity = "critical" | "high" | "medium"
export type IncidentStatus = "open" | "monitoring" | "awaiting-response"
export type IncidentNotificationStatus = "sent" | "pending"
export type IncidentFollowUpStatus = "overdue" | "due-today" | "pending"
export type IncidentSourceModule = "clinical" | "care-tracker" | "communications"

export interface IncidentNotification {
  id: string
  audience: string
  status: IncidentNotificationStatus
  timeLabel: string
}

export interface IncidentFollowUp {
  id: string
  title: string
  owner: string
  dueLabel: string
  status: IncidentFollowUpStatus
}

export interface IncidentRecord {
  id: string
  residentId: string
  residentName: string
  room: string
  careLevel: "AL" | "MC"
  incidentType: string
  category: IncidentCategory
  severity: IncidentSeverity
  status: IncidentStatus
  statusLabel: string
  occurredAt: string
  daysOpen: number
  locationLabel: string
  summary: string
  witnesses: string[]
  interventions: string[]
  rootCauseTags: string[]
  notifications: IncidentNotification[]
  followUps: IncidentFollowUp[]
  sourceModule: IncidentSourceModule
  repeatResident?: boolean
}

export interface IncidentCenterData {
  operatingDate: string
  summary: {
    openIncidents: number
    criticalIncidents: number
    followUpsDue: number
    pendingNotifications: number
    repeatResidents: number
    resolvedLast7Days: number
  }
  aiSignals: string[]
  incidents: IncidentRecord[]
  focusQueue: Array<{
    id: string
    incidentId: string
    residentId: string
    residentName: string
    room: string
    title: string
    detail: string
    owner: string
    dueLabel: string
    severity: IncidentSeverity
    status: IncidentFollowUpStatus
  }>
  trend: Array<{
    label: string
    open: number
    resolved: number
  }>
  typeBreakdown: Array<{
    category: IncidentCategory
    label: string
    count: number
  }>
  locationBreakdown: Array<{
    label: string
    count: number
  }>
}

const oxnardVistaIncidentCenterData = buildOxnardIncidentCenterData()

function createFallbackIncidentCenterData(): IncidentCenterData {
  return {
    operatingDate: "2026-03-17",
    summary: {
      openIncidents: 1,
      criticalIncidents: 0,
      followUpsDue: 1,
      pendingNotifications: 0,
      repeatResidents: 0,
      resolvedLast7Days: 2,
    },
    aiSignals: [
      "Fallback communities show a lighter incident view so Oxnard remains the most complete care-operations story in the demo.",
    ],
    incidents: [
      {
        id: "incident-fallback-1",
        residentId: "fallback-1",
        residentName: "Sample Resident",
        room: "101-A",
        careLevel: "AL",
        incidentType: "Minor skin tear",
        category: "care-variance",
        severity: "medium",
        status: "monitoring",
        statusLabel: "Skin check follow-up pending",
        occurredAt: "Mar 17, 8:10 AM",
        daysOpen: 0,
        locationLabel: "AL West",
        summary: "Small forearm skin tear documented during morning care; no escalation needed beyond routine monitoring.",
        witnesses: ["Morning caregiver"],
        interventions: ["Wound cleaned", "Family portal note drafted"],
        rootCauseTags: ["Morning care"],
        notifications: [
          {
            id: "incident-fallback-1-note-1",
            audience: "Clinical lead",
            status: "sent",
            timeLabel: "8:18 AM",
          },
        ],
        followUps: [
          {
            id: "incident-fallback-1-follow-up-1",
            title: "Complete skin reassessment",
            owner: "Charge Nurse",
            dueLabel: "Today",
            status: "due-today",
          },
        ],
        sourceModule: "clinical",
      },
    ],
    focusQueue: [
      {
        id: "incident-fallback-queue-1",
        incidentId: "incident-fallback-1",
        residentId: "fallback-1",
        residentName: "Sample Resident",
        room: "101-A",
        title: "Complete skin reassessment",
        detail: "Close the same-shift nursing follow-up so the record is ready for handoff.",
        owner: "Charge Nurse",
        dueLabel: "Today",
        severity: "medium",
        status: "due-today",
      },
    ],
    trend: [
      { label: "Wed", open: 1, resolved: 0 },
      { label: "Thu", open: 0, resolved: 1 },
      { label: "Fri", open: 1, resolved: 0 },
      { label: "Sat", open: 1, resolved: 0 },
      { label: "Sun", open: 0, resolved: 1 },
      { label: "Mon", open: 1, resolved: 0 },
      { label: "Tue", open: 1, resolved: 0 },
    ],
    typeBreakdown: [
      { category: "care-variance", label: "Care variance", count: 1 },
    ],
    locationBreakdown: [
      { label: "AL West", count: 1 },
    ],
  }
}

export function getIncidentCenterData(communityId: string): IncidentCenterData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaIncidentCenterData
  }

  return createFallbackIncidentCenterData()
}
