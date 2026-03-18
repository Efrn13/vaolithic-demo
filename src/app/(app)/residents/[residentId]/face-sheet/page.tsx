"use client"

import { useParams } from "next/navigation"
import {
  AlertTriangle,
  ClipboardList,
  HeartPulse,
  Phone,
  Pill,
  Printer,
  Shield,
  Stethoscope,
  UserRound,
} from "lucide-react"
import { useCommunity } from "@/providers/community-provider"
import { getResidentFaceSheetData } from "@/data/charting"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

function formatDate(dateStr: string) {
  return new Date(dateStr.includes("T") ? dateStr : `${dateStr}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

export default function ResidentFaceSheetPage() {
  const params = useParams()
  const { currentCommunity } = useCommunity()
  const residentId = params.residentId as string
  const faceSheet = getResidentFaceSheetData(currentCommunity.id, residentId)

  if (!faceSheet) return null

  return (
    <div className="space-y-6 p-6">
      <GlassCard className="!p-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="h-5 border-0 bg-[var(--primary)]/10 text-[var(--primary)]">
                Face Sheet
              </Badge>
              <Badge variant="secondary" className="h-5">
                {faceSheet.room}
              </Badge>
              <Badge variant="secondary" className="h-5">
                {faceSheet.status}
              </Badge>
            </div>
            <h2 className="mt-2 text-lg font-semibold text-[var(--foreground)]">{faceSheet.residentName}</h2>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              {faceSheet.preferredName ? `Prefers ${faceSheet.preferredName} · ` : ""}
              {faceSheet.careLevel} · Age {faceSheet.age} · {currentCommunity.name}
            </p>
          </div>

          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="mr-1.5 size-3.5" />
            Print Face Sheet
          </Button>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <GlassCard>
            <div className="mb-4 flex items-center gap-2">
              <UserRound className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Resident Snapshot</h3>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-border/40 px-3 py-2.5">
                <p className="text-xs text-muted-foreground">Date of Birth</p>
                <p className="mt-1 text-sm font-medium text-foreground">{formatDate(faceSheet.dateOfBirth)}</p>
              </div>
              <div className="rounded-lg border border-border/40 px-3 py-2.5">
                <p className="text-xs text-muted-foreground">Gender</p>
                <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.gender}</p>
              </div>
              <div className="rounded-lg border border-border/40 px-3 py-2.5">
                <p className="text-xs text-muted-foreground">Move-In Date</p>
                <p className="mt-1 text-sm font-medium text-foreground">{formatDate(faceSheet.moveInDate)}</p>
              </div>
              <div className="rounded-lg border border-border/40 px-3 py-2.5">
                <p className="text-xs text-muted-foreground">Code Status</p>
                <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.codeStatus}</p>
              </div>
              <div className="rounded-lg border border-border/40 px-3 py-2.5">
                <p className="text-xs text-muted-foreground">Primary Physician</p>
                <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.primaryPhysician}</p>
              </div>
              <div className="rounded-lg border border-border/40 px-3 py-2.5">
                <p className="text-xs text-muted-foreground">Pharmacy</p>
                <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.pharmacy}</p>
              </div>
              <div className="rounded-lg border border-border/40 px-3 py-2.5">
                <p className="text-xs text-muted-foreground">Diet Order</p>
                <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.dietOrder}</p>
              </div>
              <div className="rounded-lg border border-border/40 px-3 py-2.5">
                <p className="text-xs text-muted-foreground">Payer / Rate</p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {faceSheet.payerType} · ${faceSheet.monthlyRate.toLocaleString()}/mo
                </p>
              </div>
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <GlassCard>
              <div className="mb-4 flex items-center gap-2">
                <Shield className="size-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Alerts And Precautions</h3>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Current risks</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {faceSheet.currentRisks.map((risk) => (
                      <span
                        key={risk}
                        className="inline-flex items-center rounded-full border border-amber-500/20 bg-amber-500/[0.05] px-2 py-1 text-[0.65rem] text-amber-700 dark:text-amber-400"
                      >
                        {risk}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Current instructions</p>
                  <div className="mt-2 space-y-2">
                    {faceSheet.currentInstructions.map((instruction) => (
                      <div
                        key={instruction}
                        className="rounded-lg border border-border/40 bg-muted/10 px-3 py-2 text-sm text-foreground"
                      >
                        {instruction}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Equipment</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {faceSheet.equipment.length > 0 ? (
                      faceSheet.equipment.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center rounded-full border border-border px-2 py-1 text-[0.65rem] text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-muted-foreground">No special equipment listed.</span>
                    )}
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard>
              <div className="mb-4 flex items-center gap-2">
                <Stethoscope className="size-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Clinical Summary</h3>
              </div>

              <div className="rounded-xl border border-border/40 bg-muted/10 px-4 py-4">
                <p className="text-sm leading-6 text-foreground">{faceSheet.clinicalSummary}</p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border/40 px-3 py-2.5">
                  <p className="text-xs text-muted-foreground">Insurance Primary</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.insurancePrimary}</p>
                </div>
                <div className="rounded-lg border border-border/40 px-3 py-2.5">
                  <p className="text-xs text-muted-foreground">Insurance Secondary</p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {faceSheet.insuranceSecondary ?? "None listed"}
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <GlassCard>
              <div className="mb-4 flex items-center gap-2">
                <AlertTriangle className="size-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Diagnoses And Allergies</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Active diagnoses</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {faceSheet.diagnoses.map((diagnosis) => (
                      <span
                        key={diagnosis}
                        className="inline-flex items-center rounded-full border border-border bg-card px-2 py-1 text-[0.65rem] text-muted-foreground"
                      >
                        {diagnosis}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Allergies</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {faceSheet.allergies.length > 0 ? (
                      faceSheet.allergies.map((allergy) => (
                        <span
                          key={allergy}
                          className="inline-flex items-center rounded-full border border-red-500/20 bg-red-500/[0.05] px-2 py-1 text-[0.65rem] text-red-700 dark:text-red-400"
                        >
                          {allergy}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-muted-foreground">No known allergies on file.</span>
                    )}
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard>
              <div className="mb-4 flex items-center gap-2">
                <Pill className="size-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Medication Snapshot</h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border/40 px-3 py-2.5">
                  <p className="text-xs text-muted-foreground">Active meds</p>
                  <p className="mt-1 text-xl font-semibold text-foreground">{faceSheet.medications.activeCount}</p>
                </div>
                <div className="rounded-lg border border-border/40 px-3 py-2.5">
                  <p className="text-xs text-muted-foreground">PRN meds</p>
                  <p className="mt-1 text-xl font-semibold text-foreground">{faceSheet.medications.prnCount}</p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {faceSheet.medications.keyMeds.map((medication) => (
                  <div
                    key={medication}
                    className="rounded-lg border border-border/40 px-3 py-2 text-sm text-foreground"
                  >
                    {medication}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="space-y-6">
          <GlassCard>
            <div className="mb-4 flex items-center gap-2">
              <Phone className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Emergency Contacts</h3>
            </div>

            <div className="space-y-3">
              {faceSheet.emergencyContacts.map((contact) => (
                <div key={`${contact.name}-${contact.phone}`} className="rounded-lg border border-border/40 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">{contact.name}</p>
                    <Badge variant="secondary" className="h-4 text-[0.6rem]">
                      {contact.relation}
                    </Badge>
                  </div>
                  <div className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                    <p>{contact.phone}</p>
                    <p>{contact.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <div className="mb-4 flex items-center gap-2">
              <HeartPulse className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Recent Vitals</h3>
            </div>

            <div className="space-y-3">
              <div className="rounded-lg border border-border/40 px-3 py-2.5">
                <p className="text-xs text-muted-foreground">Recorded</p>
                <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.recentVitals.recordedAt}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border/40 px-3 py-2.5">
                  <p className="text-xs text-muted-foreground">BP</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.recentVitals.bloodPressure}</p>
                </div>
                <div className="rounded-lg border border-border/40 px-3 py-2.5">
                  <p className="text-xs text-muted-foreground">HR</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.recentVitals.heartRate} bpm</p>
                </div>
                <div className="rounded-lg border border-border/40 px-3 py-2.5">
                  <p className="text-xs text-muted-foreground">O2</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.recentVitals.oxygenSaturation}%</p>
                </div>
                <div className="rounded-lg border border-border/40 px-3 py-2.5">
                  <p className="text-xs text-muted-foreground">Temp</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.recentVitals.temperature}&deg;F</p>
                </div>
                <div className="rounded-lg border border-border/40 px-3 py-2.5">
                  <p className="text-xs text-muted-foreground">Weight</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{faceSheet.recentVitals.weight} lbs</p>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="mb-4 flex items-center gap-2">
              <ClipboardList className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Quick Handoff</h3>
            </div>

            <div className="space-y-2">
              {faceSheet.currentInstructions.slice(0, 3).map((instruction) => (
                <div key={instruction} className="rounded-lg border border-border/40 bg-muted/10 px-3 py-2 text-sm text-foreground">
                  {instruction}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
