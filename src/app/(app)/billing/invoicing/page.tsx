"use client"

import { useState } from "react"
import { useCommunity } from "@/providers/community-provider"
import { PageHeader } from "@/components/shared/page-header"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Plus,
  ArrowRight,
} from "lucide-react"

/* ── Mock Data ────────────────────────────────────────────── */

type InvoiceStatus = "Paid" | "Sent" | "Draft" | "Overdue"

interface Invoice {
  id: string
  resident: string
  amount: number
  issueDate: string
  dueDate: string
  status: InvoiceStatus
  payer: string
}

const invoices: Invoice[] = [
  { id: "INV-2026-301", resident: "Edward Kim", amount: 5_100, issueDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", status: "Paid", payer: "Private Pay" },
  { id: "INV-2026-302", resident: "Eleanor Vance", amount: 5_200, issueDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", status: "Paid", payer: "Private Pay" },
  { id: "INV-2026-303", resident: "Virginia Delgado", amount: 5_100, issueDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", status: "Paid", payer: "Private Pay" },
  { id: "INV-2026-304", resident: "Robert Garcia", amount: 5_800, issueDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", status: "Sent", payer: "Medicare" },
  { id: "INV-2026-305", resident: "Donald Washington", amount: 6_200, issueDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", status: "Sent", payer: "Medicaid" },
  { id: "INV-2026-306", resident: "Dorothy Campbell", amount: 7_500, issueDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", status: "Paid", payer: "Private Pay" },
  { id: "INV-2026-307", resident: "Harold Mitchell", amount: 7_800, issueDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", status: "Sent", payer: "LTC Insurance" },
  { id: "INV-2026-308", resident: "Margaret Thompson", amount: 5_400, issueDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", status: "Paid", payer: "LTC Insurance" },
  { id: "INV-2026-309", resident: "Frances Kowalski", amount: 8_200, issueDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", status: "Overdue", payer: "Medicare" },
  { id: "INV-2026-310", resident: "Arthur Johansson", amount: 8_200, issueDate: "Mar 1, 2026", dueDate: "Mar 15, 2026", status: "Overdue", payer: "Private Pay" },
]

const filters: ("All" | InvoiceStatus)[] = ["All", "Draft", "Sent", "Paid", "Overdue"]

/* ── Helpers ──────────────────────────────────────────────── */

function fmtCurrency(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

function statusBadgeClass(status: InvoiceStatus) {
  switch (status) {
    case "Paid":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    case "Sent":
      return "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]"
    case "Draft":
      return "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400"
    case "Overdue":
      return "bg-red-500/10 text-red-600 dark:text-red-400"
  }
}

/* ── Page ─────────────────────────────────────────────────── */

export default function InvoicingPage() {
  const { currentCommunity } = useCommunity()
  const [activeFilter, setActiveFilter] = useState<"All" | InvoiceStatus>("All")

  const filtered = activeFilter === "All" ? invoices : invoices.filter((i) => i.status === activeFilter)

  const totalBilled = invoices.reduce((s, i) => s + i.amount, 0)
  const totalPaid = invoices.filter((i) => i.status === "Paid").reduce((s, i) => s + i.amount, 0)
  const outstanding = totalBilled - totalPaid

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <PageHeader
        title="Invoicing"
        description={`Generate and manage invoices for ${currentCommunity.name}`}
      >
        <Button size="sm" className="gap-1.5">
          <Plus className="size-3.5" />
          Generate Invoice
        </Button>
      </PageHeader>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {filters.map((f) => (
          <Button
            key={f}
            variant={activeFilter === f ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter(f)}
            className="text-xs"
          >
            {f}
            {f !== "All" && (
              <Badge variant="secondary" className="ml-1.5 text-[0.6rem] h-4 px-1.5">
                {invoices.filter((i) => i.status === f).length}
              </Badge>
            )}
          </Button>
        ))}
      </div>

      {/* Invoice Table */}
      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Invoice #</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Resident</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Amount</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Issue Date</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Due Date</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Payer</th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filtered.map((inv) => (
                <tr key={inv.id} className="transition-colors hover:bg-muted/30">
                  <td className="py-3 font-mono text-xs text-primary font-medium">{inv.id}</td>
                  <td className="py-3 font-medium text-foreground">{inv.resident}</td>
                  <td className="py-3 text-right font-mono text-foreground">{fmtCurrency(inv.amount)}</td>
                  <td className="py-3 text-muted-foreground">{inv.issueDate}</td>
                  <td className="py-3 text-muted-foreground">{inv.dueDate}</td>
                  <td className="py-3">
                    <Badge variant="secondary" className={statusBadgeClass(inv.status)}>
                      {inv.status}
                    </Badge>
                  </td>
                  <td className="py-3 text-muted-foreground">{inv.payer}</td>
                  <td className="py-3 text-right">
                    <Button variant="ghost" size="xs" className="gap-1 text-primary">
                      View <ArrowRight className="size-3" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Summary Footer */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Total Billed</p>
          <p className="mt-1 text-xl font-bold font-mono text-foreground">{fmtCurrency(totalBilled)}</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Total Paid</p>
          <p className="mt-1 text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">{fmtCurrency(totalPaid)}</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Outstanding</p>
          <p className="mt-1 text-xl font-bold font-mono text-amber-600 dark:text-amber-400">{fmtCurrency(outstanding)}</p>
        </GlassCard>
      </div>
    </div>
  )
}
