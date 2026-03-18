import { buildOxnardDemoStorylinesData } from "./oxnard-facility"

export type DemoStorylineTone = "red" | "amber" | "blue"

export interface DemoStorylineStep {
  id: string
  title: string
  description: string
  href: string
}

export interface DemoStoryline {
  id: string
  title: string
  summary: string
  category: string
  tone: DemoStorylineTone
  focusLabel: string
  impactLabel: string
  outcomeLabel: string
  href: string
  actionLabel: string
  tags: string[]
  steps: DemoStorylineStep[]
}

export interface DemoStorylinesData {
  summary: string
  storylines: DemoStoryline[]
}

const oxnardVistaDemoStorylinesData = buildOxnardDemoStorylinesData()

function createFallbackDemoStorylinesData(): DemoStorylinesData {
  return {
    summary:
      "Fallback communities keep a lightweight guided path so Oxnard remains the richest cross-functional demo.",
    storylines: [
      {
        id: "fallback-story-1",
        title: "Walk one resident issue from alert to action",
        summary:
          "Use the dashboard, worklist, and resident profile together to show how Vaolithic keeps operations and care connected.",
        category: "Guided Tour",
        tone: "blue",
        focusLabel: "Fallback community demo",
        impactLabel: "One connected operating story",
        outcomeLabel: "Shows how alerts turn into concrete next steps",
        href: "/dashboard",
        actionLabel: "Open Dashboard",
        tags: ["Overview", "Worklist", "Resident detail"],
        steps: [
          {
            id: "fallback-step-1",
            title: "Start from the dashboard",
            description: "Use the control center to frame the story before drilling into a module.",
            href: "/dashboard",
          },
          {
            id: "fallback-step-2",
            title: "Move into the worklist",
            description: "Show how the team sees clear actions instead of disconnected alerts.",
            href: "/worklist",
          },
          {
            id: "fallback-step-3",
            title: "Finish on the resident profile",
            description: "Close with resident context so the workflow feels clinically grounded.",
            href: "/residents",
          },
        ],
      },
    ],
  }
}

export function getDemoStorylinesData(communityId: string): DemoStorylinesData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaDemoStorylinesData
  }

  return createFallbackDemoStorylinesData()
}
