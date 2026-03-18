import { buildOxnardWorklistData } from "./oxnard-facility"
import type { WorkItem, WorklistData } from "@/types/workflows"

const oxnardVistaWorklistData = buildOxnardWorklistData()

function buildSummary(items: WorkItem[]): WorklistData["summary"] {
  return {
    openCount: items.length,
    criticalCount: items.filter((item) => item.priority === "critical").length,
    overdueCount: items.filter((item) => item.status === "overdue").length,
    dueTodayCount: items.filter((item) => item.status === "due-today").length,
    blockedCount: items.filter((item) => item.status === "blocked").length,
    awaitingResponseCount: items.filter((item) => item.status === "awaiting-response").length,
  }
}

function createFallbackWorklistData(): WorklistData {
  const items: WorkItem[] = [
    {
      id: "wl-fallback-1",
      title: "Review new assessment packet",
      description: "One assisted living referral still needs a clinical review before the move-in can be scheduled.",
      type: "assessment",
      priority: "medium",
      status: "due-today",
      department: "Clinical",
      owner: "Charge Nurse",
      dueLabel: "Today",
      link: "/clinical/assessments",
      actionLabel: "Review Assessment",
      residentName: "Pending Referral",
      aiHint: "Packet is already structured for review, so clinical sign-off is the only blocker.",
      tags: ["Admissions", "Assessment"],
      roleViews: ["clinical", "admissions", "executive"],
    },
    {
      id: "wl-fallback-2",
      title: "Close one routine maintenance ticket",
      description: "A plumbing ticket in 105-A is still open and should be closed before the next shift handoff.",
      type: "work-order",
      priority: "low",
      status: "in-progress",
      department: "Operations",
      owner: "Maintenance Tech",
      dueLabel: "This shift",
      link: "/property/maintenance",
      actionLabel: "View Work Orders",
      room: "105-A",
      tags: ["Maintenance"],
      roleViews: ["operations", "executive"],
    },
  ]

  return {
    summary: buildSummary(items),
    aiSignals: [
      "Fallback communities show a light operational queue by design so Oxnard remains the richest demo story.",
    ],
    items,
  }
}

export function getWorklistData(communityId: string): WorklistData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaWorklistData
  }

  return createFallbackWorklistData()
}
