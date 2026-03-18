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

// ---------------------------------------------------------------------------
// Oxnard Vista — story-consistent communications data
// ---------------------------------------------------------------------------
const oxnardVistaCommunicationsData: CommunicationsData = {
  summary: {
    needsResponse: 4,
    escalated: 3,
    familyThreads: 5,
    internalThreads: 4,
    aiDraftsSuggested: 5,
  },

  threads: [
    // ── Family Threads ──────────────────────────────────────────────────────
    {
      id: "comm-f1",
      category: "family",
      subject: "Furosemide dosage change — side effects concern",
      participants: ["Linda Garcia"],
      residentId: "r-004",
      residentName: "Robert Garcia",
      room: "305-A",
      urgency: "high",
      status: "needs-response",
      owner: "Jennifer Adams RN",
      nextAction: "Review with Dr. Patel, draft family update",
      lastMessageTime: "Today 10:15 AM",
      lastMessagePreview:
        "I'm concerned about the Furosemide dosage change — can someone explain the side effects and confirm the new schedule?",
      channel: "portal",
      unread: true,
    },
    {
      id: "comm-f2",
      category: "family",
      subject: "Post-fall PT reassessment update request",
      participants: ["James Thompson"],
      residentId: "r-005",
      residentName: "Margaret Thompson",
      room: "214-B",
      urgency: "high",
      status: "needs-response",
      owner: "Jennifer Adams RN",
      nextAction: "Confirm PT schedule, return call to James Thompson",
      lastMessageTime: "Today 8:15 AM",
      lastMessagePreview:
        "Son called at 8:15 AM requesting update on PT reassessment plan following his mother's fall at 2:30 AM.",
      channel: "phone",
      unread: true,
    },
    {
      id: "comm-f3",
      category: "family",
      subject: "Care conference request — increased agitation",
      participants: ["Susan Mitchell"],
      residentId: "r-002",
      residentName: "Harold Mitchell",
      room: "MC-12",
      urgency: "medium",
      status: "in-progress",
      owner: "Maria Santos MSW",
      nextAction: "Finalize conference date with Dr. Nguyen",
      lastMessageTime: "Yesterday 3:30 PM",
      lastMessagePreview:
        "Harold's agitation is getting worse in the evenings. We need to discuss changes to his care plan.",
      channel: "portal",
      unread: false,
    },
    {
      id: "comm-f4",
      category: "family",
      subject: "Move-in orientation follow-up — portal access",
      participants: ["Michael Vance"],
      residentId: "r-001",
      residentName: "Eleanor Vance",
      room: "204-A",
      urgency: "medium",
      status: "in-progress",
      owner: "Maria Santos MSW",
      nextAction: "Send portal credentials, confirm orientation walkthrough",
      lastMessageTime: "Mar 14, 2026",
      lastMessagePreview:
        "Thank you for the orientation packet. A few questions about the family portal access and visiting schedule.",
      channel: "email",
      unread: false,
    },
    {
      id: "comm-f5",
      category: "family",
      subject: "Carbidopa-Levodopa timing update — thank you",
      participants: ["Richard Campbell"],
      residentId: "r-007",
      residentName: "Dorothy Campbell",
      room: "MC-08",
      urgency: "low",
      status: "resolved",
      owner: "Jennifer Adams RN",
      nextAction: "No action needed — resolved",
      lastMessageTime: "Mar 13, 2026",
      lastMessagePreview:
        "Thank you for the update on the Carbidopa-Levodopa timing adjustment. We appreciate the proactive communication.",
      channel: "portal",
      unread: false,
    },

    // ── Internal Threads ────────────────────────────────────────────────────
    {
      id: "comm-i1",
      category: "internal",
      subject: "MC evening shift — 2 CNAs short, coverage needed",
      participants: ["Jennifer Adams RN"],
      urgency: "high",
      status: "escalated",
      owner: "Sarah Chen",
      nextAction: "Approve overtime or confirm agency placement",
      lastMessageTime: "Today 11:00 AM",
      lastMessagePreview:
        "Still 2 CNAs short for evening. Agency callback pending. Need authorization to offer overtime to AM staff.",
      channel: "internal",
      unread: true,
    },
    {
      id: "comm-i2",
      category: "internal",
      subject: "Medication expiry restock — pharmacy coordination",
      participants: ["Lisa Park RN", "Jennifer Adams RN"],
      urgency: "medium",
      status: "in-progress",
      owner: "Lisa Park RN",
      nextAction: "Confirm Lisinopril alternative with Dr. Nguyen",
      lastMessageTime: "Today 9:30 AM",
      lastMessagePreview:
        "Pharmacy confirmed Metformin and Omeprazole shipment for tomorrow AM. Lisinopril on backorder, alternative sourcing.",
      channel: "internal",
      unread: false,
    },
    {
      id: "comm-i3",
      category: "internal",
      subject: "Mitchell family conference scheduling",
      participants: ["Maria Santos MSW"],
      residentId: "r-002",
      residentName: "Harold Mitchell",
      room: "MC-12",
      urgency: "medium",
      status: "needs-response",
      owner: "Maria Santos MSW",
      nextAction: "Confirm Thursday 2 PM slot with all parties",
      lastMessageTime: "Today 8:00 AM",
      lastMessagePreview:
        "Dr. Nguyen available Thursday 2 PM or Friday 10 AM. Susan Mitchell prefers afternoon. Can we confirm?",
      channel: "internal",
      unread: true,
    },
    {
      id: "comm-i4",
      category: "internal",
      subject: "AM rounds summary — 2 orders pending signature",
      participants: ["Dr. Sarah Patel"],
      urgency: "low",
      status: "in-progress",
      owner: "Dr. Sarah Patel",
      nextAction: "Follow up on 2 unsigned orders",
      lastMessageTime: "Today 8:45 AM",
      lastMessagePreview:
        "AL rounds complete. Signed 4 orders. Garcia Furosemide and Washington renal panel still pending my review.",
      channel: "internal",
      unread: false,
    },

    // ── Escalation Threads ──────────────────────────────────────────────────
    {
      id: "comm-e1",
      category: "escalation",
      subject: "Thompson fall — family complaint about notification delay",
      participants: ["James Thompson", "Jennifer Adams RN"],
      residentId: "r-005",
      residentName: "Margaret Thompson",
      room: "214-B",
      urgency: "high",
      status: "escalated",
      owner: "Sarah Chen",
      nextAction: "Review notification protocol, draft response to family",
      lastMessageTime: "Today 7:30 AM",
      lastMessagePreview:
        "James Thompson expressed frustration that he was not called until 6 AM despite the fall occurring at 2:30 AM.",
      channel: "phone",
      unread: true,
    },
    {
      id: "comm-e2",
      category: "escalation",
      subject: "MC staffing — agency callback pending, overtime not approved",
      participants: ["Jennifer Adams RN", "Sarah Chen"],
      urgency: "high",
      status: "needs-response",
      owner: "Sarah Chen",
      nextAction: "Authorize overtime, escalate agency contact",
      lastMessageTime: "Today 11:15 AM",
      lastMessagePreview:
        "Two call-outs confirmed. Agency has not returned call. Overtime offer to AM staff not yet approved.",
      channel: "internal",
      unread: true,
    },
    {
      id: "comm-e3",
      category: "escalation",
      subject: "Garcia medication concern — family follow-up overdue >24h",
      participants: ["Linda Garcia"],
      residentId: "r-004",
      residentName: "Robert Garcia",
      room: "305-A",
      urgency: "medium",
      status: "escalated",
      owner: "Jennifer Adams RN",
      nextAction: "Priority response required today",
      lastMessageTime: "Today 9:00 AM",
      lastMessagePreview:
        "Linda Garcia's portal message about Furosemide was received 26 hours ago. No clinical response sent yet.",
      channel: "portal",
      unread: false,
    },

    // ── Transition Threads ──────────────────────────────────────────────────
    {
      id: "comm-t1",
      category: "transition",
      subject: "Eleanor Vance admission — orientation + portal access",
      participants: ["Michael Vance", "Maria Santos MSW"],
      residentId: "r-001",
      residentName: "Eleanor Vance",
      room: "204-A",
      urgency: "medium",
      status: "in-progress",
      owner: "Maria Santos MSW",
      nextAction: "Confirm portal access, schedule family meeting",
      lastMessageTime: "Mar 15, 2026",
      lastMessagePreview:
        "Orientation packet sent. Family portal access pending IT setup. Initial care plan due Mar 26.",
      channel: "email",
      unread: false,
    },
    {
      id: "comm-t2",
      category: "transition",
      subject: "Robert Garcia hospital return — 30-day follow-up",
      participants: ["Lisa Park RN"],
      residentId: "r-004",
      residentName: "Robert Garcia",
      room: "305-A",
      urgency: "low",
      status: "in-progress",
      owner: "Lisa Park RN",
      nextAction: "Schedule 30-day post-discharge assessment",
      lastMessageTime: "Mar 14, 2026",
      lastMessagePreview:
        "Day 15 post-discharge. 30-day assessment due Mar 17. CBC flagged elevated WBC, monitoring.",
      channel: "internal",
      unread: false,
    },
  ],

  aiSuggestions: [
    {
      id: "ai-1",
      type: "draft",
      description: "Draft follow-up to Garcia family re: Furosemide dosage change confirmation",
      threadId: "comm-f1",
      relatedResident: "Robert Garcia",
    },
    {
      id: "ai-2",
      type: "summarize",
      description: "Summarize MC staffing thread for shift handoff notes",
      threadId: "comm-e2",
    },
    {
      id: "ai-3",
      type: "draft",
      description: "Draft move-in readiness update for Vance family",
      threadId: "comm-f4",
      relatedResident: "Eleanor Vance",
    },
    {
      id: "ai-4",
      type: "flag",
      description: "Thompson complaint thread open >24h without resolution plan",
      threadId: "comm-e1",
      relatedResident: "Margaret Thompson",
    },
    {
      id: "ai-5",
      type: "draft",
      description: "Draft care conference agenda for Mitchell family meeting",
      threadId: "comm-i3",
      relatedResident: "Harold Mitchell",
    },
  ],
}

// ---------------------------------------------------------------------------
// Fallback communications data for non-Oxnard communities
// ---------------------------------------------------------------------------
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

// ---------------------------------------------------------------------------
// Public getter
// ---------------------------------------------------------------------------
export function getCommunicationsData(communityId: string): CommunicationsData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaCommunicationsData
  }
  return createFallbackCommunicationsData()
}
