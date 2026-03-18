import { getBillingData } from "./billing"
import { getCareTrackerData } from "./care-tracker"
import { getCareLevelWatchData } from "./care-level-watch"
import { getClinicalDashboardData } from "./clinical-dashboard"
import { getDashboardData } from "./dashboard"
import { getIncidentCenterData } from "./incidents"
import { getReportsData } from "./reports"
import { getStaffingData } from "./staffing"
import { getWorklistData } from "./worklist"

export type DashboardMode = "overview" | "operations" | "clinical" | "financial"
export type DashboardDateRange = "today" | "7d" | "30d"
export type DashboardDepartment =
  | "all"
  | "clinical"
  | "operations"
  | "financial"
  | "staffing"
  | "admissions"
  | "compliance"

type DashboardTone = "red" | "amber" | "blue" | "green" | "muted"

export interface DashboardDebtWidget {
  id: string
  label: string
  value: number | string
  detail: string
  href: string
  tone: DashboardTone
  departments: DashboardDepartment[]
}

export interface DashboardOverviewPanel {
  id: string
  title: string
  metric: string
  detail: string
  href: string
  tone: DashboardTone
  departments: DashboardDepartment[]
  bullets: string[]
}

export interface DashboardFinancialCard {
  id: string
  title: string
  value: string
  detail: string
  tone: DashboardTone
}

export interface DashboardControlCenterData {
  modeBriefs: Record<DashboardMode, { title: string; description: string }>
  widgets: DashboardDebtWidget[]
  overviewPanels: DashboardOverviewPanel[]
  financial: {
    cards: DashboardFinancialCard[]
    payerMix: {
      name: string
      revenue: number
      count: number
      pct: number
    }[]
    revenueRisks: {
      id: string
      description: string
      amount: number
      category: string
    }[]
    recentRuns: {
      id: string
      name: string
      format: string
      generatedAt: string
      status: string
    }[]
  }
}

export function getDashboardControlCenterData(
  communityId: string,
): DashboardControlCenterData {
  const dashboard = getDashboardData(communityId)
  const clinical = getClinicalDashboardData(communityId)
  const careTracker = getCareTrackerData(communityId)
  const careLevelWatch = getCareLevelWatchData(communityId)
  const incidentCenter = getIncidentCenterData(communityId)
  const billing = getBillingData(communityId)
  const reports = getReportsData(communityId)
  const staffing = getStaffingData(communityId)
  const worklist = getWorklistData(communityId)

  const pastDueForms = clinical.documentationRisk.unsignedOrders + clinical.documentationRisk.missingDocumentation
  const carePlanDebt = clinical.carePlans.overdueReviews
  const unresolvedClinicalAlerts = clinical.highRiskResidents.items.length
  const incompleteServices = careTracker.summary.exceptionCount
  const openIncidents = incidentCenter.summary.openIncidents
  const blockedMoveIns = dashboard.moveInReadiness?.blockedMoveIns ?? 0
  const overdueCompliance = dashboard.complianceRisk?.totalOverdue ?? 0
  const openShifts = staffing.summary.openShifts
  const revenueAtRisk = dashboard.revenueAtRisk?.totalAtRisk ?? billing.summary.revenueAtRisk

  return {
    modeBriefs: {
      overview: {
        title: "Executive Control Center",
        description:
          "Cross-functional pulse across staffing, clinical debt, occupancy, compliance, and revenue protection.",
      },
      operations: {
        title: "Operations Focus",
        description:
          "Staffing, move-in readiness, blockers, family pressure, and cross-department execution from one operator view.",
      },
      clinical: {
        title: "Clinical Focus",
        description:
          "High-risk residents, med watch, documentation debt, incidents, and care follow-up in one clinical control surface.",
      },
      financial: {
        title: "Financial Focus",
        description:
          "Revenue, receivables, payer mix, at-risk dollars, and report-ready financial snapshots grounded in live Oxnard data.",
      },
    },
    widgets: [
      {
        id: "widget-past-due-forms",
        label: "Past Due Forms",
        value: pastDueForms,
        detail: "Unsigned orders + missing chart documentation",
        href: "/clinical",
        tone: pastDueForms > 0 ? "red" : "muted",
        departments: ["all", "clinical", "compliance"],
      },
      {
        id: "widget-care-plans",
        label: "Past Due Care Plans",
        value: carePlanDebt,
        detail: "Care-plan reviews still overdue",
        href: "/clinical/care-plans",
        tone: carePlanDebt > 0 ? "red" : "muted",
        departments: ["all", "clinical"],
      },
      {
        id: "widget-clinical-alerts",
        label: "Clinical Alerts",
        value: unresolvedClinicalAlerts,
        detail: "High-risk residents actively driving attention",
        href: "/clinical",
        tone: unresolvedClinicalAlerts > 0 ? "amber" : "muted",
        departments: ["all", "clinical"],
      },
      {
        id: "widget-services",
        label: "Incomplete Services",
        value: incompleteServices,
        detail: "Late, missed, partial, or pending-review care tasks",
        href: "/clinical/care-tracker",
        tone: incompleteServices > 0 ? "amber" : "muted",
        departments: ["all", "clinical", "operations"],
      },
      {
        id: "widget-incidents",
        label: "Open Incidents",
        value: openIncidents,
        detail: `${incidentCenter.summary.followUpsDue} follow-ups still due`,
        href: "/clinical/incidents",
        tone: openIncidents > 0 ? "red" : "muted",
        departments: ["all", "clinical"],
      },
      {
        id: "widget-open-shifts",
        label: "Open Shifts",
        value: openShifts,
        detail: `${staffing.summary.overtimeRiskPct}% overtime risk`,
        href: "/staff",
        tone: openShifts > 0 ? "red" : "muted",
        departments: ["all", "staffing", "operations"],
      },
      {
        id: "widget-blocked-move-ins",
        label: "Blocked Move-Ins",
        value: blockedMoveIns,
        detail: dashboard.moveInReadiness?.blockedReasons[0]?.reason ?? "No blocked move-ins",
        href: "/referrals",
        tone: blockedMoveIns > 0 ? "amber" : "muted",
        departments: ["all", "admissions", "operations"],
      },
      {
        id: "widget-compliance",
        label: "Compliance Debt",
        value: overdueCompliance,
        detail: dashboard.complianceRisk?.upcomingSurvey
          ? `${dashboard.complianceRisk.upcomingSurvey.type} expected ${dashboard.complianceRisk.upcomingSurvey.expectedDate}`
          : "No survey pressure recorded",
        href: "/compliance",
        tone: overdueCompliance > 0 ? "red" : "muted",
        departments: ["all", "compliance", "operations"],
      },
      {
        id: "widget-revenue-risk",
        label: "Revenue At Risk",
        value: `$${revenueAtRisk.toLocaleString()}`,
        detail:
          careLevelWatch.summary.monthlyRevenuePendingBilling > 0
            ? `$${careLevelWatch.summary.monthlyRevenuePendingBilling.toLocaleString()} pending care-level posting`
            : `${billing.summary.collectionsRate}% collections rate`,
        href: "/billing",
        tone: revenueAtRisk > 0 ? "blue" : "muted",
        departments: ["all", "financial", "admissions"],
      },
    ],
    overviewPanels: [
      {
        id: "panel-operating-pressure",
        title: "Operating Pressure",
        metric: `${worklist.summary.criticalCount} critical items`,
        detail: `${worklist.summary.openCount} active worklist items across the building`,
        href: "/worklist",
        tone: worklist.summary.criticalCount > 0 ? "red" : "muted",
        departments: ["all", "operations", "staffing"],
        bullets: worklist.items
          .filter((item) => item.priority === "critical")
          .slice(0, 3)
          .map((item) => item.title),
      },
      {
        id: "panel-clinical-watch",
        title: "Clinical Watch",
        metric: `${openIncidents} open incidents`,
        detail: `${clinical.assessmentsDue.totalOverdue} overdue assessments and ${carePlanDebt} overdue care plans`,
        href: "/clinical",
        tone: openIncidents > 0 ? "red" : "amber",
        departments: ["all", "clinical"],
        bullets: clinical.highRiskResidents.items.slice(0, 3).map((item) => `${item.name} · ${item.riskReason}`),
      },
      {
        id: "panel-occupancy",
        title: "Occupancy And Move-Ins",
        metric: `${dashboard.occupancy.occupied}/${dashboard.occupancy.total} occupied`,
        detail: dashboard.moveInReadiness?.nextMoveIn
          ? `Next move-in: ${dashboard.moveInReadiness.nextMoveIn.name} on ${dashboard.moveInReadiness.nextMoveIn.date}`
          : "No move-ins scheduled",
        href: "/referrals",
        tone: blockedMoveIns > 0 ? "amber" : "green",
        departments: ["all", "operations", "admissions"],
        bullets: [
          `${dashboard.census.al} AL · ${dashboard.census.mc} MC · ${dashboard.census.il} IL`,
          blockedMoveIns > 0
            ? `${blockedMoveIns} move-in blocked by readiness gaps`
            : "Move-in readiness is clear today",
          dashboard.occupancyForecast.moveIns > 0
            ? `${dashboard.occupancyForecast.moveIns} projected move-ins in forecast window`
            : "No forecasted move-ins",
        ],
      },
      {
        id: "panel-financial",
        title: "Financial Watch",
        metric: `$${billing.summary.monthlyRevenue.toLocaleString()}`,
        detail: `$${billing.summary.outstandingAR.toLocaleString()} AR · $${revenueAtRisk.toLocaleString()} at risk`,
        href: "/billing",
        tone: "blue",
        departments: ["all", "financial"],
        bullets: [
          `${billing.payerMix[0]?.name ?? "Private Pay"} is the largest payer by monthly revenue`,
          `${reports.recentRuns.filter((run) => run.status === "Ready").length} recent report exports are ready`,
          `${careLevelWatch.summary.pendingBillingUpdates} care-level updates still need billing posting`,
        ],
      },
      {
        id: "panel-compliance",
        title: "Compliance Watch",
        metric: `${overdueCompliance} overdue items`,
        detail: dashboard.complianceRisk?.riskLevel
          ? `Current risk level: ${dashboard.complianceRisk.riskLevel}`
          : "No active compliance risk",
        href: "/compliance",
        tone: overdueCompliance > 0 ? "red" : "muted",
        departments: ["all", "compliance"],
        bullets: (dashboard.complianceRisk?.items ?? []).slice(0, 3).map((item) => `${item.title} · due ${item.dueDate}`),
      },
    ],
    financial: {
      cards: [
        {
          id: "financial-mrr",
          title: "Monthly Revenue",
          value: `$${billing.summary.monthlyRevenue.toLocaleString()}`,
          detail: `${dashboard.revenue.trend > 0 ? "+" : ""}${dashboard.revenue.trend}% ${dashboard.revenue.label}`,
          tone: "green",
        },
        {
          id: "financial-collections",
          title: "Collections Rate",
          value: `${billing.summary.collectionsRate}%`,
          detail: `${billing.alerts.length} open billing alerts`,
          tone: "blue",
        },
        {
          id: "financial-ar",
          title: "Outstanding AR",
          value: `$${billing.summary.outstandingAR.toLocaleString()}`,
          detail: `${billing.outstandingAccounts.length} accounts needing review`,
          tone: "amber",
        },
        {
          id: "financial-risk",
          title: "Revenue At Risk",
          value: `$${revenueAtRisk.toLocaleString()}`,
          detail:
            careLevelWatch.summary.monthlyRevenuePendingBilling > 0
              ? `$${careLevelWatch.summary.monthlyRevenuePendingBilling.toLocaleString()} pending care-level posting`
              : careTracker.summary.revenuePendingReview > 0
                ? `$${careTracker.summary.revenuePendingReview} pending service review`
                : "No service revenue pending review",
          tone: "red",
        },
      ],
      payerMix: billing.payerMix.map((entry) => ({
        name: entry.name,
        revenue: entry.monthlyRevenue,
        count: entry.count,
        pct: entry.pct,
      })),
      revenueRisks: [
        ...(dashboard.revenueAtRisk?.items ?? []).map((item) => ({
          id: item.id,
          description: item.description,
          amount: item.amount,
          category: item.category,
        })),
        ...(careLevelWatch.summary.monthlyRevenuePendingBilling > 0
          ? [
              {
                id: "care-level-posting",
                description: `${careLevelWatch.summary.pendingBillingUpdates} care-level updates not yet posted to billing`,
                amount: careLevelWatch.summary.monthlyRevenuePendingBilling,
                category: "care-level-posting",
              },
            ]
          : []),
      ],
      recentRuns: reports.recentRuns.slice(0, 4).map((run) => ({
        id: run.id,
        name: run.name,
        format: run.format,
        generatedAt: run.generatedAt,
        status: run.status,
      })),
    },
  }
}
