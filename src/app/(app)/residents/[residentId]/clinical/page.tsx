"use client"

import { useMemo } from "react"
import { useParams } from "next/navigation"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
import { getResidentClinicalSignals } from "@/data/resident-clinical-signals"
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
  AlertTriangle,
  FileText,
  TrendingDown,
  CheckCircle,
} from "lucide-react"

const assessmentStatusColors: Record<string, string> = {
  overdue: "bg-red-500/15 text-red-700 dark:text-red-400",
  "due-today": "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  "due-soon": "bg-blue-500/15 text-blue-700 dark:text-blue-400",
}

const urgencyColors: Record<string, string> = {
  high: "bg-red-500/15 text-red-700 dark:text-red-400",
  medium: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  routine: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
}

const declineWatchColors: Record<string, string> = {
  returned: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  declining: "bg-red-500/15 text-red-700 dark:text-red-400",
  monitoring: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
}

export default function ResidentClinicalPage() {
  const params = useParams()
  const { currentCommunity } = useCommunity()
  const resident = getResident(currentCommunity.id, params.residentId as string)

  const signals = useMemo(
    () => getResidentClinicalSignals(currentCommunity.id, params.residentId as string),
    [currentCommunity.id, params.residentId]
  )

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

        {/* Assessments Due */}
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <ClipboardList className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Assessments Due</h3>
            {signals.assessmentItems.length > 0 && (
              <Badge variant="secondary" className="ml-auto text-[0.6rem] h-4">
                {signals.assessmentItems.length} pending
              </Badge>
            )}
          </div>
          {signals.assessmentItems.length > 0 ? (
            <div className="space-y-2">
              {signals.assessmentItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start justify-between rounded-lg border border-border/40 px-3 py-2.5"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.assessmentType}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="size-3" />
                      {item.dueDate}
                      <span className="text-border">|</span>
                      {item.room}
                    </div>
                  </div>
                  <Badge className={`text-[0.6rem] h-4 shrink-0 ml-2 border-0 ${assessmentStatusColors[item.status] || ""}`}>
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-lg border border-border/40 px-4 py-6 text-muted-foreground">
              <CheckCircle className="size-5 text-emerald-500" />
              <span className="text-sm">No assessments due</span>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Care Plans */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <FileCheck className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Care Plans</h3>
          {signals.carePlanItems.length > 0 && (
            <Badge variant="secondary" className="ml-auto text-[0.6rem] h-4">
              {signals.carePlanItems.length} items
            </Badge>
          )}
        </div>
        {signals.carePlanItems.length > 0 ? (
          <div className="space-y-2">
            {signals.carePlanItems.map((item, i) => (
              <div
                key={i}
                className="flex items-start justify-between rounded-lg border border-border/40 px-3 py-2.5"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item.reason}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="size-3" />
                    {item.dueDate}
                    <span className="text-border">|</span>
                    {item.room}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-lg border border-border/40 px-4 py-6 text-muted-foreground">
            <CheckCircle className="size-5 text-emerald-500" />
            <span className="text-sm">Care plan current</span>
          </div>
        )}
      </GlassCard>

      {/* Conditional sections: Incidents + Orders */}
      {(signals.incidentItems.length > 0 || signals.orderItems.length > 0) && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Open Incidents */}
          {signals.incidentItems.length > 0 && (
            <GlassCard>
              <div className="mb-4 flex items-center gap-2">
                <AlertTriangle className="size-4 text-red-500" />
                <h3 className="text-sm font-semibold text-foreground">Open Incidents</h3>
                <Badge className="ml-auto text-[0.6rem] h-4 border-0 bg-red-500/15 text-red-700 dark:text-red-400">
                  {signals.incidentItems.length} open
                </Badge>
              </div>
              <div className="space-y-2">
                {signals.incidentItems.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2.5"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item.incidentType}</p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{item.status}</span>
                        <span className="text-border">|</span>
                        <span>{item.daysOpen} days open</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          {/* Physician Orders */}
          {signals.orderItems.length > 0 && (
            <GlassCard>
              <div className="mb-4 flex items-center gap-2">
                <FileText className="size-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Pending Orders</h3>
                <Badge variant="secondary" className="ml-auto text-[0.6rem] h-4">
                  {signals.orderItems.length} pending
                </Badge>
              </div>
              <div className="space-y-2">
                {signals.orderItems.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between rounded-lg border border-border/40 px-3 py-2.5"
                  >
                    <p className="text-sm font-medium text-foreground flex-1 min-w-0 truncate">{item.description}</p>
                    <Badge className={`text-[0.6rem] h-4 shrink-0 ml-2 border-0 ${urgencyColors[item.urgency] || ""}`}>
                      {item.urgency}
                    </Badge>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}
        </div>
      )}

      {/* Decline Watch */}
      {signals.declineWatchStatus && (
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <TrendingDown className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Decline Watch</h3>
            <Badge className={`ml-auto text-[0.6rem] h-4 border-0 ${declineWatchColors[signals.declineWatchStatus] || ""}`}>
              {signals.declineWatchStatus}
            </Badge>
          </div>
          {signals.declineWatchReason && (
            <p className="text-sm text-muted-foreground">{signals.declineWatchReason}</p>
          )}
        </GlassCard>
      )}
    </div>
  )
}
