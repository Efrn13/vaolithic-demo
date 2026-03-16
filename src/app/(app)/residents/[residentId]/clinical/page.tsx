"use client"

import { useParams } from "next/navigation"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import {
  Stethoscope,
  Heart,
  Thermometer,
  Wind,
  Weight,
  Activity,
  ClipboardList,
  FileCheck,
  Calendar,
  AlertCircle,
} from "lucide-react"

const mockAssessments = [
  { id: "a1", name: "MDS 3.0 Quarterly Assessment", date: "2024-12-15", status: "Completed", assessor: "Dr. Sarah Patel" },
  { id: "a2", name: "Fall Risk Assessment (Morse)", date: "2024-12-01", status: "Completed", assessor: "Nurse Lee" },
  { id: "a3", name: "Cognitive Assessment (MMSE)", date: "2024-11-20", status: "Completed", assessor: "Dr. Nguyen" },
  { id: "a4", name: "Pain Assessment (PAS)", date: "2025-01-05", status: "Scheduled", assessor: "Nurse Rodriguez" },
]

const mockCarePlan = [
  { goal: "Maintain blood pressure within target range (< 140/90)", status: "In Progress", target: "Ongoing" },
  { goal: "Blood glucose fasting < 130 mg/dL", status: "Met", target: "Q1 2025" },
  { goal: "Maintain current ADL independence level", status: "In Progress", target: "Ongoing" },
  { goal: "Participate in 3+ activities per week", status: "Met", target: "Monthly" },
  { goal: "Fall prevention — zero incidents", status: "In Progress", target: "Ongoing" },
]

const statusColors: Record<string, string> = {
  Completed: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  Scheduled: "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]",
  "In Progress": "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  Met: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  "Not Met": "bg-red-500/15 text-red-700 dark:text-red-400",
}

export default function ResidentClinicalPage() {
  const params = useParams()
  const { currentCommunity } = useCommunity()
  const resident = getResident(currentCommunity.id, params.residentId as string)

  if (!resident) return null

  const vitals = resident.recentVitals
  const vitalsDate = new Date(vitals.recordedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })

  return (
    <div className="space-y-6 p-6">
      {/* Vitals Card */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Recent Vitals</h3>
          </div>
          <span className="text-xs text-muted-foreground">Recorded: {vitalsDate}</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-lg border border-border/40 p-3 text-center">
            <Heart className="mx-auto mb-1.5 size-4 text-red-500" />
            <p className="text-xs text-muted-foreground">Blood Pressure</p>
            <p className="mt-1 text-lg font-bold text-foreground">{vitals.bloodPressure}</p>
            <p className="text-[0.6rem] text-muted-foreground">mmHg</p>
          </div>
          <div className="rounded-lg border border-border/40 p-3 text-center">
            <Activity className="mx-auto mb-1.5 size-4 text-primary" />
            <p className="text-xs text-muted-foreground">Heart Rate</p>
            <p className="mt-1 text-lg font-bold text-foreground">{vitals.heartRate}</p>
            <p className="text-[0.6rem] text-muted-foreground">bpm</p>
          </div>
          <div className="rounded-lg border border-border/40 p-3 text-center">
            <Thermometer className="mx-auto mb-1.5 size-4 text-amber-500" />
            <p className="text-xs text-muted-foreground">Temperature</p>
            <p className="mt-1 text-lg font-bold text-foreground">{vitals.temperature}</p>
            <p className="text-[0.6rem] text-muted-foreground">&deg;F</p>
          </div>
          <div className="rounded-lg border border-border/40 p-3 text-center">
            <Wind className="mx-auto mb-1.5 size-4 text-[#76FB91]" />
            <p className="text-xs text-muted-foreground">O2 Saturation</p>
            <p className="mt-1 text-lg font-bold text-foreground">{vitals.oxygenSaturation}%</p>
            <p className="text-[0.6rem] text-muted-foreground">SpO2</p>
          </div>
          <div className="rounded-lg border border-border/40 p-3 text-center">
            <Weight className="mx-auto mb-1.5 size-4 text-purple-500" />
            <p className="text-xs text-muted-foreground">Weight</p>
            <p className="mt-1 text-lg font-bold text-foreground">{vitals.weight}</p>
            <p className="text-[0.6rem] text-muted-foreground">lbs</p>
          </div>
          <div className="rounded-lg border border-border/40 p-3 text-center">
            <AlertCircle className="mx-auto mb-1.5 size-4 text-amber-500" />
            <p className="text-xs text-muted-foreground">Pain Level</p>
            <p className="mt-1 text-lg font-bold text-foreground">{vitals.painLevel}</p>
            <p className="text-[0.6rem] text-muted-foreground">/ 10</p>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Current Diagnoses */}
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <Stethoscope className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Current Diagnoses</h3>
            <Badge variant="secondary" className="ml-auto text-[0.6rem] h-4">
              {resident.diagnoses.length} active
            </Badge>
          </div>
          <div className="space-y-2">
            {resident.diagnoses.map((diagnosis, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg border border-border/40 px-3 py-2.5"
              >
                <div className="size-1.5 shrink-0 rounded-full bg-primary" />
                <span className="text-sm text-foreground">{diagnosis}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent Assessments */}
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <ClipboardList className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Recent Assessments</h3>
          </div>
          <div className="space-y-2">
            {mockAssessments.map((assessment) => (
              <div
                key={assessment.id}
                className="flex items-start justify-between rounded-lg border border-border/40 px-3 py-2.5"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{assessment.name}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="size-3" />
                    {assessment.date}
                    <span className="text-border">|</span>
                    {assessment.assessor}
                  </div>
                </div>
                <Badge className={`text-[0.6rem] h-4 shrink-0 ml-2 border-0 ${statusColors[assessment.status] || ""}`}>
                  {assessment.status}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Care Plan Summary */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <FileCheck className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Care Plan Summary</h3>
          <Badge variant="secondary" className="ml-auto text-[0.6rem] h-4">
            {mockCarePlan.filter(g => g.status === "Met").length}/{mockCarePlan.length} goals met
          </Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/40">
                <th className="pb-2 text-left text-xs font-medium text-muted-foreground">Goal</th>
                <th className="pb-2 text-left text-xs font-medium text-muted-foreground">Target</th>
                <th className="pb-2 text-right text-xs font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {mockCarePlan.map((item, i) => (
                <tr key={i} className="group">
                  <td className="py-2.5 pr-4 text-sm text-foreground">{item.goal}</td>
                  <td className="py-2.5 pr-4 text-xs text-muted-foreground">{item.target}</td>
                  <td className="py-2.5 text-right">
                    <Badge className={`text-[0.6rem] h-4 border-0 ${statusColors[item.status] || ""}`}>
                      {item.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}
