import { getDemoNursingScheduleWeek } from "@/data/staffing-schedules"
import { calculateCAWeeklyBreakdown } from "@/lib/pay-rules/ca-nursing"

export interface CoverageGap {
  id: string
  area: string
  role: string
  shift: string
  needed: number
  filled: number
  severity: "critical" | "high" | "medium" | "low"
  status: "unresolved" | "pending-agency" | "pending-approval" | "covered"
  owner: string
  nextAction: string
  callOuts?: number
  callOutNames?: string[]
  callOutTime?: string
  openSince?: string
  impactNote?: string
  aiAction?: {
    label: string
    description: string
  }
}

export interface LaborPressureItem {
  id: string
  staffName: string
  role: string
  hoursWorked: number
  hoursLimit: number
  riskLevel: "at-limit" | "approaching" | "normal"
  regularHours?: number
  otHours?: number
  dtHours?: number
  seventhDayTriggered?: boolean
  premiumCost?: number
}

export interface LaborPressure {
  overtimeRiskPct: number
  agencyShifts: number
  uncoveredShifts: number
  laborTrendVsPlan: number
  topPressureArea: string
  atRiskStaff: LaborPressureItem[]
}

export interface AcuityConcern {
  id: string
  area: string
  issue: string
  currentRatio: string
  targetRatio: string
  highAcuityResidents: number
  totalResidents: number
  severity: "high" | "medium"
}

export interface ShiftOverview {
  shiftName: string
  timeRange: string
  roles: { id: string; role: string; onShift: number; needed: number }[]
  shortSummary: string
}

export interface HandoffItem {
  id: string
  color: string
  text: string
}

export interface ShiftHandoff {
  currentShift: ShiftOverview
  nextShiftRisks: string[]
  handoffItems: HandoffItem[]
  preparedBy: string
}

export interface StaffingData {
  summary: {
    openShifts: number
    callOuts: number
    overtimeRiskPct: number
    agencyShifts: number
    atRiskAreas: number
  }
  aiSignals: string[]
  coverageGaps: CoverageGap[]
  laborPressure: LaborPressure
  acuityConcerns: AcuityConcern[]
  shiftHandoff: ShiftHandoff
}

// ---------------------------------------------------------------------------
// Oxnard Vista — story-consistent staffing data
// ---------------------------------------------------------------------------
const OXNARD_WEEK_START = "2025-03-10"

function computeOxnardNursingLaborPressure() {
  const schedule = getDemoNursingScheduleWeek({
    communityId: "oxnard-vista",
    weekStartDate: OXNARD_WEEK_START,
  })

  const breakdowns = schedule.map((s) => calculateCAWeeklyBreakdown(s))
  const total = breakdowns.length

  const premiumCount = breakdowns.filter(
    (b) => b.otHours > 0 || b.dtHours > 0 || b.seventhDayTriggered
  ).length

  const overtimeRiskPct = total === 0 ? 0 : Math.round((premiumCount / total) * 100)

  const atRiskStaff: LaborPressureItem[] = breakdowns
    .map((b, idx) => {
      const hoursWorked = b.regularHours + b.otHours + b.dtHours
      const riskLevel: LaborPressureItem["riskLevel"] =
        b.dtHours > 0 || b.seventhDayTriggered
          ? "at-limit"
          : b.otHours > 0 || hoursWorked >= 36
            ? "approaching"
            : "normal"

      return {
        id: `lp-nursing-${idx + 1}`,
        staffName: b.staffName,
        role: b.role,
        hoursWorked,
        hoursLimit: 40,
        riskLevel,
        regularHours: b.regularHours,
        otHours: b.otHours,
        dtHours: b.dtHours,
        seventhDayTriggered: b.seventhDayTriggered,
        premiumCost: b.premiumCost,
      }
    })
    .sort((a, b) => (b.dtHours ?? 0) - (a.dtHours ?? 0) || (b.otHours ?? 0) - (a.otHours ?? 0))

  const premiumTotal = breakdowns.reduce((sum, b) => sum + b.premiumCost, 0)
  const topPressureArea =
    premiumTotal > 0 ? `Nursing premium pay +$${Math.round(premiumTotal)}/wk` : "Nursing coverage"

  return { overtimeRiskPct, atRiskStaff, topPressureArea }
}

const oxnardVistaStaffingData: StaffingData = {
  summary: {
    openShifts: 3,
    callOuts: 2,
    overtimeRiskPct: computeOxnardNursingLaborPressure().overtimeRiskPct,
    agencyShifts: 2,
    atRiskAreas: 2,
  },

  aiSignals: [
    "MC evening shift unsafe at current coverage — 2 CNAs needed by 2 PM",
    "2 call-outs unresolved since 11 AM",
    "Agency confirmation overdue — escalate contact",
  ],

  coverageGaps: [
    {
      id: "cg-1",
      area: "Memory Care",
      role: "CNA",
      shift: "Evening 2 PM – 10 PM",
      needed: 8,
      filled: 6,
      severity: "critical",
      status: "unresolved",
      owner: "Sarah Chen",
      nextAction: "Approve overtime or confirm agency placement",
      callOuts: 2,
      callOutNames: ["Sarah Johnson", "Emily Chen"],
      callOutTime: "11:00 AM",
      openSince: "Open 3h",
      impactNote: "Affects 4 high-acuity MC residents",
      aiAction: {
        label: "Approve Overtime",
        description: "Authorize OT for AM-shift CNAs to extend into evening coverage",
      },
    },
    {
      id: "cg-2",
      area: "Memory Care",
      role: "CNA (Agency)",
      shift: "Evening 2 PM – 10 PM",
      needed: 2,
      filled: 0,
      severity: "critical",
      status: "pending-agency",
      owner: "Sarah Chen",
      nextAction: "Escalate agency contact — callback overdue",
      openSince: "Agency pending 2h",
      aiAction: {
        label: "Escalate Agency Request",
        description: "Agency callback overdue — re-contact or try alternate agency",
      },
    },
    {
      id: "cg-3",
      area: "AL Wing",
      role: "RN",
      shift: "Night 10 PM – 6 AM",
      needed: 2,
      filled: 1,
      severity: "medium",
      status: "unresolved",
      owner: "Jennifer Adams RN",
      nextAction: "Contact PRN RN pool for night coverage",
      openSince: "Open 5h",
    },
    {
      id: "cg-4",
      area: "Facility",
      role: "Maintenance Tech",
      shift: "Evening 2 PM – 10 PM",
      needed: 2,
      filled: 1,
      severity: "low",
      status: "unresolved",
      owner: "Mark Davis",
      nextAction: "Assess if evening maintenance can be deferred to morning",
    },
  ],

  laborPressure: {
    overtimeRiskPct: computeOxnardNursingLaborPressure().overtimeRiskPct,
    agencyShifts: 2,
    uncoveredShifts: 3,
    laborTrendVsPlan: 8,
    topPressureArea: computeOxnardNursingLaborPressure().topPressureArea,
    atRiskStaff: computeOxnardNursingLaborPressure().atRiskStaff,
  },

  acuityConcerns: [
    {
      id: "ac-1",
      area: "Memory Care",
      issue: "4 high-acuity residents require 1:3 ratio — currently at 1:4.5 with only 6 CNAs",
      currentRatio: "1:4.5",
      targetRatio: "1:3",
      highAcuityResidents: 4,
      totalResidents: 12,
      severity: "high",
    },
    {
      id: "ac-2",
      area: "AL Wing",
      issue: "1 RN covering 24 AL residents alone — facility policy requires 2 RN minimum for night coverage",
      currentRatio: "1:24",
      targetRatio: "1:12",
      highAcuityResidents: 3,
      totalResidents: 24,
      severity: "medium",
    },
  ],

  shiftHandoff: {
    currentShift: {
      shiftName: "Afternoon Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 6, needed: 6 },
        { id: "s2", role: "CNA", onShift: 8, needed: 10 },
        { id: "s3", role: "Activities", onShift: 2, needed: 2 },
        { id: "s4", role: "Dining", onShift: 4, needed: 4 },
        { id: "s5", role: "Maintenance", onShift: 1, needed: 2 },
      ],
      shortSummary: "Short 3 staff — 2 CNAs, 1 Maintenance",
    },
    nextShiftRisks: [
      "Night shift: AL wing will have only 1 RN for 24 residents",
      "Post-fall PT reassessment for Margaret Thompson not yet scheduled",
    ],
    handoffItems: [
      { id: "hh-1", color: "#EF4444", text: "MC evening shift short 2 CNAs — agency coverage requested but not yet confirmed" },
      { id: "hh-2", color: "#EF4444", text: "2 call-outs (Sarah Johnson CNA, Emily Chen CNA) received at 11 AM — overtime not approved" },
      { id: "hh-3", color: "#F59E0B", text: "Mark Davis (Maintenance) approaching overtime at 38/40 hrs — defer non-urgent work" },
      { id: "hh-4", color: "#F59E0B", text: "AL night RN coverage gap — contact PRN pool before 6 PM" },
      { id: "hh-5", color: "#3B82F6", text: "Post-fall PT reassessment for Margaret Thompson (214-B) not yet scheduled" },
    ],
    preparedBy: "Jennifer Adams, RN (Director of Nursing)",
  },
}

// ---------------------------------------------------------------------------
// Fallback staffing data for non-Oxnard communities
// ---------------------------------------------------------------------------
function createFallbackStaffingData(): StaffingData {
  return {
    summary: {
      openShifts: 1,
      callOuts: 0,
      overtimeRiskPct: 3,
      agencyShifts: 0,
      atRiskAreas: 0,
    },
    aiSignals: [],
    coverageGaps: [
      {
        id: "cg-1",
        area: "General",
        role: "CNA",
        shift: "Evening 2 PM – 10 PM",
        needed: 6,
        filled: 5,
        severity: "low",
        status: "unresolved",
        owner: "Charge Nurse",
        nextAction: "Contact PRN pool for coverage",
      },
    ],
    laborPressure: {
      overtimeRiskPct: 3,
      agencyShifts: 0,
      uncoveredShifts: 1,
      laborTrendVsPlan: 3,
      topPressureArea: "Evening CNAs",
      atRiskStaff: [],
    },
    acuityConcerns: [],
    shiftHandoff: {
      currentShift: {
        shiftName: "Afternoon Shift",
        timeRange: "2:00 PM – 10:00 PM",
        roles: [
          { id: "s1", role: "Nursing (RN/LPN)", onShift: 4, needed: 4 },
          { id: "s2", role: "CNA", onShift: 5, needed: 6 },
          { id: "s3", role: "Activities", onShift: 1, needed: 1 },
          { id: "s4", role: "Dining", onShift: 3, needed: 3 },
          { id: "s5", role: "Maintenance", onShift: 1, needed: 1 },
        ],
        shortSummary: "Short 1 staff — 1 CNA",
      },
      nextShiftRisks: [],
      handoffItems: [
        { id: "hh-1", color: "#50B86B", text: "All morning vitals recorded — no anomalies detected" },
        { id: "hh-2", color: "#3B82F6", text: "1 evening CNA shift open — PRN pool contacted" },
      ],
      preparedBy: "Charge Nurse",
    },
  }
}

// ---------------------------------------------------------------------------
// Public getter
// ---------------------------------------------------------------------------
export function getStaffingData(communityId: string): StaffingData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaStaffingData
  }
  return createFallbackStaffingData()
}
