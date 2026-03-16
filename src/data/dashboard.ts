export interface DashboardData {
  occupancy: { occupied: number; total: number }
  revenue: { current: number; trend: number; label: string }
  census: { total: number; il: number; al: number; mc: number; snf: number }
  careLevels: { level: string; count: number }[]
  revenueTrend: { month: string; revenue: number; expenses: number }[]
  alerts: { id: string; type: "warning" | "info" | "critical"; title: string; description: string; time: string }[]
  tasks: { id: string; title: string; assignee: string; priority: "high" | "medium" | "low"; dueDate: string; completed: boolean }[]
  aiInsights: { id: string; title: string; description: string; type: "info" | "warning" | "action" | "success"; actionLabel?: string }[]
  recentAdmissions: { id: string; name: string; unit: string; careLevel: string; date: string }[]
}

export const dashboardData: Record<string, DashboardData> = {
  "tharon-san-diego": {
    occupancy: { occupied: 110, total: 120 },
    revenue: { current: 485000, trend: 3.2, label: "vs last month" },
    census: { total: 110, il: 30, al: 45, mc: 25, snf: 10 },
    careLevels: [
      { level: "IL", count: 30 },
      { level: "AL", count: 45 },
      { level: "MC", count: 25 },
      { level: "SNF", count: 10 },
    ],
    revenueTrend: [
      { month: "Jul", revenue: 450000, expenses: 380000 },
      { month: "Aug", revenue: 462000, expenses: 385000 },
      { month: "Sep", revenue: 458000, expenses: 390000 },
      { month: "Oct", revenue: 470000, expenses: 388000 },
      { month: "Nov", revenue: 478000, expenses: 392000 },
      { month: "Dec", revenue: 485000, expenses: 395000 },
    ],
    alerts: [
      { id: "a1", type: "critical", title: "Fall Incident Report", description: "Room 214 - Margaret Thompson reported a fall at 2:30 AM", time: "35 min ago" },
      { id: "a2", type: "warning", title: "Medication Expiry", description: "3 medications expiring within 7 days in MC wing pharmacy", time: "2 hours ago" },
      { id: "a3", type: "info", title: "State Survey Scheduled", description: "Annual state survey expected within the next 30 days", time: "Today" },
    ],
    tasks: [
      { id: "t1", title: "Complete MDS assessment for R. Garcia", assignee: "Dr. Patel", priority: "high", dueDate: "Today", completed: false },
      { id: "t2", title: "Review quarterly care plans (MC wing)", assignee: "Nurse Lee", priority: "high", dueDate: "Tomorrow", completed: false },
      { id: "t3", title: "Schedule fire drill for January", assignee: "Ops Team", priority: "medium", dueDate: "Jan 15", completed: false },
      { id: "t4", title: "Process December billing statements", assignee: "Finance", priority: "medium", dueDate: "Jan 5", completed: true },
      { id: "t5", title: "Update resident emergency contacts", assignee: "Admin", priority: "low", dueDate: "Jan 20", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Fall Risk Alert", description: "AI detected a 23% increase in fall incidents in MC wing this month. Recommending additional staffing during night shifts (10PM-6AM).", type: "warning", actionLabel: "View Analysis" },
      { id: "ai2", title: "Revenue Optimization", description: "3 IL units could be converted to AL based on waitlist demand. Projected additional revenue: $12,400/month.", type: "action", actionLabel: "See Projection" },
      { id: "ai3", title: "Medication Review Complete", description: "AI flagged 2 potential drug interactions across 8 residents. All have been reviewed and resolved by pharmacy.", type: "success" },
      { id: "ai4", title: "Staffing Prediction", description: "Based on historical patterns, expect 15% higher call-out rate next week. Consider scheduling 2 additional PRN staff.", type: "info", actionLabel: "Adjust Schedule" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Eleanor Vance", unit: "204-A", careLevel: "AL", date: "Dec 28" },
      { id: "r2", name: "Harold Mitchell", unit: "MC-12", careLevel: "MC", date: "Dec 22" },
      { id: "r3", name: "Patricia Wong", unit: "110-B", careLevel: "IL", date: "Dec 18" },
    ],
  },
  "hallmark-bakersfield": {
    occupancy: { occupied: 74, total: 85 },
    revenue: { current: 312000, trend: -1.5, label: "vs last month" },
    census: { total: 74, il: 40, al: 25, mc: 9, snf: 0 },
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
  },
  "sunlit": {
    occupancy: { occupied: 61, total: 64 },
    revenue: { current: 268000, trend: 4.1, label: "vs last month" },
    census: { total: 61, il: 0, al: 52, mc: 9, snf: 0 },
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
  },
  "carrington": {
    occupancy: { occupied: 134, total: 150 },
    revenue: { current: 620000, trend: 1.8, label: "vs last month" },
    census: { total: 134, il: 45, al: 50, mc: 24, snf: 15 },
    careLevels: [
      { level: "IL", count: 45 },
      { level: "AL", count: 50 },
      { level: "MC", count: 24 },
      { level: "SNF", count: 15 },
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
      { id: "a1", type: "warning", title: "SNF Bed Availability", description: "Only 1 SNF bed available. 3 referrals pending placement.", time: "1 hour ago" },
      { id: "a2", type: "info", title: "Largest Staff Team", description: "72 active staff members across all departments.", time: "Today" },
    ],
    tasks: [
      { id: "t1", title: "Coordinate SNF bed assignments", assignee: "Admissions", priority: "high", dueDate: "Today", completed: false },
      { id: "t2", title: "Complete annual performance reviews", assignee: "HR", priority: "medium", dueDate: "Jan 31", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Continuum Transition", description: "AI identified 4 IL residents showing indicators for AL transition within 90 days. Proactive care plan reviews recommended.", type: "action", actionLabel: "Review Residents" },
      { id: "ai2", title: "Cost Per Bed Optimization", description: "SNF wing running 8% above benchmark. Recommend supply chain review for wound care supplies.", type: "info", actionLabel: "View Details" },
    ],
    recentAdmissions: [
      { id: "r1", name: "James Peterson", unit: "SNF-3", careLevel: "SNF", date: "Dec 29" },
      { id: "r2", name: "Linda Nakamura", unit: "AL-42", careLevel: "AL", date: "Dec 25" },
    ],
  },
  "tharon-lompoc": {
    occupancy: { occupied: 56, total: 72 },
    revenue: { current: 224000, trend: -2.3, label: "vs last month" },
    census: { total: 56, il: 0, al: 42, mc: 14, snf: 0 },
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
  },
  "oxnard": {
    occupancy: { occupied: 87, total: 96 },
    revenue: { current: 425000, trend: 2.7, label: "vs last month" },
    census: { total: 87, il: 0, al: 55, mc: 32, snf: 0 },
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
  },
  "lakes-banning": {
    occupancy: { occupied: 45, total: 48 },
    revenue: { current: 198000, trend: 1.2, label: "vs last month" },
    census: { total: 45, il: 0, al: 45, mc: 0, snf: 0 },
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
  },
  "orangewood": {
    occupancy: { occupied: 97, total: 110 },
    revenue: { current: 378000, trend: 2.1, label: "vs last month" },
    census: { total: 97, il: 48, al: 49, mc: 0, snf: 0 },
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
  },
  "pointe-bakersfield": {
    occupancy: { occupied: 77, total: 90 },
    revenue: { current: 298000, trend: 0.5, label: "vs last month" },
    census: { total: 77, il: 0, al: 60, mc: 17, snf: 0 },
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
  },
  "view-senior-living": {
    occupancy: { occupied: 117, total: 130 },
    revenue: { current: 545000, trend: 3.5, label: "vs last month" },
    census: { total: 117, il: 40, al: 45, mc: 20, snf: 12 },
    careLevels: [
      { level: "IL", count: 40 },
      { level: "AL", count: 45 },
      { level: "MC", count: 20 },
      { level: "SNF", count: 12 },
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
      { id: "ai3", title: "Full Continuum Advantage", description: "Internal transitions (IL→AL→MC→SNF) save families $2,400/year on average. Marketing this could increase IL inquiries by 20%.", type: "info" },
    ],
    recentAdmissions: [
      { id: "r1", name: "Charles Bailey", unit: "IL-38", careLevel: "IL", date: "Dec 30" },
      { id: "r2", name: "Margaret Thompson", unit: "MC-15", careLevel: "MC", date: "Dec 22" },
      { id: "r3", name: "Arthur Nguyen", unit: "AL-28", careLevel: "AL", date: "Dec 17" },
    ],
  },
}

export function getDashboardData(communityId: string): DashboardData {
  return dashboardData[communityId] ?? dashboardData["tharon-san-diego"]
}
