import { getResidents, getResident } from "@/data/residents"
import { getClinicalDashboardData } from "@/data/clinical-dashboard"

export interface ResidentClinicalSignals {
  residentId: string
  acuityLevel: "Low" | "Medium" | "High"
  fallRisk: "Low" | "Moderate" | "High"

  isHighRisk: boolean
  highRiskSeverity?: "critical" | "elevated"
  highRiskTags: string[]

  overdueAssessments: number
  assessmentsDueToday: number
  assessmentsDueSoon: number
  assessmentItems: { residentName: string; room: string; assessmentType: string; dueDate: string; status: string }[]

  openIncidents: number
  incidentItems: { residentName: string; room: string; incidentType: string; status: string; daysOpen: number }[]

  pendingOrders: number
  orderItems: { description: string; residentName: string; urgency: string }[]

  overdueCarePlans: number
  carePlanItems: { residentName: string; room: string; reason: string; dueDate: string }[]

  declineWatchStatus?: "returned" | "declining" | "monitoring"
  declineWatchReason?: string

  familyFollowUpPending: boolean
  familyFollowUpItems: { familyMember: string; residentName: string; room: string; reason: string; timeAgo: string }[]

  documentationRiskItems: { description: string; severity: string; dueDate: string }[]

  priorityFlags: { label: string; severity: "critical" | "warning" | "info" }[]

  openClinicalWorkCount: number
  hasAlertOrEscalation: boolean
  hasFamilyIssue: boolean
  hasRecentEvent: boolean
}

// ---------------------------------------------------------------------------
// Default empty signals for a resident with no clinical data
// ---------------------------------------------------------------------------
function createEmptySignals(residentId: string): ResidentClinicalSignals {
  return {
    residentId,
    acuityLevel: "Low",
    fallRisk: "Low",
    isHighRisk: false,
    highRiskSeverity: undefined,
    highRiskTags: [],
    overdueAssessments: 0,
    assessmentsDueToday: 0,
    assessmentsDueSoon: 0,
    assessmentItems: [],
    openIncidents: 0,
    incidentItems: [],
    pendingOrders: 0,
    orderItems: [],
    overdueCarePlans: 0,
    carePlanItems: [],
    declineWatchStatus: undefined,
    declineWatchReason: undefined,
    familyFollowUpPending: false,
    familyFollowUpItems: [],
    documentationRiskItems: [],
    priorityFlags: [],
    openClinicalWorkCount: 0,
    hasAlertOrEscalation: false,
    hasFamilyIssue: false,
    hasRecentEvent: false,
  }
}

// ---------------------------------------------------------------------------
// Per-resident clinical signals
// ---------------------------------------------------------------------------
export function getResidentClinicalSignals(
  communityId: string,
  residentId: string,
): ResidentClinicalSignals {
  const resident = getResident(communityId, residentId)
  if (!resident) {
    return createEmptySignals(residentId)
  }

  const data = getClinicalDashboardData(communityId)

  // -- Resident-level fields ------------------------------------------------
  const acuityLevel = resident.acuityLevel as ResidentClinicalSignals["acuityLevel"]
  const fallRisk = resident.fallRisk as ResidentClinicalSignals["fallRisk"]

  // -- High Risk ------------------------------------------------------------
  const highRiskEntry = data.highRiskResidents.items.find(
    (item) => item.residentId === residentId,
  )
  const isHighRisk = highRiskEntry !== undefined
  const highRiskSeverity = highRiskEntry?.severity
  const highRiskTags = highRiskEntry?.tags ?? []

  // -- Assessments ----------------------------------------------------------
  const assessmentMatches = data.assessmentsDue.items.filter(
    (item) => item.residentId === residentId,
  )
  const assessmentItems = assessmentMatches.map((item) => ({
    residentName: item.residentName,
    room: item.room,
    assessmentType: item.assessmentType,
    dueDate: item.dueDate,
    status: item.status,
  }))
  const overdueAssessments = assessmentMatches.filter(
    (item) => item.status === "overdue",
  ).length
  const assessmentsDueToday = assessmentMatches.filter(
    (item) => item.status === "due-today",
  ).length
  const assessmentsDueSoon = assessmentMatches.filter(
    (item) => item.status === "due-soon",
  ).length

  // -- Incidents ------------------------------------------------------------
  const incidentMatches = data.incidentFollowUp.items.filter(
    (item) => item.residentId === residentId,
  )
  const incidentItems = incidentMatches.map((item) => ({
    residentName: item.residentName,
    room: item.room,
    incidentType: item.incidentType,
    status: item.status,
    daysOpen: item.daysOpen,
  }))
  const openIncidents = incidentMatches.length

  // -- Physician Orders -----------------------------------------------------
  const orderMatches = data.physicianOrders.items.filter(
    (item) => item.residentId === residentId,
  )
  const orderItems = orderMatches.map((item) => ({
    description: item.description,
    residentName: item.residentName,
    urgency: item.urgency,
  }))
  const pendingOrders = orderMatches.length

  // -- Care Plans -----------------------------------------------------------
  const carePlanMatches = data.carePlans.items.filter(
    (item) => item.residentId === residentId,
  )
  const carePlanItems = carePlanMatches.map((item) => ({
    residentName: item.residentName,
    room: item.room,
    reason: item.reason,
    dueDate: item.dueDate,
  }))
  const overdueCarePlans = carePlanMatches.length

  // -- Decline Watch --------------------------------------------------------
  const declineWatchEntry = data.declineWatch.items.find(
    (item) => item.residentId === residentId,
  )
  const declineWatchStatus = declineWatchEntry?.status
  const declineWatchReason = declineWatchEntry?.reason

  // -- Family Follow-Up -----------------------------------------------------
  const familyMatches = data.familyClinicalFollowUp.items.filter(
    (item) => item.residentId === residentId,
  )
  const familyFollowUpItems = familyMatches.map((item) => ({
    familyMember: item.familyMember,
    residentName: item.residentName,
    room: item.room,
    reason: item.reason,
    timeAgo: item.timeAgo,
  }))
  const familyFollowUpPending = familyMatches.length > 0

  // -- Documentation Risk ---------------------------------------------------
  const docRiskMatches = data.documentationRisk.items.filter(
    (item) => item.residentId === residentId,
  )
  const documentationRiskItems = docRiskMatches.map((item) => ({
    description: item.description,
    severity: item.severity,
    dueDate: item.dueDate,
  }))

  // -- Priority Flags -------------------------------------------------------
  const priorityFlags: ResidentClinicalSignals["priorityFlags"] = []

  const hasFallIncident = incidentMatches.some((item) =>
    item.incidentType.includes("Fall"),
  )
  const hasNonFallIncident = incidentMatches.some(
    (item) => !item.incidentType.includes("Fall"),
  )
  const hasHighUrgencyOrders = orderMatches.some(
    (item) => item.urgency === "high",
  )

  if (hasFallIncident) {
    priorityFlags.push({ label: "Post-Fall Follow-Up", severity: "critical" })
  }
  if (hasNonFallIncident) {
    priorityFlags.push({ label: "Incident Open", severity: "critical" })
  }
  if (declineWatchStatus === "declining") {
    priorityFlags.push({ label: "Decline Watch", severity: "critical" })
  }
  if (overdueAssessments > 0) {
    priorityFlags.push({ label: "Assessment Overdue", severity: "warning" })
  }
  if (overdueCarePlans > 0) {
    priorityFlags.push({ label: "Care Plan Overdue", severity: "warning" })
  }
  if (hasHighUrgencyOrders) {
    priorityFlags.push({ label: "Order Pending", severity: "warning" })
  }
  if (documentationRiskItems.length > 0) {
    priorityFlags.push({ label: "Documentation Risk", severity: "warning" })
  }
  if (declineWatchStatus === "returned") {
    priorityFlags.push({ label: "Post-Hospital", severity: "warning" })
  }
  if (highRiskTags.includes("Med Change")) {
    priorityFlags.push({ label: "Med Change", severity: "warning" })
  }
  if (familyFollowUpPending) {
    priorityFlags.push({ label: "Family Follow-Up", severity: "info" })
  }
  if (highRiskTags.includes("New Admission")) {
    priorityFlags.push({ label: "New Admission", severity: "info" })
  }
  if (declineWatchStatus === "monitoring") {
    priorityFlags.push({ label: "Monitoring", severity: "info" })
  }

  // -- Aggregates -----------------------------------------------------------
  const openClinicalWorkCount =
    overdueAssessments +
    assessmentsDueToday +
    openIncidents +
    pendingOrders +
    overdueCarePlans +
    documentationRiskItems.length

  const hasAlertOrEscalation =
    openIncidents > 0 ||
    overdueAssessments > 0 ||
    declineWatchStatus === "declining"

  const hasFamilyIssue = familyFollowUpPending

  const hasRecentEvent =
    openIncidents > 0 || declineWatchStatus !== undefined

  return {
    residentId,
    acuityLevel,
    fallRisk,
    isHighRisk,
    highRiskSeverity,
    highRiskTags,
    overdueAssessments,
    assessmentsDueToday,
    assessmentsDueSoon,
    assessmentItems,
    openIncidents,
    incidentItems,
    pendingOrders,
    orderItems,
    overdueCarePlans,
    carePlanItems,
    declineWatchStatus,
    declineWatchReason,
    familyFollowUpPending,
    familyFollowUpItems,
    documentationRiskItems,
    priorityFlags,
    openClinicalWorkCount,
    hasAlertOrEscalation,
    hasFamilyIssue,
    hasRecentEvent,
  }
}

// ---------------------------------------------------------------------------
// All residents in a community
// ---------------------------------------------------------------------------
export function getAllResidentClinicalSignals(
  communityId: string,
): Map<string, ResidentClinicalSignals> {
  const allResidents = getResidents(communityId)
  const map = new Map<string, ResidentClinicalSignals>()

  for (const resident of allResidents) {
    map.set(resident.id, getResidentClinicalSignals(communityId, resident.id))
  }

  return map
}
