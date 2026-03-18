import { buildOxnardDashboardData } from "./oxnard-facility"

export interface DashboardData {
  occupancy: { occupied: number; total: number }
  revenue: { current: number; trend: number; label: string }
  census: { total: number; il: number; al: number; mc: number }
  careLevels: { level: string; count: number }[]
  revenueTrend: { month: string; revenue: number; expenses: number }[]
  alerts: { id: string; type: "warning" | "info" | "critical"; title: string; description: string; time: string }[]
  tasks: { id: string; title: string; assignee: string; priority: "high" | "medium" | "low"; dueDate: string; completed: boolean }[]
  aiInsights: { id: string; title: string; description: string; type: "info" | "warning" | "action" | "success"; actionLabel?: string }[]
  recentAdmissions: { id: string; name: string; unit: string; careLevel: string; date: string }[]
  morningBriefing: {
    userName: string
    items: { id: string; icon: "warning" | "clipboard" | "building" | "chart"; text: string }[]
    updatedAgo: string
  }
  overdueItems: { assessments: number; maintenanceRequests: number; carePlanReviews: number }
  readmissionRisk: { total: number; critical: number; moderate: number }
  occupancyForecast: {
    data: { period: string; occupancy: number }[]
    target: number
    moveIns: number
    moveOuts: number
  }
  revenueOpportunities: {
    totalMonthly: number
    opportunities: { id: string; title: string; description: string; amount: number }[]
  }
  shiftHandoff: {
    shiftName: string
    timeRange: string
    date: string
    items: { id: string; color: string; text: string }[]
    preparedBy: string
  }
  staffingSnapshot: {
    shiftName: string
    timeRange: string
    roles: { id: string; role: string; onShift: number; needed: number }[]
    shortSummary: string
  }
  todaySchedule: {
    events: { id: string; time: string; title: string; completed: boolean; isNext?: boolean }[]
  }
  familyEngagement: {
    pendingMessages: number
    visitsToday: number
    satisfactionScore: number
    satisfactionTrend: "up" | "down" | "flat"
    recentMessages: { id: string; from: string; regarding: string; room: string; preview: string; timeAgo: string }[]
  }
  operatingBrief?: {
    items: {
      id: string
      severity: "critical" | "warning" | "info"
      title: string
      detail: string
      suggestedAction: string
      link?: string
      category: "staffing" | "admissions" | "clinical" | "compliance" | "operations" | "family"
    }[]
    updatedAgo: string
  }
  moveInReadiness?: {
    pendingMoveIns: number
    blockedMoveIns: number
    blockedReasons: { id: string; unit: string; reason: string; daysBlocked: number }[]
    nextMoveIn: { name: string; unit: string; date: string } | null
    checklist?: {
      roomReady: boolean
      maintenanceComplete: boolean
      paperworkSigned: boolean
      assessmentComplete: boolean
      pharmacyReady: boolean
      familyOrientation: boolean
    }
  }
  laborPressure?: {
    overtimeRiskPct: number
    agencyShifts: number
    uncoveredShifts: number
    laborTrendVsPlan: number
    topPressureArea: string
  }
  aiNextActions?: {
    items: {
      id: string
      action: string
      reason: string
      impact: string
      link?: string
    }[]
  }
  crossDeptEscalations?: {
    items: {
      id: string
      title: string
      departments: string[]
      daysPending: number
      severity: "high" | "medium"
    }[]
  }
  revenueAtRisk?: {
    totalAtRisk: number
    items: {
      id: string
      description: string
      amount: number
      category: "move-in-delay" | "billing-gap" | "service-pending"
    }[]
  }
  complianceRisk?: {
    totalOverdue: number
    upcomingSurvey: { type: string; expectedDate: string } | null
    riskLevel: "high" | "moderate" | "low"
    items: { id: string; title: string; dueDate: string; status: "overdue" | "due-soon" }[]
  }
  operationsBlockers?: {
    openWorkOrders: number
    criticalWorkOrders: number
    blockedUnits: number
    avgResolutionDays: number
    items: { id: string; unit: string; issue: string; daysPending: number; priority: "critical" | "standard" }[]
  }
  residentEscalations?: {
    items: { id: string; residentName: string; room: string; issue: string; severity: "high" | "medium"; timeAgo: string }[]
  }
  moveOuts?: {
    items: { id: string; name: string; unit: string; careLevel: string; date: string; reason: string }[]
  }
}

export const dashboardData: Record<string, DashboardData> = {
  "oxnard-vista": {
    occupancy: { occupied: 46, total: 50 },
    revenue: { current: 228130, trend: 3.2, label: "vs last month" },
    census: { total: 46, il: 10, al: 24, mc: 12 },
    careLevels: [
      { level: "IL", count: 10 },
      { level: "AL", count: 24 },
      { level: "MC", count: 12 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 215000, expenses: 178000 },
      { month: "Aug", revenue: 218000, expenses: 180000 },
      { month: "Sep", revenue: 220000, expenses: 182000 },
      { month: "Oct", revenue: 223000, expenses: 184000 },
      { month: "Nov", revenue: 225500, expenses: 186000 },
      { month: "Dec", revenue: 228130, expenses: 188000 },
    ],
    alerts: [
      { id: "a1", type: "critical", title: "Fall Incident Report", description: "Room 214-B - Margaret Thompson reported a fall at 2:30 AM", time: "35 min ago" },
      { id: "a2", type: "warning", title: "Medication Expiry", description: "3 medications expiring within 7 days in MC wing pharmacy", time: "2 hours ago" },
      { id: "a3", type: "warning", title: "Care Plan Reviews Overdue", description: "4 quarterly care plan reviews past due — 2 in MC wing", time: "Today" },
    ],
    tasks: [
      { id: "t1", title: "Fill open CNA shift — MC evening coverage", assignee: "Sarah Chen", priority: "high", dueDate: "Today", completed: false },
      { id: "t2", title: "Confirm HVAC repair for 204-B move-in", assignee: "Sarah Chen", priority: "high", dueDate: "Today", completed: false },
      { id: "t3", title: "Respond to Garcia family re: medication concern", assignee: "Sarah Chen", priority: "high", dueDate: "Today", completed: false },
      { id: "t4", title: "Close fall incident report — Room 214-B", assignee: "Sarah Chen", priority: "medium", dueDate: "Tomorrow", completed: false },
      { id: "t5", title: "Clear overdue compliance items before survey window", assignee: "Sarah Chen", priority: "medium", dueDate: "Mar 20", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Fall Risk Alert", description: "AI detected a 23% increase in fall incidents in MC wing this month. Recommending additional staffing during night shifts (10PM-6AM).", type: "warning", actionLabel: "View Analysis" },
      { id: "ai2", title: "Revenue Optimization", description: "3 IL units could be converted to AL based on waitlist demand. Projected additional revenue: $12,400/month.", type: "action", actionLabel: "See Projection" },
      { id: "ai3", title: "Medication Review Complete", description: "AI flagged 2 potential drug interactions across 8 residents. All have been reviewed and resolved by pharmacy.", type: "success" },
      { id: "ai4", title: "Staffing Prediction", description: "Based on historical patterns, expect 15% higher call-out rate next week. Consider scheduling 2 additional PRN staff.", type: "info", actionLabel: "Adjust Schedule" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Eleanor Vance", unit: "204-A", careLevel: "AL", date: "Mar 12" },
      { id: "r2", name: "Harold Mitchell", unit: "MC-12", careLevel: "MC", date: "Mar 8" },
      { id: "r3", name: "Thomas Keller", unit: "IL-09", careLevel: "IL", date: "Mar 3" },
    ],
    morningBriefing: {
      userName: "Sarah",
      items: [
        { id: "mb1", icon: "warning", text: "2 residents flagged for fall risk reassessment in MC wing" },
        { id: "mb2", icon: "clipboard", text: "3 care plan reviews due this week (Thompson, Garcia, Wong)" },
        { id: "mb3", icon: "building", text: "Unit 204-B cleared for new move-in scheduled Thursday" },
        { id: "mb4", icon: "chart", text: "Occupancy trending up — projected to hit 94% by end of month" },
      ],
      updatedAgo: "2 minutes ago",
    },
    overdueItems: { assessments: 3, maintenanceRequests: 2, carePlanReviews: 4 },
    readmissionRisk: { total: 6, critical: 2, moderate: 4 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 92 },
        { period: "30d", occupancy: 94 },
        { period: "60d", occupancy: 95 },
        { period: "90d", occupancy: 96 },
      ],
      target: 95,
      moveIns: 4,
      moveOuts: 3,
    },
    revenueOpportunities: {
      totalMonthly: 18400,
      opportunities: [
        { id: "ro1", title: "IL-to-AL Conversion", description: "3 units eligible for care level upgrade based on waitlist demand", amount: 12400 },
        { id: "ro2", title: "Ancillary Services Bundle", description: "Salon & therapy package upsell for 8 eligible residents", amount: 6000 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 16, 2026",
      items: [
        { id: "sh1", color: "#EF4444", text: "Room 214-B fall incident — Margaret Thompson, vitals stable, family notified" },
        { id: "sh2", color: "#50B86B", text: "New admission Eleanor Vance completed orientation, settled in 204-A" },
        { id: "sh3", color: "#F59E0B", text: "MC wing medication cart audit found 3 near-expiry items flagged for pharmacy" },
        { id: "sh4", color: "#3B82F6", text: "Fire drill completed at 10:15 AM — all wings evacuated in 4 min 22 sec" },
        { id: "sh5", color: "#50B86B", text: "Dr. Patel completed rounds for AL wing, updated 6 care plans" },
      ],
      preparedBy: "Jennifer Adams, RN (Charge Nurse)",
    },
    staffingSnapshot: {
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
    todaySchedule: {
      events: [
        { id: "e1", time: "8:00 AM", title: "Morning standup — all department leads", completed: true },
        { id: "e2", time: "10:00 AM", title: "Dr. Patel rounds — AL wing", completed: true },
        { id: "e3", time: "1:00 PM", title: "Family tour — prospective resident (Suite 204-B)", completed: false, isNext: true },
        { id: "e4", time: "2:30 PM", title: "State surveyor prep meeting", completed: false },
        { id: "e5", time: "4:00 PM", title: "Activities: Movie afternoon — common room", completed: false },
        { id: "e6", time: "6:00 PM", title: "Evening med pass begins", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: 5,
      visitsToday: 2,
      satisfactionScore: 4.7,
      satisfactionTrend: "up",
      recentMessages: [
        { id: "fm1", from: "Linda Garcia", regarding: "Robert Garcia", room: "305-A", preview: "Asking about medication change...", timeAgo: "3 hours ago" },
        { id: "fm2", from: "James Thompson", regarding: "Margaret Thompson", room: "214-B", preview: "Following up on fall incident...", timeAgo: "1 hour ago" },
      ],
    },
    operatingBrief: {
      items: [
        { id: "ob1", severity: "critical", title: "MC wing short 2 CNAs for evening shift", detail: "Evening shift (2 PM–10 PM) has only 6 of 8 required CNAs in the Memory Care wing. Two call-outs received at 11 AM.", suggestedAction: "View Staffing", link: "/staff", category: "staffing" },
        { id: "ob2", severity: "critical", title: "Fall incident — Room 214-B Margaret Thompson", detail: "Resident found on floor at 2:30 AM. Vitals stable, no visible injury. Family notified. Incident report filed.", suggestedAction: "View Resident", link: "/residents/r-005", category: "clinical" },
        { id: "ob3", severity: "warning", title: "3 medications expiring within 7 days in MC pharmacy", detail: "Metformin 500mg (exp Mar 20), Lisinopril 10mg (exp Mar 22), Omeprazole 20mg (exp Mar 21). Affects 5 residents.", suggestedAction: "View Clinical", link: "/clinical", category: "clinical" },
        { id: "ob4", severity: "warning", title: "Move-in for Unit 204-B blocked — maintenance not completed", detail: "HVAC repair in Unit 204-B has been pending for 3 days. George Sullivan move-in scheduled for Mar 19.", suggestedAction: "View Operations", link: "/property", category: "admissions" },
        { id: "ob5", severity: "info", title: "State survey expected within 30 days — 3 items overdue", detail: "Annual state survey anticipated in April 2026. Three compliance items are currently overdue: fire extinguisher inspection, emergency generator test, and dietary audit.", suggestedAction: "View Compliance", link: "/compliance", category: "compliance" },
      ],
      updatedAgo: "2 minutes ago",
    },
    moveInReadiness: {
      pendingMoveIns: 2,
      blockedMoveIns: 1,
      blockedReasons: [
        { id: "br1", unit: "204-B", reason: "HVAC repair not completed", daysBlocked: 3 },
      ],
      nextMoveIn: { name: "George Sullivan", unit: "204-B", date: "Mar 19" },
      checklist: {
        roomReady: false,
        maintenanceComplete: false,
        paperworkSigned: true,
        assessmentComplete: true,
        pharmacyReady: false,
        familyOrientation: false,
      },
    },
    complianceRisk: {
      totalOverdue: 3,
      upcomingSurvey: { type: "Annual State Survey", expectedDate: "Apr 2026" },
      riskLevel: "moderate",
      items: [
        { id: "cr1", title: "Fire extinguisher inspection — Building A", dueDate: "Mar 10", status: "overdue" },
        { id: "cr2", title: "Emergency generator load test", dueDate: "Mar 12", status: "overdue" },
        { id: "cr3", title: "Dietary services sanitation audit", dueDate: "Mar 14", status: "overdue" },
      ],
    },
    operationsBlockers: {
      openWorkOrders: 5,
      criticalWorkOrders: 1,
      blockedUnits: 1,
      avgResolutionDays: 2.4,
      items: [
        { id: "ops1", unit: "204-B", issue: "HVAC compressor replacement", daysPending: 3, priority: "critical" },
        { id: "ops2", unit: "MC Common Area", issue: "Ceiling tile water stain — leak check needed", daysPending: 2, priority: "standard" },
        { id: "ops3", unit: "AL-112", issue: "Bathroom grab bar loose", daysPending: 1, priority: "standard" },
      ],
    },
    residentEscalations: {
      items: [
        { id: "re1", residentName: "Margaret Thompson", room: "214-B", issue: "Fall incident — requires PT reassessment and updated fall prevention plan", severity: "high", timeAgo: "35 min ago" },
        { id: "re2", residentName: "Robert Garcia", room: "305-A", issue: "Family complaint — daughter concerned about medication change communication", severity: "medium", timeAgo: "3 hours ago" },
        { id: "re3", residentName: "Harold Mitchell", room: "MC-12", issue: "Care transition review — increased agitation episodes, may need care level adjustment", severity: "high", timeAgo: "1 day ago" },
      ],
    },
    moveOuts: {
      items: [
        { id: "mo1", name: "Dorothy Reynolds", unit: "AL-106", careLevel: "AL", date: "Mar 22", reason: "Planned discharge" },
        { id: "mo2", name: "Walter Bennett", unit: "AL-118", careLevel: "AL", date: "Mar 28", reason: "Transfer to SNF" },
      ],
    },
    laborPressure: {
      overtimeRiskPct: 8,
      agencyShifts: 2,
      uncoveredShifts: 3,
      laborTrendVsPlan: 8,
      topPressureArea: "MC evening CNAs",
    },
    aiNextActions: {
      items: [
        { id: "na1", action: "Approve agency CNA coverage now", reason: "MC evening shift will be unsafe at 2 PM without 2 additional CNAs", impact: "Prevents care gap and potential incident liability", link: "/staff" },
        { id: "na2", action: "Escalate 204-B HVAC repair before noon", reason: "George Sullivan move-in is Mar 19 — contractor needs 2 business days", impact: "Preserves $5,200/mo MRR and avoids rebooking", link: "/property" },
        { id: "na3", action: "Call Garcia family today", reason: "Medication concern message unanswered for 3 hours — satisfaction risk rising", impact: "Reduces complaint escalation risk and preserves family trust", link: "/communications" },
      ],
    },
    crossDeptEscalations: {
      items: [
        { id: "ce1", title: "204-B move-in blocked by maintenance — admissions waiting", departments: ["Operations", "Admissions"], daysPending: 3, severity: "high" },
        { id: "ce2", title: "Garcia family medication complaint — clinical + family unresolved", departments: ["Clinical", "Family"], daysPending: 0, severity: "high" },
        { id: "ce3", title: "Fall incident follow-up — PT reassessment not scheduled", departments: ["Clinical", "Staffing"], daysPending: 0, severity: "high" },
        { id: "ce4", title: "3 compliance items overdue — survey window open", departments: ["Compliance", "Operations"], daysPending: 6, severity: "medium" },
        { id: "ce5", title: "MC staffing gap creating care risk — no agency approval yet", departments: ["Staffing", "Leadership"], daysPending: 0, severity: "high" },
      ],
    },
    revenueAtRisk: {
      totalAtRisk: 10400,
      items: [
        { id: "rar1", description: "204-B move-in delay — $5,200/mo MRR at risk", amount: 5200, category: "move-in-delay" },
        { id: "rar2", description: "2 care level updates not reflected in billing", amount: 3400, category: "billing-gap" },
        { id: "rar3", description: "Ancillary services package pending signature", amount: 1800, category: "service-pending" },
      ],
    },
  },
  "hallmark-bakersfield": {
    occupancy: { occupied: 74, total: 85 },
    revenue: { current: 312000, trend: -1.5, label: "vs last month" },
    census: { total: 74, il: 40, al: 25, mc: 9 },
    careLevels: [
      { level: "IL", count: 40 },
      { level: "AL", count: 25 },
      { level: "MC", count: 9 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 325000, expenses: 290000 },
      { month: "Aug", revenue: 320000, expenses: 288000 },
      { month: "Sep", revenue: 318000, expenses: 292000 },
      { month: "Oct", revenue: 315000, expenses: 295000 },
      { month: "Nov", revenue: 310000, expenses: 290000 },
      { month: "Dec", revenue: 312000, expenses: 293000 },
    ],
    alerts: [
      { id: "a1", type: "warning", title: "High Staff Turnover", description: "3 CNAs resigned this month. Current ratio below recommended levels.", time: "1 hour ago" },
      { id: "a2", type: "info", title: "New IL Inquiry", description: "5 new inquiries received for Independent Living units", time: "3 hours ago" },
    ],
    tasks: [
      { id: "t1", title: "Post CNA job listings", assignee: "HR", priority: "high", dueDate: "Today", completed: false },
      { id: "t2", title: "Interview 3 LPN candidates", assignee: "DON", priority: "high", dueDate: "Jan 8", completed: false },
      { id: "t3", title: "Complete quarterly P&L review", assignee: "Finance", priority: "medium", dueDate: "Jan 10", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Turnover Risk Analysis", description: "AI predicts 2 additional staff departures in the next 60 days based on engagement patterns. Recommend retention bonuses.", type: "warning", actionLabel: "View Staff Risk" },
      { id: "ai2", title: "Marketing Opportunity", description: "Local competitor closing 15-unit wing. 12 potential referrals identified within 10-mile radius.", type: "action", actionLabel: "View Prospects" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Robert Chen", unit: "IL-34", careLevel: "IL", date: "Dec 30" },
      { id: "r2", name: "Mary Sullivan", unit: "AL-8", careLevel: "AL", date: "Dec 15" },
    ],
    morningBriefing: {
      userName: "James",
      items: [
        { id: "mb1", icon: "warning", text: "CNA staffing below recommended levels — 3 resignations this month" },
        { id: "mb2", icon: "clipboard", text: "5 new IL inquiries need follow-up calls today" },
        { id: "mb3", icon: "building", text: "HVAC maintenance scheduled for Building A commons area" },
        { id: "mb4", icon: "chart", text: "Revenue trend declining — down 1.5% month-over-month" },
      ],
      updatedAgo: "5 minutes ago",
    },
    overdueItems: { assessments: 5, maintenanceRequests: 4, carePlanReviews: 2 },
    readmissionRisk: { total: 8, critical: 3, moderate: 5 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 87 },
        { period: "30d", occupancy: 88 },
        { period: "60d", occupancy: 90 },
        { period: "90d", occupancy: 91 },
      ],
      target: 95,
      moveIns: 3,
      moveOuts: 2,
    },
    revenueOpportunities: {
      totalMonthly: 24200,
      opportunities: [
        { id: "ro1", title: "Competitor Closure Capture", description: "12 prospects from closing competitor within 10-mile radius", amount: 16800 },
        { id: "ro2", title: "Retention Bonus ROI", description: "Staff retention program projected to save $7,400/mo in turnover costs", amount: 7400 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 16, 2026",
      items: [
        { id: "sh1", color: "#EF4444", text: "2 call-outs for evening shift — PRN staff contacted" },
        { id: "sh2", color: "#F59E0B", text: "IL resident Robert Chen reported heating issue in unit IL-34" },
        { id: "sh3", color: "#50B86B", text: "Monthly resident council meeting completed — minutes filed" },
        { id: "sh4", color: "#3B82F6", text: "LPN candidate interviews scheduled for tomorrow 9AM-12PM" },
        { id: "sh5", color: "#50B86B", text: "Medication pass completed for all wings — no incidents" },
      ],
      preparedBy: "Mark Torres, RN (Charge Nurse)",
    },
    staffingSnapshot: {
      shiftName: "Afternoon Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 8, needed: 10 },
        { id: "s2", role: "CNA", onShift: 12, needed: 14 },
        { id: "s3", role: "Activities", onShift: 3, needed: 3 },
        { id: "s4", role: "Dining", onShift: 5, needed: 6 },
        { id: "s5", role: "Maintenance", onShift: 2, needed: 2 },
      ],
      shortSummary: "Short 5 staff — 2 RN/LPN, 2 CNAs, 1 Dining",
    },
    todaySchedule: {
      events: [
        { id: "e1", time: "7:30 AM", title: "Nursing shift change briefing", completed: true },
        { id: "e2", time: "9:00 AM", title: "HR interviews — 3 LPN candidates", completed: true },
        { id: "e3", time: "11:30 AM", title: "Resident council meeting", completed: true },
        { id: "e4", time: "2:00 PM", title: "Staff retention program review", completed: false, isNext: true },
        { id: "e5", time: "4:30 PM", title: "IL wing community social hour", completed: false },
        { id: "e6", time: "6:00 PM", title: "Evening med pass begins", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: 8,
      visitsToday: 3,
      satisfactionScore: 4.2,
      satisfactionTrend: "down",
      recentMessages: [
        { id: "fm1", from: "Sarah Chen", regarding: "Robert Chen", room: "IL-34", preview: "Concerned about heating issue in unit...", timeAgo: "2 hours ago" },
        { id: "fm2", from: "Mike Sullivan", regarding: "Mary Sullivan", room: "AL-8", preview: "Requesting update on care plan review...", timeAgo: "4 hours ago" },
      ],
    },
  },
  "sunlit": {
    occupancy: { occupied: 61, total: 64 },
    revenue: { current: 268000, trend: 4.1, label: "vs last month" },
    census: { total: 61, il: 0, al: 52, mc: 9 },
    careLevels: [
      { level: "AL", count: 52 },
      { level: "MC", count: 9 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 248000, expenses: 198000 },
      { month: "Aug", revenue: 252000, expenses: 200000 },
      { month: "Sep", revenue: 255000, expenses: 202000 },
      { month: "Oct", revenue: 260000, expenses: 205000 },
      { month: "Nov", revenue: 264000, expenses: 208000 },
      { month: "Dec", revenue: 268000, expenses: 210000 },
    ],
    alerts: [
      { id: "a1", type: "info", title: "Resident Satisfaction Survey", description: "Q4 satisfaction score: 4.8/5.0 — highest in portfolio", time: "Today" },
    ],
    tasks: [
      { id: "t1", title: "Plan resident appreciation event", assignee: "Activities", priority: "medium", dueDate: "Jan 15", completed: false },
      { id: "t2", title: "Submit quality award application", assignee: "Admin", priority: "medium", dueDate: "Jan 31", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Best Practice Identified", description: "Sunlit's dining program correlates with 95% satisfaction. AI recommends replicating menu rotation across portfolio.", type: "success", actionLabel: "Share Playbook" },
      { id: "ai2", title: "Waitlist Growing", description: "Current waitlist: 8 prospects. Average wait time: 45 days. Consider expanding AL capacity.", type: "info" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Dorothy Park", unit: "AL-58", careLevel: "AL", date: "Dec 26" },
    ],
    morningBriefing: {
      userName: "Linda",
      items: [
        { id: "mb1", icon: "chart", text: "Q4 satisfaction score hit 4.8/5.0 — highest in portfolio" },
        { id: "mb2", icon: "clipboard", text: "Resident appreciation event planning needs final approval" },
        { id: "mb3", icon: "building", text: "Waitlist at 8 prospects — average 45-day wait time" },
        { id: "mb4", icon: "warning", text: "1 AL resident showing early signs of increased care needs" },
      ],
      updatedAgo: "8 minutes ago",
    },
    overdueItems: { assessments: 1, maintenanceRequests: 0, carePlanReviews: 1 },
    readmissionRisk: { total: 3, critical: 0, moderate: 3 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 95 },
        { period: "30d", occupancy: 95 },
        { period: "60d", occupancy: 97 },
        { period: "90d", occupancy: 98 },
      ],
      target: 95,
      moveIns: 2,
      moveOuts: 1,
    },
    revenueOpportunities: {
      totalMonthly: 8600,
      opportunities: [
        { id: "ro1", title: "Premium Room Upgrade", description: "4 residents eligible for garden-view suite upgrades", amount: 5200 },
        { id: "ro2", title: "Dining Program Licensing", description: "Portfolio-wide adoption of Sunlit menu program", amount: 3400 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 16, 2026",
      items: [
        { id: "sh1", color: "#50B86B", text: "All morning vitals recorded — no anomalies" },
        { id: "sh2", color: "#3B82F6", text: "Garden therapy session completed with 12 participants" },
        { id: "sh3", color: "#50B86B", text: "New admission Dorothy Park settled well, family visited" },
        { id: "sh4", color: "#F59E0B", text: "Dining room dishwasher needs repair — service call placed" },
      ],
      preparedBy: "Amy Richardson, RN (Charge Nurse)",
    },
    staffingSnapshot: {
      shiftName: "Afternoon Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 5, needed: 5 },
        { id: "s2", role: "CNA", onShift: 9, needed: 9 },
        { id: "s3", role: "Activities", onShift: 2, needed: 2 },
        { id: "s4", role: "Dining", onShift: 3, needed: 3 },
        { id: "s5", role: "Maintenance", onShift: 1, needed: 1 },
      ],
      shortSummary: "Fully staffed",
    },
    todaySchedule: {
      events: [
        { id: "e1", time: "8:00 AM", title: "Morning yoga class — garden patio", completed: true },
        { id: "e2", time: "10:00 AM", title: "Garden therapy session", completed: true },
        { id: "e3", time: "12:00 PM", title: "Resident appreciation lunch planning", completed: true },
        { id: "e4", time: "2:00 PM", title: "Art class — watercolors", completed: false, isNext: true },
        { id: "e5", time: "4:00 PM", title: "Afternoon tea social", completed: false },
        { id: "e6", time: "5:30 PM", title: "Quality award application review", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: 2,
      visitsToday: 4,
      satisfactionScore: 4.8,
      satisfactionTrend: "up",
      recentMessages: [
        { id: "fm1", from: "Kevin Park", regarding: "Dorothy Park", room: "AL-58", preview: "Thank you for the wonderful welcome...", timeAgo: "5 hours ago" },
        { id: "fm2", from: "Anne Williams", regarding: "Helen Williams", room: "AL-31", preview: "Loved the garden photos you shared...", timeAgo: "1 day ago" },
      ],
    },
  },
  "carrington": {
    occupancy: { occupied: 134, total: 150 },
    revenue: { current: 620000, trend: 1.8, label: "vs last month" },
    census: { total: 134, il: 45, al: 50, mc: 39 },
    careLevels: [
      { level: "IL", count: 45 },
      { level: "AL", count: 50 },
      { level: "MC", count: 39 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 590000, expenses: 510000 },
      { month: "Aug", revenue: 598000, expenses: 515000 },
      { month: "Sep", revenue: 602000, expenses: 520000 },
      { month: "Oct", revenue: 608000, expenses: 518000 },
      { month: "Nov", revenue: 615000, expenses: 522000 },
      { month: "Dec", revenue: 620000, expenses: 525000 },
    ],
    alerts: [
      { id: "a1", type: "warning", title: "MC Bed Availability", description: "Only 1 MC bed available. 3 referrals pending placement.", time: "1 hour ago" },
      { id: "a2", type: "info", title: "Largest Staff Team", description: "72 active staff members across all departments.", time: "Today" },
    ],
    tasks: [
      { id: "t1", title: "Coordinate MC bed assignments", assignee: "Admissions", priority: "high", dueDate: "Today", completed: false },
      { id: "t2", title: "Complete annual performance reviews", assignee: "HR", priority: "medium", dueDate: "Jan 31", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Continuum Transition", description: "AI identified 4 IL residents showing indicators for AL transition within 90 days. Proactive care plan reviews recommended.", type: "action", actionLabel: "Review Residents" },
      { id: "ai2", title: "Cost Per Bed Optimization", description: "MC wing running 8% above benchmark. Recommend supply chain review for care supplies.", type: "info", actionLabel: "View Details" },
    ],
    recentAdmissions: [
      { id: "r1", name: "James Peterson", unit: "MC-3", careLevel: "MC", date: "Dec 29" },
      { id: "r2", name: "Linda Nakamura", unit: "AL-42", careLevel: "AL", date: "Dec 25" },
    ],
    morningBriefing: {
      userName: "Robert",
      items: [
        { id: "mb1", icon: "warning", text: "Only 1 MC bed available with 3 referrals pending placement" },
        { id: "mb2", icon: "clipboard", text: "4 IL residents showing indicators for AL transition within 90 days" },
        { id: "mb3", icon: "building", text: "Annual performance reviews due for 72 staff members" },
        { id: "mb4", icon: "chart", text: "Largest community in portfolio — cost per bed optimization needed" },
      ],
      updatedAgo: "3 minutes ago",
    },
    overdueItems: { assessments: 7, maintenanceRequests: 5, carePlanReviews: 6 },
    readmissionRisk: { total: 12, critical: 4, moderate: 8 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 89 },
        { period: "30d", occupancy: 91 },
        { period: "60d", occupancy: 93 },
        { period: "90d", occupancy: 94 },
      ],
      target: 95,
      moveIns: 5,
      moveOuts: 2,
    },
    revenueOpportunities: {
      totalMonthly: 32000,
      opportunities: [
        { id: "ro1", title: "MC Supply Chain Review", description: "Running 8% above benchmark — renegotiate care supply contracts", amount: 18500 },
        { id: "ro2", title: "IL-to-AL Transitions", description: "4 proactive transitions would increase monthly per-resident revenue", amount: 13500 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 16, 2026",
      items: [
        { id: "sh1", color: "#EF4444", text: "MC bed assignment urgent — family arriving tomorrow for placement" },
        { id: "sh2", color: "#50B86B", text: "New admission James Peterson settled in MC-3, care plan initiated" },
        { id: "sh3", color: "#F59E0B", text: "IL wing elevator maintenance scheduled 2-4 PM — use east elevator" },
        { id: "sh4", color: "#3B82F6", text: "Staff in-service training on fall prevention completed — 45 attended" },
        { id: "sh5", color: "#50B86B", text: "Pharmacy delivery received and distributed to all wings" },
      ],
      preparedBy: "Diana Morales, RN (Charge Nurse)",
    },
    staffingSnapshot: {
      shiftName: "Afternoon Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 12, needed: 14 },
        { id: "s2", role: "CNA", onShift: 18, needed: 20 },
        { id: "s3", role: "Activities", onShift: 4, needed: 4 },
        { id: "s4", role: "Dining", onShift: 7, needed: 8 },
        { id: "s5", role: "Maintenance", onShift: 3, needed: 3 },
      ],
      shortSummary: "Short 5 staff — 2 RN/LPN, 2 CNAs, 1 Dining",
    },
    todaySchedule: {
      events: [
        { id: "e1", time: "7:00 AM", title: "MC wing morning assessment rounds", completed: true },
        { id: "e2", time: "9:30 AM", title: "Performance review — nursing department", completed: true },
        { id: "e3", time: "11:00 AM", title: "MC bed assignment coordination", completed: true },
        { id: "e4", time: "1:30 PM", title: "IL-to-AL transition family meetings", completed: false, isNext: true },
        { id: "e5", time: "3:00 PM", title: "Staff in-service: fall prevention update", completed: false },
        { id: "e6", time: "5:00 PM", title: "Supply chain review — MC wing", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: 11,
      visitsToday: 5,
      satisfactionScore: 4.4,
      satisfactionTrend: "flat",
      recentMessages: [
        { id: "fm1", from: "Tom Peterson", regarding: "James Peterson", room: "MC-3", preview: "How is dad adjusting to the new wing?...", timeAgo: "1 hour ago" },
        { id: "fm2", from: "Carol Nakamura", regarding: "Linda Nakamura", room: "AL-42", preview: "Can we schedule a care conference?...", timeAgo: "3 hours ago" },
      ],
    },
  },
  "tharon-lompoc": {
    occupancy: { occupied: 56, total: 72 },
    revenue: { current: 224000, trend: -2.3, label: "vs last month" },
    census: { total: 56, il: 0, al: 42, mc: 14 },
    careLevels: [
      { level: "AL", count: 42 },
      { level: "MC", count: 14 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 240000, expenses: 210000 },
      { month: "Aug", revenue: 238000, expenses: 212000 },
      { month: "Sep", revenue: 235000, expenses: 215000 },
      { month: "Oct", revenue: 230000, expenses: 213000 },
      { month: "Nov", revenue: 228000, expenses: 210000 },
      { month: "Dec", revenue: 224000, expenses: 208000 },
    ],
    alerts: [
      { id: "a1", type: "critical", title: "Low Occupancy Alert", description: "Occupancy at 78% — 16 units vacant. Below 85% threshold.", time: "Today" },
      { id: "a2", type: "warning", title: "Marketing Budget Review", description: "Current marketing spend not generating expected lead volume.", time: "Yesterday" },
    ],
    tasks: [
      { id: "t1", title: "Launch local marketing campaign", assignee: "Marketing", priority: "high", dueDate: "Jan 10", completed: false },
      { id: "t2", title: "Schedule community open house", assignee: "Sales", priority: "high", dueDate: "Jan 20", completed: false },
      { id: "t3", title: "Review pricing strategy", assignee: "Finance", priority: "medium", dueDate: "Jan 15", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Occupancy Recovery Plan", description: "AI generated a 90-day occupancy recovery plan targeting 85% by Q2. Key lever: physician referral outreach in Lompoc Valley.", type: "action", actionLabel: "View Plan" },
      { id: "ai2", title: "Competitive Analysis", description: "Nearest competitor raised rates 5%. Window to capture price-sensitive prospects with promotional rates.", type: "info", actionLabel: "See Analysis" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Frank Torres", unit: "AL-28", careLevel: "AL", date: "Dec 20" },
    ],
    morningBriefing: {
      userName: "Patricia",
      items: [
        { id: "mb1", icon: "warning", text: "Occupancy at 78% — 16 units vacant, below 85% threshold" },
        { id: "mb2", icon: "chart", text: "Marketing spend not generating expected lead volume" },
        { id: "mb3", icon: "building", text: "Community open house scheduled for January 20th" },
        { id: "mb4", icon: "clipboard", text: "Competitive analysis shows nearest competitor raised rates 5%" },
      ],
      updatedAgo: "12 minutes ago",
    },
    overdueItems: { assessments: 2, maintenanceRequests: 6, carePlanReviews: 3 },
    readmissionRisk: { total: 5, critical: 1, moderate: 4 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 78 },
        { period: "30d", occupancy: 80 },
        { period: "60d", occupancy: 83 },
        { period: "90d", occupancy: 85 },
      ],
      target: 95,
      moveIns: 3,
      moveOuts: 1,
    },
    revenueOpportunities: {
      totalMonthly: 42000,
      opportunities: [
        { id: "ro1", title: "Occupancy Recovery Plan", description: "AI-generated 90-day plan targeting 85% via physician referral outreach", amount: 28000 },
        { id: "ro2", title: "Promotional Rate Strategy", description: "Capture price-sensitive prospects from competitor rate increase", amount: 14000 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 16, 2026",
      items: [
        { id: "sh1", color: "#F59E0B", text: "Tour scheduled at 2 PM for prospective AL resident and family" },
        { id: "sh2", color: "#50B86B", text: "All morning medications administered without issues" },
        { id: "sh3", color: "#3B82F6", text: "Marketing team delivered new brochures to front desk" },
        { id: "sh4", color: "#EF4444", text: "Plumbing issue in AL-22 bathroom — work order submitted" },
      ],
      preparedBy: "Rosa Hernandez, LVN (Charge Nurse)",
    },
    staffingSnapshot: {
      shiftName: "Afternoon Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 5, needed: 6 },
        { id: "s2", role: "CNA", onShift: 7, needed: 8 },
        { id: "s3", role: "Activities", onShift: 2, needed: 2 },
        { id: "s4", role: "Dining", onShift: 3, needed: 4 },
        { id: "s5", role: "Maintenance", onShift: 1, needed: 2 },
      ],
      shortSummary: "Short 4 staff — 1 RN/LPN, 1 CNA, 1 Dining, 1 Maintenance",
    },
    todaySchedule: {
      events: [
        { id: "e1", time: "8:00 AM", title: "Marketing strategy review", completed: true },
        { id: "e2", time: "10:00 AM", title: "Open house preparation walkthrough", completed: true },
        { id: "e3", time: "12:00 PM", title: "Pricing strategy meeting with finance", completed: false, isNext: true },
        { id: "e4", time: "2:00 PM", title: "Prospective resident tour — AL wing", completed: false },
        { id: "e5", time: "3:30 PM", title: "Local physician outreach calls", completed: false },
        { id: "e6", time: "5:00 PM", title: "Community brochure review", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: 3,
      visitsToday: 1,
      satisfactionScore: 4.3,
      satisfactionTrend: "flat",
      recentMessages: [
        { id: "fm1", from: "Maria Torres", regarding: "Frank Torres", room: "AL-28", preview: "Is the open house event family-friendly?...", timeAgo: "6 hours ago" },
        { id: "fm2", from: "David Ortiz", regarding: "Rosa Ortiz", room: "MC-7", preview: "Requesting photos from activity day...", timeAgo: "1 day ago" },
      ],
    },
  },
  "oxnard": {
    occupancy: { occupied: 87, total: 96 },
    revenue: { current: 425000, trend: 2.7, label: "vs last month" },
    census: { total: 87, il: 0, al: 55, mc: 32 },
    careLevels: [
      { level: "AL", count: 55 },
      { level: "MC", count: 32 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 398000, expenses: 330000 },
      { month: "Aug", revenue: 405000, expenses: 335000 },
      { month: "Sep", revenue: 410000, expenses: 338000 },
      { month: "Oct", revenue: 415000, expenses: 340000 },
      { month: "Nov", revenue: 420000, expenses: 342000 },
      { month: "Dec", revenue: 425000, expenses: 345000 },
    ],
    alerts: [
      { id: "a1", type: "info", title: "Highest Revenue Per Unit", description: "Revenue per occupied unit: $4,885/month — portfolio leader", time: "Today" },
    ],
    tasks: [
      { id: "t1", title: "Review MC activity program", assignee: "Activities", priority: "medium", dueDate: "Jan 12", completed: false },
      { id: "t2", title: "Update resident billing rates", assignee: "Finance", priority: "medium", dueDate: "Jan 5", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Premium Pricing Validated", description: "Revenue per unit exceeds portfolio average by 22%. Quality metrics support premium positioning.", type: "success" },
      { id: "ai2", title: "MC Expansion Opportunity", description: "Waitlist for MC beds: 5 prospects. Average conversion time: 30 days. Consider AL-to-MC conversion for 4 units.", type: "action", actionLabel: "View Proposal" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Rose Martinez", unit: "MC-28", careLevel: "MC", date: "Dec 27" },
      { id: "r2", name: "William Tanaka", unit: "AL-41", careLevel: "AL", date: "Dec 21" },
    ],
    morningBriefing: {
      userName: "Michael",
      items: [
        { id: "mb1", icon: "chart", text: "Revenue per occupied unit $4,885/mo — portfolio leader" },
        { id: "mb2", icon: "building", text: "MC waitlist at 5 prospects, consider AL-to-MC conversion for 4 units" },
        { id: "mb3", icon: "clipboard", text: "Activity program review for MC wing due this week" },
        { id: "mb4", icon: "warning", text: "2 MC residents need updated behavioral assessments" },
      ],
      updatedAgo: "6 minutes ago",
    },
    overdueItems: { assessments: 4, maintenanceRequests: 1, carePlanReviews: 2 },
    readmissionRisk: { total: 9, critical: 3, moderate: 6 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 91 },
        { period: "30d", occupancy: 92 },
        { period: "60d", occupancy: 94 },
        { period: "90d", occupancy: 95 },
      ],
      target: 95,
      moveIns: 3,
      moveOuts: 1,
    },
    revenueOpportunities: {
      totalMonthly: 21600,
      opportunities: [
        { id: "ro1", title: "MC Expansion", description: "Convert 4 AL units to MC — waitlist demand supports premium pricing", amount: 15200 },
        { id: "ro2", title: "Premium Positioning", description: "Quality metrics validate 5% rate increase across AL wing", amount: 6400 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 16, 2026",
      items: [
        { id: "sh1", color: "#50B86B", text: "New MC admission Rose Martinez completed intake assessment" },
        { id: "sh2", color: "#F59E0B", text: "MC sunroom AC unit running warm — maintenance notified" },
        { id: "sh3", color: "#3B82F6", text: "Music therapy session in MC — 18 residents participated" },
        { id: "sh4", color: "#50B86B", text: "All AM vitals recorded, 2 residents flagged for physician follow-up" },
        { id: "sh5", color: "#EF4444", text: "MC resident elopement drill — all doors secured in 90 seconds" },
      ],
      preparedBy: "Kevin Nguyen, RN (Charge Nurse)",
    },
    staffingSnapshot: {
      shiftName: "Afternoon Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 8, needed: 8 },
        { id: "s2", role: "CNA", onShift: 13, needed: 14 },
        { id: "s3", role: "Activities", onShift: 3, needed: 3 },
        { id: "s4", role: "Dining", onShift: 5, needed: 5 },
        { id: "s5", role: "Maintenance", onShift: 2, needed: 2 },
      ],
      shortSummary: "Short 1 staff — 1 CNA",
    },
    todaySchedule: {
      events: [
        { id: "e1", time: "8:00 AM", title: "MC behavioral assessment reviews", completed: true },
        { id: "e2", time: "10:30 AM", title: "Music therapy session — MC wing", completed: true },
        { id: "e3", time: "12:00 PM", title: "AL wing billing rate review", completed: true },
        { id: "e4", time: "2:00 PM", title: "MC elopement drill", completed: false, isNext: true },
        { id: "e5", time: "3:30 PM", title: "AL-to-MC conversion proposal review", completed: false },
        { id: "e6", time: "5:00 PM", title: "Physician follow-up calls", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: 4,
      visitsToday: 3,
      satisfactionScore: 4.6,
      satisfactionTrend: "up",
      recentMessages: [
        { id: "fm1", from: "Carlos Martinez", regarding: "Rose Martinez", room: "MC-28", preview: "How is mom settling into the new room?...", timeAgo: "2 hours ago" },
        { id: "fm2", from: "Yuki Tanaka", regarding: "William Tanaka", room: "AL-41", preview: "Dad mentioned he enjoyed the music...", timeAgo: "5 hours ago" },
      ],
    },
  },
  "lakes-banning": {
    occupancy: { occupied: 45, total: 48 },
    revenue: { current: 198000, trend: 1.2, label: "vs last month" },
    census: { total: 45, il: 0, al: 45, mc: 0 },
    careLevels: [
      { level: "AL", count: 45 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 188000, expenses: 152000 },
      { month: "Aug", revenue: 190000, expenses: 155000 },
      { month: "Sep", revenue: 192000, expenses: 154000 },
      { month: "Oct", revenue: 194000, expenses: 156000 },
      { month: "Nov", revenue: 196000, expenses: 158000 },
      { month: "Dec", revenue: 198000, expenses: 160000 },
    ],
    alerts: [
      { id: "a1", type: "info", title: "Boutique Community", description: "Maintaining strong personal touch with 94% occupancy and high satisfaction.", time: "Today" },
    ],
    tasks: [
      { id: "t1", title: "Organize monthly family dinner", assignee: "Activities", priority: "medium", dueDate: "Jan 18", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Personal Care Excellence", description: "Resident-to-staff ratio is portfolio best at 5:1. Satisfaction scores consistently above 4.5/5.", type: "success" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Betty Adams", unit: "AL-44", careLevel: "AL", date: "Dec 24" },
    ],
    morningBriefing: {
      userName: "Susan",
      items: [
        { id: "mb1", icon: "chart", text: "Best resident-to-staff ratio in portfolio at 5:1" },
        { id: "mb2", icon: "clipboard", text: "Monthly family dinner planning underway for January 18th" },
        { id: "mb3", icon: "building", text: "Only 3 beds available — boutique capacity nearly full" },
        { id: "mb4", icon: "warning", text: "Annual fire inspection due next week" },
      ],
      updatedAgo: "15 minutes ago",
    },
    overdueItems: { assessments: 0, maintenanceRequests: 1, carePlanReviews: 1 },
    readmissionRisk: { total: 2, critical: 0, moderate: 2 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 94 },
        { period: "30d", occupancy: 94 },
        { period: "60d", occupancy: 96 },
        { period: "90d", occupancy: 96 },
      ],
      target: 95,
      moveIns: 1,
      moveOuts: 0,
    },
    revenueOpportunities: {
      totalMonthly: 5800,
      opportunities: [
        { id: "ro1", title: "Concierge Care Package", description: "Premium personal care add-on for 6 interested residents", amount: 3600 },
        { id: "ro2", title: "Family Event Sponsorships", description: "Local businesses interested in sponsoring monthly family dinners", amount: 2200 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 16, 2026",
      items: [
        { id: "sh1", color: "#50B86B", text: "All residents attended breakfast — new menu items well received" },
        { id: "sh2", color: "#3B82F6", text: "Yoga class completed with 8 residents" },
        { id: "sh3", color: "#F59E0B", text: "Garden irrigation system needs seasonal adjustment" },
        { id: "sh4", color: "#50B86B", text: "Betty Adams family visit went well — positive feedback shared" },
      ],
      preparedBy: "Lisa Chen, LVN (Charge Nurse)",
    },
    staffingSnapshot: {
      shiftName: "Afternoon Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 4, needed: 4 },
        { id: "s2", role: "CNA", onShift: 6, needed: 6 },
        { id: "s3", role: "Activities", onShift: 1, needed: 1 },
        { id: "s4", role: "Dining", onShift: 3, needed: 3 },
        { id: "s5", role: "Maintenance", onShift: 1, needed: 1 },
      ],
      shortSummary: "Fully staffed",
    },
    todaySchedule: {
      events: [
        { id: "e1", time: "8:30 AM", title: "Morning stretching class", completed: true },
        { id: "e2", time: "10:00 AM", title: "Yoga class — 8 residents", completed: true },
        { id: "e3", time: "11:30 AM", title: "Family dinner planning meeting", completed: true },
        { id: "e4", time: "2:00 PM", title: "Gardening club — herb planting", completed: false, isNext: true },
        { id: "e5", time: "4:00 PM", title: "Fire inspection walkthrough prep", completed: false },
        { id: "e6", time: "5:30 PM", title: "Sunset social — patio", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: 1,
      visitsToday: 3,
      satisfactionScore: 4.9,
      satisfactionTrend: "up",
      recentMessages: [
        { id: "fm1", from: "Rachel Adams", regarding: "Betty Adams", room: "AL-44", preview: "Mom loved the new breakfast menu!...", timeAgo: "8 hours ago" },
        { id: "fm2", from: "Tom Baker", regarding: "Joan Baker", room: "AL-12", preview: "Can we arrange a birthday celebration?...", timeAgo: "1 day ago" },
      ],
    },
  },
  "orangewood": {
    occupancy: { occupied: 97, total: 110 },
    revenue: { current: 378000, trend: 2.1, label: "vs last month" },
    census: { total: 97, il: 48, al: 49, mc: 0 },
    careLevels: [
      { level: "IL", count: 48 },
      { level: "AL", count: 49 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 358000, expenses: 302000 },
      { month: "Aug", revenue: 362000, expenses: 305000 },
      { month: "Sep", revenue: 365000, expenses: 308000 },
      { month: "Oct", revenue: 370000, expenses: 310000 },
      { month: "Nov", revenue: 374000, expenses: 312000 },
      { month: "Dec", revenue: 378000, expenses: 315000 },
    ],
    alerts: [
      { id: "a1", type: "info", title: "Youngest Demographic", description: "Average resident age: 72. Strong demand for active lifestyle programming.", time: "Today" },
    ],
    tasks: [
      { id: "t1", title: "Launch fitness center renovation", assignee: "Facilities", priority: "high", dueDate: "Jan 15", completed: false },
      { id: "t2", title: "Plan tech education workshop", assignee: "Activities", priority: "medium", dueDate: "Jan 22", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Activity Engagement", description: "Residents under 75 attend 3.2x more activities. AI recommends expanding evening social events and tech workshops.", type: "action", actionLabel: "View Suggestions" },
      { id: "ai2", title: "IL-to-AL Transition Readiness", description: "2 IL residents showing early indicators for increased care needs within 6 months. Recommend proactive family meetings.", type: "info" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Thomas Wright", unit: "IL-22", careLevel: "IL", date: "Dec 29" },
      { id: "r2", name: "Susan Kim", unit: "AL-35", careLevel: "AL", date: "Dec 19" },
    ],
    morningBriefing: {
      userName: "David",
      items: [
        { id: "mb1", icon: "building", text: "Fitness center renovation kick-off meeting at 10 AM" },
        { id: "mb2", icon: "clipboard", text: "2 IL residents showing early indicators for increased care needs" },
        { id: "mb3", icon: "chart", text: "Average resident age 72 — strongest demand for active lifestyle programs" },
        { id: "mb4", icon: "warning", text: "Evening social event calendar needs finalization for February" },
      ],
      updatedAgo: "4 minutes ago",
    },
    overdueItems: { assessments: 3, maintenanceRequests: 3, carePlanReviews: 2 },
    readmissionRisk: { total: 5, critical: 1, moderate: 4 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 88 },
        { period: "30d", occupancy: 90 },
        { period: "60d", occupancy: 92 },
        { period: "90d", occupancy: 93 },
      ],
      target: 95,
      moveIns: 4,
      moveOuts: 2,
    },
    revenueOpportunities: {
      totalMonthly: 15200,
      opportunities: [
        { id: "ro1", title: "Tech Workshop Series", description: "Monetize tech education program — 15 external seniors signed up", amount: 8400 },
        { id: "ro2", title: "Proactive Family Meetings", description: "Early IL-to-AL transition conversations to prevent move-outs", amount: 6800 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 16, 2026",
      items: [
        { id: "sh1", color: "#3B82F6", text: "Fitness center contractor arrived at 8 AM — demo begins tomorrow" },
        { id: "sh2", color: "#50B86B", text: "Morning tai chi class had record attendance — 22 residents" },
        { id: "sh3", color: "#F59E0B", text: "IL unit 22 reported slow drain — plumber scheduled for 3 PM" },
        { id: "sh4", color: "#50B86B", text: "New admission Thomas Wright orientation completed" },
        { id: "sh5", color: "#EF4444", text: "AL resident Susan Kim mild fever — physician notified" },
      ],
      preparedBy: "Carlos Ramirez, RN (Charge Nurse)",
    },
    staffingSnapshot: {
      shiftName: "Afternoon Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 9, needed: 10 },
        { id: "s2", role: "CNA", onShift: 14, needed: 15 },
        { id: "s3", role: "Activities", onShift: 3, needed: 4 },
        { id: "s4", role: "Dining", onShift: 6, needed: 6 },
        { id: "s5", role: "Maintenance", onShift: 2, needed: 3 },
      ],
      shortSummary: "Short 4 staff — 1 RN/LPN, 1 CNA, 1 Activities, 1 Maintenance",
    },
    todaySchedule: {
      events: [
        { id: "e1", time: "8:00 AM", title: "Fitness center contractor check-in", completed: true },
        { id: "e2", time: "9:30 AM", title: "Morning tai chi — record 22 residents", completed: true },
        { id: "e3", time: "11:00 AM", title: "Tech workshop planning — tablet basics", completed: true },
        { id: "e4", time: "1:00 PM", title: "New admission orientation — Thomas Wright", completed: false, isNext: true },
        { id: "e5", time: "3:00 PM", title: "IL-to-AL transition family meetings", completed: false },
        { id: "e6", time: "5:00 PM", title: "Evening social — trivia night prep", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: 6,
      visitsToday: 4,
      satisfactionScore: 4.5,
      satisfactionTrend: "up",
      recentMessages: [
        { id: "fm1", from: "Peter Wright", regarding: "Thomas Wright", room: "IL-22", preview: "Dad is excited about the fitness center...", timeAgo: "1 hour ago" },
        { id: "fm2", from: "Jenny Kim", regarding: "Susan Kim", room: "AL-35", preview: "How is the fever? Any update from doctor?...", timeAgo: "3 hours ago" },
      ],
    },
  },
  "pointe-bakersfield": {
    occupancy: { occupied: 77, total: 90 },
    revenue: { current: 298000, trend: 0.5, label: "vs last month" },
    census: { total: 77, il: 0, al: 60, mc: 17 },
    careLevels: [
      { level: "AL", count: 60 },
      { level: "MC", count: 17 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 290000, expenses: 255000 },
      { month: "Aug", revenue: 292000, expenses: 258000 },
      { month: "Sep", revenue: 294000, expenses: 260000 },
      { month: "Oct", revenue: 295000, expenses: 258000 },
      { month: "Nov", revenue: 296000, expenses: 262000 },
      { month: "Dec", revenue: 298000, expenses: 260000 },
    ],
    alerts: [
      { id: "a1", type: "warning", title: "Maintenance Backlog", description: "12 open work orders. Average resolution time: 4.2 days (above 3-day target).", time: "2 hours ago" },
      { id: "a2", type: "info", title: "HVAC Inspection Due", description: "Annual HVAC inspection for building B due by month end.", time: "Today" },
    ],
    tasks: [
      { id: "t1", title: "Clear maintenance backlog", assignee: "Maintenance", priority: "high", dueDate: "Jan 10", completed: false },
      { id: "t2", title: "Schedule HVAC contractor", assignee: "Facilities", priority: "medium", dueDate: "Jan 25", completed: false },
      { id: "t3", title: "Repaint common area hallways", assignee: "Maintenance", priority: "low", dueDate: "Feb 1", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Maintenance Optimization", description: "AI analyzed work order patterns: 40% are HVAC-related. Recommend preventive maintenance schedule to reduce reactive calls by 30%.", type: "action", actionLabel: "See Schedule" },
      { id: "ai2", title: "Vendor Cost Analysis", description: "Current plumbing vendor 18% above market. AI identified 3 qualified alternatives with better pricing.", type: "info", actionLabel: "Compare Vendors" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Gloria Sanchez", unit: "AL-55", careLevel: "AL", date: "Dec 23" },
    ],
    morningBriefing: {
      userName: "Angela",
      items: [
        { id: "mb1", icon: "warning", text: "12 open work orders — average resolution 4.2 days (above 3-day target)" },
        { id: "mb2", icon: "building", text: "Annual HVAC inspection for Building B due by month end" },
        { id: "mb3", icon: "clipboard", text: "Plumbing vendor 18% above market — 3 alternatives identified" },
        { id: "mb4", icon: "chart", text: "40% of work orders are HVAC-related — preventive schedule recommended" },
      ],
      updatedAgo: "7 minutes ago",
    },
    overdueItems: { assessments: 2, maintenanceRequests: 8, carePlanReviews: 3 },
    readmissionRisk: { total: 7, critical: 2, moderate: 5 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 86 },
        { period: "30d", occupancy: 87 },
        { period: "60d", occupancy: 89 },
        { period: "90d", occupancy: 91 },
      ],
      target: 95,
      moveIns: 2,
      moveOuts: 1,
    },
    revenueOpportunities: {
      totalMonthly: 19800,
      opportunities: [
        { id: "ro1", title: "Vendor Renegotiation", description: "Switch plumbing vendor to save 18% on annual maintenance contract", amount: 11200 },
        { id: "ro2", title: "Preventive HVAC Program", description: "Reduce reactive calls by 30% with scheduled maintenance", amount: 8600 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 16, 2026",
      items: [
        { id: "sh1", color: "#EF4444", text: "Building B hallway light fixture sparking — electrician called" },
        { id: "sh2", color: "#F59E0B", text: "5 pending work orders prioritized for afternoon maintenance crew" },
        { id: "sh3", color: "#50B86B", text: "Morning medication pass completed — all wings clear" },
        { id: "sh4", color: "#3B82F6", text: "HVAC contractor confirmed inspection date: January 22" },
        { id: "sh5", color: "#50B86B", text: "Common area hallway painting started — east corridor first" },
      ],
      preparedBy: "Janet Williams, RN (Charge Nurse)",
    },
    staffingSnapshot: {
      shiftName: "Afternoon Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 7, needed: 8 },
        { id: "s2", role: "CNA", onShift: 10, needed: 12 },
        { id: "s3", role: "Activities", onShift: 2, needed: 2 },
        { id: "s4", role: "Dining", onShift: 4, needed: 5 },
        { id: "s5", role: "Maintenance", onShift: 3, needed: 3 },
      ],
      shortSummary: "Short 4 staff — 1 RN/LPN, 2 CNAs, 1 Dining",
    },
    todaySchedule: {
      events: [
        { id: "e1", time: "7:30 AM", title: "Maintenance backlog triage", completed: true },
        { id: "e2", time: "9:00 AM", title: "Building B light fixture emergency repair", completed: true },
        { id: "e3", time: "11:00 AM", title: "HVAC contractor pre-inspection call", completed: true },
        { id: "e4", time: "1:30 PM", title: "Common area painting — east corridor", completed: false, isNext: true },
        { id: "e5", time: "3:00 PM", title: "Vendor comparison review — plumbing", completed: false },
        { id: "e6", time: "5:00 PM", title: "Evening maintenance crew handoff", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: 4,
      visitsToday: 2,
      satisfactionScore: 4.1,
      satisfactionTrend: "down",
      recentMessages: [
        { id: "fm1", from: "Ana Sanchez", regarding: "Gloria Sanchez", room: "AL-55", preview: "The hallway still smells like paint...", timeAgo: "2 hours ago" },
        { id: "fm2", from: "Robert Lee", regarding: "Helen Lee", room: "MC-8", preview: "Is the AC fixed in the common room?...", timeAgo: "5 hours ago" },
      ],
    },
  },
  "view-senior-living": {
    occupancy: { occupied: 117, total: 130 },
    revenue: { current: 545000, trend: 3.5, label: "vs last month" },
    census: { total: 117, il: 40, al: 45, mc: 32 },
    careLevels: [
      { level: "IL", count: 40 },
      { level: "AL", count: 45 },
      { level: "MC", count: 32 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 510000, expenses: 440000 },
      { month: "Aug", revenue: 518000, expenses: 445000 },
      { month: "Sep", revenue: 525000, expenses: 448000 },
      { month: "Oct", revenue: 530000, expenses: 450000 },
      { month: "Nov", revenue: 538000, expenses: 452000 },
      { month: "Dec", revenue: 545000, expenses: 455000 },
    ],
    alerts: [
      { id: "a1", type: "info", title: "Portfolio Brand Leader", description: "Highest brand recognition score in portfolio: 82% local awareness.", time: "Today" },
      { id: "a2", type: "warning", title: "MC Wing Census Drop", description: "MC occupancy decreased from 85% to 77% over past 60 days.", time: "Yesterday" },
    ],
    tasks: [
      { id: "t1", title: "MC marketing outreach campaign", assignee: "Marketing", priority: "high", dueDate: "Jan 8", completed: false },
      { id: "t2", title: "Physician referral lunch events", assignee: "Sales", priority: "medium", dueDate: "Jan 15", completed: false },
      { id: "t3", title: "Q4 portfolio report preparation", assignee: "Finance", priority: "medium", dueDate: "Jan 20", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Brand Leverage Strategy", description: "View's brand recognition is 2x portfolio average. AI recommends using View as anchor brand for cross-referrals to Carrington and Orangewood.", type: "action", actionLabel: "View Strategy" },
      { id: "ai2", title: "MC Census Recovery", description: "AI analyzed discharge patterns: 60% of MC move-outs are to hospice. Recommend earlier hospice partnerships to extend length of stay.", type: "warning", actionLabel: "See Analysis" },
      { id: "ai3", title: "Full Continuum Advantage", description: "Internal transitions (IL→AL→MC) save families $2,400/year on average. Marketing this could increase IL inquiries by 20%.", type: "info" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Charles Bailey", unit: "IL-38", careLevel: "IL", date: "Dec 30" },
      { id: "r2", name: "Margaret Thompson", unit: "MC-15", careLevel: "MC", date: "Dec 22" },
      { id: "r3", name: "Arthur Nguyen", unit: "AL-28", careLevel: "AL", date: "Dec 17" },
    ],
    morningBriefing: {
      userName: "Sarah",
      items: [
        { id: "mb1", icon: "chart", text: "Brand recognition 82% locally — 2x portfolio average" },
        { id: "mb2", icon: "warning", text: "MC occupancy dropped from 85% to 77% over past 60 days" },
        { id: "mb3", icon: "clipboard", text: "Q4 portfolio report preparation due by January 20th" },
        { id: "mb4", icon: "building", text: "Internal IL→AL→MC transitions save families $2,400/year on average" },
      ],
      updatedAgo: "1 minute ago",
    },
    overdueItems: { assessments: 4, maintenanceRequests: 2, carePlanReviews: 5 },
    readmissionRisk: { total: 10, critical: 3, moderate: 7 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 90 },
        { period: "30d", occupancy: 91 },
        { period: "60d", occupancy: 93 },
        { period: "90d", occupancy: 94 },
      ],
      target: 95,
      moveIns: 4,
      moveOuts: 2,
    },
    revenueOpportunities: {
      totalMonthly: 28400,
      opportunities: [
        { id: "ro1", title: "Cross-Referral Program", description: "Leverage brand recognition for referrals to Carrington and Orangewood", amount: 16800 },
        { id: "ro2", title: "Hospice Partnership", description: "Earlier hospice partnerships to extend MC length of stay by 45 days", amount: 11600 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 16, 2026",
      items: [
        { id: "sh1", color: "#EF4444", text: "MC resident Margaret Thompson episode — PRN medication administered" },
        { id: "sh2", color: "#50B86B", text: "New IL admission Charles Bailey completed all intake paperwork" },
        { id: "sh3", color: "#3B82F6", text: "Marketing team launched MC outreach campaign — digital ads live" },
        { id: "sh4", color: "#F59E0B", text: "Physician referral lunch event confirmed for January 15" },
        { id: "sh5", color: "#50B86B", text: "Ocean view lounge deep cleaned and restaged for tours" },
      ],
      preparedBy: "Michelle Park, RN (Charge Nurse)",
    },
    staffingSnapshot: {
      shiftName: "Afternoon Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 10, needed: 12 },
        { id: "s2", role: "CNA", onShift: 16, needed: 18 },
        { id: "s3", role: "Activities", onShift: 4, needed: 4 },
        { id: "s4", role: "Dining", onShift: 6, needed: 7 },
        { id: "s5", role: "Maintenance", onShift: 2, needed: 2 },
      ],
      shortSummary: "Short 5 staff — 2 RN/LPN, 2 CNAs, 1 Dining",
    },
    todaySchedule: {
      events: [
        { id: "e1", time: "8:00 AM", title: "MC marketing campaign launch review", completed: true },
        { id: "e2", time: "10:00 AM", title: "New IL admission — Charles Bailey intake", completed: true },
        { id: "e3", time: "11:30 AM", title: "Ocean view lounge restaging for tours", completed: true },
        { id: "e4", time: "1:00 PM", title: "Physician referral lunch prep", completed: false, isNext: true },
        { id: "e5", time: "3:00 PM", title: "Cross-referral strategy meeting", completed: false },
        { id: "e6", time: "5:00 PM", title: "Q4 portfolio report draft review", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: 7,
      visitsToday: 4,
      satisfactionScore: 4.6,
      satisfactionTrend: "up",
      recentMessages: [
        { id: "fm1", from: "Karen Bailey", regarding: "Charles Bailey", room: "IL-38", preview: "Dad says the ocean view is beautiful...", timeAgo: "30 minutes ago" },
        { id: "fm2", from: "Steve Thompson", regarding: "Margaret Thompson", room: "MC-15", preview: "Any updates on mom's episode yesterday?...", timeAgo: "2 hours ago" },
      ],
    },
  },
}

function createFallbackEDData(): Pick<DashboardData, "operatingBrief" | "moveInReadiness" | "complianceRisk" | "operationsBlockers" | "residentEscalations" | "moveOuts" | "laborPressure" | "aiNextActions" | "crossDeptEscalations" | "revenueAtRisk"> {
  return {
    operatingBrief: {
      items: [
        { id: "ob1", severity: "warning", title: "Staffing gap on evening shift", detail: "1 CNA position unfilled for tonight", suggestedAction: "View Staffing", link: "/staff", category: "staffing" },
        { id: "ob2", severity: "info", title: "2 care plan reviews due this week", detail: "Routine quarterly reviews", suggestedAction: "View Clinical", link: "/clinical", category: "clinical" },
        { id: "ob3", severity: "info", title: "Monthly fire drill pending", detail: "Due by end of week", suggestedAction: "View Compliance", link: "/compliance", category: "compliance" },
      ],
      updatedAgo: "5 minutes ago",
    },
    moveInReadiness: {
      pendingMoveIns: 1,
      blockedMoveIns: 0,
      blockedReasons: [],
      nextMoveIn: { name: "Pending Resident", unit: "TBD", date: "Mar 22" },
      checklist: {
        roomReady: true,
        maintenanceComplete: true,
        paperworkSigned: true,
        assessmentComplete: false,
        pharmacyReady: true,
        familyOrientation: false,
      },
    },
    complianceRisk: {
      totalOverdue: 1,
      upcomingSurvey: null,
      riskLevel: "low",
      items: [
        { id: "cr1", title: "Fire extinguisher inspection", dueDate: "Mar 18", status: "due-soon" },
      ],
    },
    operationsBlockers: {
      openWorkOrders: 3,
      criticalWorkOrders: 0,
      blockedUnits: 0,
      avgResolutionDays: 1.8,
      items: [
        { id: "ops1", unit: "Common Area", issue: "Light fixture replacement", daysPending: 2, priority: "standard" },
      ],
    },
    residentEscalations: {
      items: [
        { id: "re1", residentName: "Pending Review", room: "---", issue: "Quarterly assessment follow-up", severity: "medium", timeAgo: "1 day ago" },
      ],
    },
    moveOuts: {
      items: [],
    },
    laborPressure: {
      overtimeRiskPct: 3,
      agencyShifts: 0,
      uncoveredShifts: 1,
      laborTrendVsPlan: 3,
      topPressureArea: "Evening CNAs",
    },
    aiNextActions: {
      items: [
        { id: "na1", action: "Fill open evening CNA shift", reason: "1 position uncovered tonight — may need PRN coverage", impact: "Prevents care gap on evening shift", link: "/staff" },
        { id: "na2", action: "Complete pending care plan reviews", reason: "2 quarterly reviews due this week", impact: "Maintains compliance and care documentation", link: "/clinical" },
        { id: "na3", action: "Schedule fire drill before Friday", reason: "Monthly drill pending — compliance window closing", impact: "Avoids compliance deficiency", link: "/compliance" },
      ],
    },
    crossDeptEscalations: {
      items: [
        { id: "ce1", title: "Evening CNA gap — no coverage confirmed", departments: ["Staffing", "Clinical"], daysPending: 0, severity: "medium" },
      ],
    },
    revenueAtRisk: {
      totalAtRisk: 4200,
      items: [
        { id: "rar1", description: "Move-in assessment delay — occupancy start pushed", amount: 4200, category: "move-in-delay" },
      ],
    },
  }
}

dashboardData["oxnard-vista"] = buildOxnardDashboardData()

export function getDashboardData(communityId: string): DashboardData {
  if (communityId === "oxnard-vista") {
    return buildOxnardDashboardData()
  }
  const base = dashboardData[communityId] ?? dashboardData["oxnard-vista"]
  // If the community has ED-specific fields, return as-is; otherwise merge fallback
  if ("operatingBrief" in base) return base
  return { ...base, ...createFallbackEDData() }
}
