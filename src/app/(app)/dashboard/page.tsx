"use client"

import { useState } from "react"
import { Activity, Stethoscope } from "lucide-react"
import { cn } from "@/lib/utils"
import { EDHome } from "@/components/dashboard/ed-home"
import { CDHome } from "@/components/dashboard/cd-home"

type ViewMode = "operational" | "clinical"

export default function DashboardPage() {
  const [view, setView] = useState<ViewMode>("operational")

  return (
    <div className="flex flex-col h-full">
      {/* View toggle bar */}
      <div className="flex items-center gap-3 px-6 pt-5 pb-1">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--card)] p-0.5">
          <button
            onClick={() => setView("operational")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all cursor-pointer",
              view === "operational"
                ? "bg-[var(--primary)] text-white shadow-sm"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            )}
          >
            <Activity className="size-3.5" />
            Operational
          </button>
          <button
            onClick={() => setView("clinical")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all cursor-pointer",
              view === "clinical"
                ? "bg-[var(--primary)] text-white shadow-sm"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            )}
          >
            <Stethoscope className="size-3.5" />
            Clinical
          </button>
        </div>
      </div>

      {/* Content */}
      {view === "clinical" ? <CDHome /> : <EDHome />}
    </div>
  )
}
