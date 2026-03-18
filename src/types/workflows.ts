export type WorkItemType =
  | "staffing"
  | "care-service"
  | "assessment"
  | "care-plan"
  | "incident"
  | "order"
  | "family"
  | "move-in"
  | "transition"
  | "work-order"
  | "compliance"
  | "billing"

export type WorkItemPriority = "critical" | "high" | "medium" | "low"

export type WorkItemStatus =
  | "overdue"
  | "due-today"
  | "due-soon"
  | "blocked"
  | "awaiting-response"
  | "in-progress"
  | "scheduled"

export type WorkItemDepartment =
  | "Clinical"
  | "Staffing"
  | "Admissions"
  | "Operations"
  | "Billing"
  | "Compliance"
  | "Communications"

export type WorkItemRoleView =
  | "all"
  | "executive"
  | "clinical"
  | "operations"
  | "billing"
  | "admissions"

export interface WorkItem {
  id: string
  title: string
  description: string
  type: WorkItemType
  priority: WorkItemPriority
  status: WorkItemStatus
  department: WorkItemDepartment
  owner: string
  dueLabel: string
  link: string
  actionLabel?: string
  residentId?: string
  residentName?: string
  room?: string
  aiHint?: string
  impactText?: string
  tags: string[]
  roleViews: WorkItemRoleView[]
}

export interface WorklistSummary {
  openCount: number
  criticalCount: number
  overdueCount: number
  dueTodayCount: number
  blockedCount: number
  awaitingResponseCount: number
}

export interface WorklistData {
  summary: WorklistSummary
  aiSignals: string[]
  items: WorkItem[]
}
