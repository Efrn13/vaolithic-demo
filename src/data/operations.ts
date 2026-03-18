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

// ---------------------------------------------------------------------------
// Oxnard Vista — story-consistent operations data
// ---------------------------------------------------------------------------
const oxnardVistaOperationsData: OperationsData = {
  summary: {
    openWorkOrders: 5,
    criticalCount: 1,
    complianceOverdue: 3,
    blockedUnits: 1,
    revenueAtRisk: 5400,
    avgResolutionDays: 2.4,
  },

  aiSignals: [
    "204-B HVAC blocking $5,400/mo move-in — contractor needs 2 business days, move-in Mar 19",
    "3 compliance items overdue — state survey expected April",
    "Mark Davis at 38/40 hrs — defer non-urgent maintenance to morning shift",
  ],

  workOrders: [
    {
      id: "wo-001",
      unit: "204-B",
      area: "AL Wing",
      issue: "HVAC compressor replacement",
      category: "HVAC",
      daysPending: 3,
      priority: "critical",
      status: "waiting-vendor",
      assignee: "Mark Davis",
      nextAction: "Escalate contractor — needs 2 business days, move-in Mar 19",
      blocksMoveIn: true,
      moveInResident: "George Sullivan",
      revenueImpact: 5400,
      aiAction: {
        label: "Escalate to Director",
        description: "HVAC blocking $5,400/mo move-in — escalate to maintenance director",
      },
    },
    {
      id: "wo-002",
      unit: "MC Common Area",
      area: "Memory Care",
      issue: "Ceiling tile water stain",
      category: "Facilities",
      daysPending: 2,
      priority: "high",
      status: "open",
      assignee: "Mark Davis",
      nextAction: "Inspect for water source — possible roof leak",
      blocksMoveIn: false,
    },
    {
      id: "wo-003",
      unit: "AL-112",
      area: "AL Wing",
      issue: "Bathroom grab bar loose",
      category: "Safety",
      daysPending: 1,
      priority: "high",
      status: "in-progress",
      assignee: "Maintenance Tech",
      nextAction: "Parts on hand — complete today",
      blocksMoveIn: false,
    },
    {
      id: "wo-004",
      unit: "MC Wing",
      area: "Memory Care",
      issue: "Exit alarm intermittent",
      category: "Safety",
      daysPending: 4,
      priority: "medium",
      status: "waiting-parts",
      assignee: "Mark Davis",
      nextAction: "Replacement sensor on order — ETA Mar 18",
      blocksMoveIn: false,
    },
    {
      id: "wo-005",
      unit: "Kitchen",
      area: "Facility",
      issue: "Walk-in refrigerator temp fluctuation",
      category: "Equipment",
      daysPending: 1,
      priority: "medium",
      status: "open",
      assignee: "Mark Davis",
      nextAction: "Monitor temps — schedule vendor if not stabilized by Mar 18",
      blocksMoveIn: false,
    },
    {
      id: "wo-006",
      unit: "AL Common Area",
      area: "AL Wing",
      issue: "Housekeeping deep clean needed",
      category: "Housekeeping",
      daysPending: 0,
      priority: "low",
      status: "open",
      assignee: "Housekeeping",
      nextAction: "Schedule for next available slot",
      blocksMoveIn: false,
    },
  ],

  compliance: [
    {
      id: "comp-001",
      title: "Fire extinguisher inspection",
      area: "Building A",
      dueDate: "Mar 10",
      daysOverdue: 7,
      category: "Fire Safety",
      status: "overdue",
      nextAction: "Schedule certified inspector",
    },
    {
      id: "comp-002",
      title: "Emergency generator load test",
      area: "Facility",
      dueDate: "Mar 12",
      daysOverdue: 5,
      category: "Emergency Systems",
      status: "overdue",
      nextAction: "Contact electrician — must complete before April survey",
    },
    {
      id: "comp-003",
      title: "Dietary sanitation audit",
      area: "Kitchen",
      dueDate: "Mar 14",
      daysOverdue: 3,
      category: "Health & Safety",
      status: "overdue",
      nextAction: "Coordinate with dietary director",
    },
    {
      id: "comp-004",
      title: "Elevator annual certification",
      area: "Building A",
      dueDate: "Mar 28",
      daysOverdue: 0,
      category: "Safety",
      status: "due-soon",
      nextAction: "Vendor confirmed for Mar 25",
    },
  ],

  unitReadiness: [
    {
      id: "ur-001",
      unit: "204-B",
      residentName: "George Sullivan",
      careLevel: "AL",
      moveInDate: "Mar 19",
      status: "blocked",
      blockers: ["HVAC repair pending 3 days"],
      checklist: {
        roomReady: false,
        maintenanceComplete: false,
        paperworkSigned: true,
        clinicalAssessment: true,
        pharmacySetup: false,
        familyOrientation: false,
      },
    },
    {
      id: "ur-002",
      unit: "310-A",
      residentName: "Catherine Moore",
      careLevel: "AL",
      moveInDate: "Mar 22",
      status: "in-prep",
      blockers: [],
      checklist: {
        roomReady: true,
        maintenanceComplete: true,
        paperworkSigned: true,
        clinicalAssessment: true,
        pharmacySetup: true,
        familyOrientation: false,
      },
    },
    {
      id: "ur-003",
      unit: "AL-301",
      residentName: null,
      careLevel: "AL",
      moveInDate: null,
      status: "ready",
      blockers: [],
      checklist: {
        roomReady: true,
        maintenanceComplete: true,
        paperworkSigned: true,
        clinicalAssessment: true,
        pharmacySetup: true,
        familyOrientation: true,
      },
    },
  ],

  handoff: [
    { id: "oh-1", color: "#EF4444", text: "204-B HVAC critical — contractor callback overdue, Sullivan move-in Mar 19 at risk" },
    { id: "oh-2", color: "#EF4444", text: "3 compliance items overdue — state survey expected April" },
    { id: "oh-3", color: "#F59E0B", text: "Mark Davis approaching overtime (38/40 hrs) — defer non-urgent evening work" },
    { id: "oh-4", color: "#3B82F6", text: "MC exit alarm sensor on order — ETA Mar 18, interim manual checks in place" },
  ],
}

// ---------------------------------------------------------------------------
// Fallback operations data for non-Oxnard communities
// ---------------------------------------------------------------------------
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
      { id: "oh-f1", color: "#50B86B", text: "All morning rounds completed — no maintenance emergencies" },
      { id: "oh-f2", color: "#3B82F6", text: "1 routine work order pending — faucet repair in 105-A" },
    ],
  }
}

// ---------------------------------------------------------------------------
// Public getter
// ---------------------------------------------------------------------------
export function getOperationsData(communityId: string): OperationsData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaOperationsData
  }
  return createFallbackOperationsData()
}
