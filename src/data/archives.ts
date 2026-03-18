import { buildOxnardArchivesData } from "./oxnard-facility"

export type ArchiveStatus =
  | "Discharged"
  | "Transferred"
  | "Hospital Hold"
  | "Deceased"

export interface ArchiveTimeline {
  id: string
  date: string
  title: string
  detail: string
}

export interface ArchivedDocumentSummary {
  id: string
  label: string
  status: "Complete" | "Pending" | "Sent"
  updatedAt: string
}

export interface ArchiveRecord {
  id: string
  residentName: string
  preferredName?: string
  room: string
  careLevel: "IL" | "AL" | "MC"
  archiveStatus: ArchiveStatus
  archiveReason: string
  archiveDate: string
  moveInDate: string
  archiveOwner: string
  dischargeDestination: string
  payerType: string
  monthlyRate: number
  lengthOfStayDays: number
  followUpStatus: string
  clinicalSummary: string
  tags: string[]
  documents: ArchivedDocumentSummary[]
  timeline: ArchiveTimeline[]
}

export interface ArchivesData {
  summary: {
    archivedCount: number
    recentDischarges: number
    hospitalHoldCount: number
    deceasedCount: number
    documentCount: number
  }
  aiSignals: string[]
  items: ArchiveRecord[]
}

const oxnardVistaArchivesData = buildOxnardArchivesData()

function createFallbackArchivesData(): ArchivesData {
  const items: ArchiveRecord[] = [
    {
      id: "archive-fallback-1",
      residentName: "Margaret Ellis",
      room: "101-A",
      careLevel: "AL",
      archiveStatus: "Discharged",
      archiveReason: "Returned home with family support",
      archiveDate: "Feb 28, 2026",
      moveInDate: "Sep 14, 2025",
      archiveOwner: "Business Office",
      dischargeDestination: "Family home",
      payerType: "Private Pay",
      monthlyRate: 4200,
      lengthOfStayDays: 167,
      followUpStatus: "Billing closed and chart released to family on Mar 2.",
      clinicalSummary: "Fallback communities keep a light archive sample so Oxnard remains the richest historical record story.",
      tags: ["Family return", "Closed account"],
      documents: [
        {
          id: "archive-fallback-doc-1",
          label: "Discharge summary",
          status: "Complete",
          updatedAt: "Feb 28, 2026",
        },
      ],
      timeline: [
        {
          id: "archive-fallback-tl-1",
          date: "Feb 28, 2026",
          title: "Resident discharged",
          detail: "Family pickup completed and chart marked ready for archive review.",
        },
      ],
    },
  ]

  return {
    summary: {
      archivedCount: items.length,
      recentDischarges: items.length,
      hospitalHoldCount: 0,
      deceasedCount: 0,
      documentCount: items.reduce((sum, item) => sum + item.documents.length, 0),
    },
    aiSignals: [
      "Fallback archive history stays intentionally light outside Oxnard Vista.",
    ],
    items,
  }
}

export function getArchivesData(communityId: string): ArchivesData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaArchivesData
  }

  return createFallbackArchivesData()
}
