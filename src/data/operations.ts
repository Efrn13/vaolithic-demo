import { buildOxnardOperationsData } from "./oxnard-facility"

export type WorkOrderPriority = "critical" | "high" | "medium" | "low"

export type WorkOrderStatus =
  | "open"
  | "in-progress"
  | "waiting-parts"
  | "waiting-vendor"
  | "completed"

export interface WorkOrder {
  id: string
  unit: string
  area: string
  issue: string
  category: string
  daysPending: number
  priority: WorkOrderPriority
  status: WorkOrderStatus
  assignee: string
  nextAction: string
  blocksMoveIn: boolean
  moveInResident?: string
  revenueImpact?: number
  aiAction?: { label: string; description: string }
}

export interface ComplianceItem {
  id: string
  title: string
  area: string
  dueDate: string
  daysOverdue: number
  category: string
  status: "overdue" | "due-soon" | "ok"
  nextAction: string
}

export interface UnitReadinessChecklist {
  roomReady: boolean
  maintenanceComplete: boolean
  paperworkSigned: boolean
  clinicalAssessment: boolean
  pharmacySetup: boolean
  familyOrientation: boolean
}

export interface UnitReadiness {
  id: string
  unit: string
  residentName: string | null
  careLevel: "IL" | "AL" | "MC"
  moveInDate: string | null
  status: "blocked" | "ready" | "in-prep"
  blockers: string[]
  checklist: UnitReadinessChecklist
}

export interface OperationsHandoffItem {
  id: string
  color: string
  text: string
}

export interface OperationsData {
  summary: {
    openWorkOrders: number
    criticalCount: number
    complianceOverdue: number
    blockedUnits: number
    revenueAtRisk: number
    avgResolutionDays: number
  }
  aiSignals: string[]
  workOrders: WorkOrder[]
  compliance: ComplianceItem[]
  unitReadiness: UnitReadiness[]
  handoff: OperationsHandoffItem[]
}

const oxnardVistaOperationsData = buildOxnardOperationsData()

function createFallbackOperationsData(): OperationsData {
  return {
    summary: {
      openWorkOrders: 2,
      criticalCount: 0,
      complianceOverdue: 0,
      blockedUnits: 0,
      revenueAtRisk: 0,
      avgResolutionDays: 1.8,
    },
    aiSignals: [],
    workOrders: [
      {
        id: "wo-f1",
        unit: "105-A",
        area: "General",
        issue: "Leaking faucet in bathroom",
        category: "Plumbing",
        daysPending: 1,
        priority: "medium",
        status: "open",
        assignee: "Maintenance Tech",
        nextAction: "Schedule repair",
        blocksMoveIn: false,
      },
      {
        id: "wo-f2",
        unit: "Common Area",
        area: "Facility",
        issue: "Light fixture replacement",
        category: "Electrical",
        daysPending: 0,
        priority: "low",
        status: "open",
        assignee: "Maintenance Tech",
        nextAction: "Replace during next shift",
        blocksMoveIn: false,
      },
    ],
    compliance: [],
    unitReadiness: [
      {
        id: "ur-f1",
        unit: "202-A",
        residentName: null,
        careLevel: "AL",
        moveInDate: null,
        status: "in-prep",
        blockers: [],
        checklist: {
          roomReady: true,
          maintenanceComplete: true,
          paperworkSigned: false,
          clinicalAssessment: false,
          pharmacySetup: false,
          familyOrientation: false,
        },
      },
    ],
    handoff: [
      { id: "oh-f1", color: "#50B86B", text: "All morning rounds completed with no maintenance emergencies." },
      { id: "oh-f2", color: "#3B82F6", text: "One routine work order is pending for a faucet repair in 105-A." },
    ],
  }
}

export function getOperationsData(communityId: string): OperationsData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaOperationsData
  }
  return createFallbackOperationsData()
}
