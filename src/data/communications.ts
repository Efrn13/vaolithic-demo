import { buildOxnardCommunicationsData } from "./oxnard-facility"

export interface CommunicationsThread {
  id: string
  category: "family" | "internal" | "escalation" | "transition"
  subject: string
  participants: string[]
  residentId?: string
  residentName?: string
  room?: string
  urgency: "high" | "medium" | "low"
  status: "needs-response" | "in-progress" | "resolved" | "escalated"
  owner: string
  nextAction: string
  lastMessageTime: string
  lastMessagePreview: string
  channel: "portal" | "phone" | "internal" | "sms" | "email"
  unread?: boolean
}

export interface CommunicationsData {
  summary: {
    needsResponse: number
    escalated: number
    familyThreads: number
    internalThreads: number
    aiDraftsSuggested: number
  }
  threads: CommunicationsThread[]
  aiSuggestions: {
    id: string
    type: "draft" | "summarize" | "flag"
    description: string
    threadId: string
    relatedResident?: string
  }[]
}

const oxnardVistaCommunicationsData = buildOxnardCommunicationsData()

function createFallbackCommunicationsData(): CommunicationsData {
  return {
    summary: {
      needsResponse: 1,
      escalated: 0,
      familyThreads: 2,
      internalThreads: 1,
      aiDraftsSuggested: 1,
    },
    threads: [
      {
        id: "comm-1",
        category: "family",
        subject: "Quarterly care plan update request",
        participants: ["Family Member"],
        urgency: "medium",
        status: "needs-response",
        owner: "Charge Nurse",
        nextAction: "Schedule family meeting",
        lastMessageTime: "Today 10:00 AM",
        lastMessagePreview: "Requesting an update on the quarterly care plan review for my mother.",
        channel: "portal",
        unread: true,
      },
      {
        id: "comm-2",
        category: "family",
        subject: "Visit schedule confirmation",
        participants: ["Family Member"],
        urgency: "low",
        status: "resolved",
        owner: "Front Desk",
        nextAction: "No action needed",
        lastMessageTime: "Yesterday",
        lastMessagePreview: "Confirmed visit for Saturday at 2:00 PM. Thank you!",
        channel: "portal",
        unread: false,
      },
      {
        id: "comm-3",
        category: "internal",
        subject: "Weekly team coordination",
        participants: ["Charge Nurse"],
        urgency: "low",
        status: "in-progress",
        owner: "Charge Nurse",
        nextAction: "Finalize weekly schedule",
        lastMessageTime: "Today 8:00 AM",
        lastMessagePreview: "Morning huddle notes: all wings staffed, no acute concerns.",
        channel: "internal",
        unread: false,
      },
    ],
    aiSuggestions: [
      {
        id: "ai-1",
        type: "draft",
        description: "Draft response to family care plan inquiry",
        threadId: "comm-1",
      },
    ],
  }
}

export function getCommunicationsData(communityId: string): CommunicationsData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaCommunicationsData
  }
  return createFallbackCommunicationsData()
}
