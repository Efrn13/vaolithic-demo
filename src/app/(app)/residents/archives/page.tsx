"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  Archive,
  ArrowRight,
  Clock3,
  FileStack,
  History,
  Search,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import {
  getArchivesData,
  type ArchiveStatus,
} from "@/data/archives"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ArchiveFilter = "All" | ArchiveStatus

function statusBadgeClasses(status: ArchiveStatus) {
  switch (status) {
    case "Transferred":
      return "bg-blue-500/10 text-blue-600 dark:text-blue-400"
    case "Hospital Hold":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400"
    case "Deceased":
      return "bg-gray-500/10 text-gray-700 dark:text-gray-300"
    case "Discharged":
    default:
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
  }
}

function statusDot(status: ArchiveStatus) {
  switch (status) {
    case "Transferred":
      return "bg-blue-500"
    case "Hospital Hold":
      return "bg-amber-500"
    case "Deceased":
      return "bg-gray-500"
    case "Discharged":
    default:
      return "bg-emerald-500"
  }
}

function fmtCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)
}

function SummaryChip({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ElementType
  value: number | string
  label: string
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-2.5 py-1 text-[0.7rem] leading-none">
      <Icon className="size-3 text-[var(--muted-foreground)]" />
      <span className="font-semibold tabular-nums text-[var(--foreground)]">{value}</span>
      <span className="text-[var(--muted-foreground)]">{label}</span>
    </span>
  )
}

export default function ResidentArchivesPage() {
  const { currentCommunity } = useCommunity()
  const data = getArchivesData(currentCommunity.id)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState<ArchiveFilter>("All")

  const filterOptions: ArchiveFilter[] = [
    "All",
    "Discharged",
    "Transferred",
    "Hospital Hold",
    "Deceased",
  ]

  const filteredItems = useMemo(() => {
    return data.items.filter((item) => {
      const matchesFilter =
        activeFilter === "All" || item.archiveStatus === activeFilter

      const haystack = [
        item.residentName,
        item.room,
        item.archiveReason,
        item.dischargeDestination,
      ]
        .join(" ")
        .toLowerCase()

      const matchesSearch =
        searchQuery.trim() === "" ||
        haystack.includes(searchQuery.trim().toLowerCase())

      return matchesFilter && matchesSearch
    })
  }, [activeFilter, data.items, searchQuery])

  function getFilterCount(filter: ArchiveFilter) {
    if (filter === "All") return data.items.length
    return data.items.filter((item) => item.archiveStatus === filter).length
  }

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Resident Archives"
        description={`${currentCommunity.name} historical chart and discharge record access`}
      >
        <Link
          href="/residents"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <ArrowRight className="mr-1.5 size-3.5 rotate-180" />
          Active Roster
        </Link>
      </PageHeader>

      <div className="flex flex-wrap gap-2">
        <SummaryChip icon={Archive} value={data.summary.archivedCount} label="archived records" />
        <SummaryChip icon={Clock3} value={data.summary.recentDischarges} label="last 30 days" />
        <SummaryChip icon={History} value={data.summary.hospitalHoldCount} label="hospital holds" />
        <SummaryChip icon={FileStack} value={data.summary.documentCount} label="linked documents" />
      </div>

      <div className="flex items-start gap-2 rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2">
        <Archive className="mt-0.5 size-3.5 shrink-0 text-blue-500" />
        <p className="text-xs leading-relaxed text-[var(--foreground)]">
          {data.aiSignals.join(" · ")}
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <Input
            type="text"
            placeholder="Search archived residents, rooms, or reasons..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                activeFilter === filter
                  ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                  : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              )}
            >
              {filter}
              <span className="ml-1 opacity-70">{getFilterCount(filter)}</span>
            </button>
          ))}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <GlassCard className="!p-8 text-center">
          <Archive className="mx-auto size-8 text-[var(--muted-foreground)]/50" />
          <p className="mt-3 text-sm text-[var(--muted-foreground)]">
            No archived residents match the current search or filter.
          </p>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredItems.map((item) => (
            <GlassCard key={item.id} className="!p-4 space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                      {item.residentName}
                    </h2>
                    <span className="text-xs text-[var(--muted-foreground)]">
                      {item.room} · {item.careLevel}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[0.65rem] font-medium",
                        statusBadgeClasses(item.archiveStatus)
                      )}
                    >
                      <span className={cn("size-1.5 rounded-full", statusDot(item.archiveStatus))} />
                      {item.archiveStatus}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    Archived {item.archiveDate} · owner {item.archiveOwner}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    {item.lengthOfStayDays} days
                  </p>
                  <p className="text-[0.7rem] text-[var(--muted-foreground)]">
                    rate was {fmtCurrency(item.monthlyRate)}/mo
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                  Archive Reason
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--foreground)]">
                  {item.archiveReason}
                </p>
                <p className="mt-2 text-xs text-[var(--muted-foreground)]">
                  Destination: {item.dischargeDestination}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-2">
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                    Timeline
                  </p>
                  {item.timeline.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-[var(--border)]/40 px-3 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs font-medium text-[var(--foreground)]">
                          {entry.title}
                        </p>
                        <span className="text-[0.65rem] text-[var(--muted-foreground)]">
                          {entry.date}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-5 text-[var(--muted-foreground)]">
                        {entry.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                      Record Completeness
                    </p>
                    <div className="mt-2 space-y-2">
                      {item.documents.map((document) => (
                        <div
                          key={document.id}
                          className="rounded-xl border border-[var(--border)]/40 px-3 py-2.5"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-xs font-medium text-[var(--foreground)]">
                              {document.label}
                            </p>
                            <Badge variant="secondary" className="h-5 text-[0.6rem]">
                              {document.status}
                            </Badge>
                          </div>
                          <p className="mt-1 text-[0.65rem] text-[var(--muted-foreground)]">
                            Updated {document.updatedAt}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--border)]/40 bg-[var(--muted)]/10 p-3">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                      Follow-Up
                    </p>
                    <p className="mt-2 text-xs leading-5 text-[var(--foreground)]">
                      {item.followUpStatus}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-[var(--muted-foreground)]">
                      {item.clinicalSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-[0.6rem]">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  )
}
