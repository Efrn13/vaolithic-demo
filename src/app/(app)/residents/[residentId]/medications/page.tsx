"use client"

import { useParams } from "next/navigation"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import {
  Pill,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Calendar,
} from "lucide-react"

const mockAdministrationHistory = [
  { id: "ah1", medication: "Lisinopril 10mg", time: "Jan 3, 2025 — 8:00 AM", status: "Administered", nurse: "M. Rodriguez, RN" },
  { id: "ah2", medication: "Metformin 500mg", time: "Jan 3, 2025 — 8:00 AM", status: "Administered", nurse: "M. Rodriguez, RN" },
  { id: "ah3", medication: "Metformin 500mg", time: "Jan 2, 2025 — 6:00 PM", status: "Administered", nurse: "K. Lee, LPN" },
  { id: "ah4", medication: "Donepezil 5mg", time: "Jan 2, 2025 — 8:00 PM", status: "Administered", nurse: "K. Lee, LPN" },
  { id: "ah5", medication: "Acetaminophen 500mg (PRN)", time: "Jan 2, 2025 — 2:15 PM", status: "Administered", nurse: "M. Rodriguez, RN" },
]

const histStatusColors: Record<string, string> = {
  Administered: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  Refused: "bg-red-500/15 text-red-700 dark:text-red-400",
  Held: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
}

export default function ResidentMedicationsPage() {
  const params = useParams()
  const { currentCommunity } = useCommunity()
  const resident = getResident(currentCommunity.id, params.residentId as string)

  if (!resident) return null

  const activeMeds = resident.medications.filter(m => m.status === "Active")
  const prnMeds = resident.medications.filter(m => m.status === "PRN")
  const discontinuedMeds = resident.medications.filter(m => m.status === "Discontinued")

  return (
    <div className="space-y-6 p-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <GlassCard className="flex items-center gap-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/10">
            <CheckCircle2 className="size-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Active Medications</p>
            <p className="text-xl font-bold text-foreground">{activeMeds.length}</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-amber-500/10">
            <AlertTriangle className="size-5 text-amber-600" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">PRN Medications</p>
            <p className="text-xl font-bold text-foreground">{prnMeds.length}</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-gray-500/10">
            <XCircle className="size-5 text-gray-500" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Discontinued</p>
            <p className="text-xl font-bold text-foreground">{discontinuedMeds.length}</p>
          </div>
        </GlassCard>
      </div>

      {/* Active Medications Table */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <Pill className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Active Medications</h3>
          <Badge variant="secondary" className="ml-auto text-[0.6rem] h-4">
            {activeMeds.length} active
          </Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/40">
                <th className="pb-2 text-left text-xs font-medium text-muted-foreground">Medication</th>
                <th className="pb-2 text-left text-xs font-medium text-muted-foreground">Dosage</th>
                <th className="pb-2 text-left text-xs font-medium text-muted-foreground">Frequency</th>
                <th className="pb-2 text-left text-xs font-medium text-muted-foreground">Route</th>
                <th className="pb-2 text-left text-xs font-medium text-muted-foreground">Times</th>
                <th className="pb-2 text-left text-xs font-medium text-muted-foreground">Prescriber</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {activeMeds.map((med) => (
                <tr key={med.id} className="group hover:bg-muted/30 transition-colors">
                  <td className="py-2.5 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="size-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span className="text-sm font-medium text-foreground">{med.name}</span>
                    </div>
                  </td>
                  <td className="py-2.5 pr-4 text-sm text-foreground">{med.dosage}</td>
                  <td className="py-2.5 pr-4 text-sm text-muted-foreground">{med.frequency}</td>
                  <td className="py-2.5 pr-4 text-sm text-muted-foreground">{med.route}</td>
                  <td className="py-2.5 pr-4">
                    <div className="flex gap-1">
                      {med.timeSlots.map((t, i) => (
                        <Badge key={i} variant="secondary" className="text-[0.6rem] h-4">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="py-2.5 text-sm text-muted-foreground">{med.prescriber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* PRN Medications */}
      {prnMeds.length > 0 && (
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <Clock className="size-4 text-amber-500" />
            <h3 className="text-sm font-semibold text-foreground">PRN Medications (As Needed)</h3>
          </div>
          <div className="space-y-2">
            {prnMeds.map((med) => (
              <div
                key={med.id}
                className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <div className="size-1.5 shrink-0 rounded-full bg-amber-500" />
                  <div>
                    <span className="text-sm font-medium text-foreground">{med.name}</span>
                    <span className="ml-2 text-xs text-muted-foreground">{med.dosage}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{med.route}</span>
                  <span className="text-border">|</span>
                  <span>{med.prescriber}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Medication Administration History */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <Calendar className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Recent Administration History</h3>
        </div>
        <div className="space-y-2">
          {mockAdministrationHistory.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{entry.medication}</p>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="size-3" />
                  {entry.time}
                  <span className="text-border">|</span>
                  {entry.nurse}
                </div>
              </div>
              <Badge className={`text-[0.6rem] h-4 shrink-0 ml-2 border-0 ${histStatusColors[entry.status] || ""}`}>
                {entry.status}
              </Badge>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
