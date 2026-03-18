"use client"

import { useMemo } from "react"
import { useParams } from "next/navigation"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
import { getResidentClinicalSignals } from "@/data/resident-clinical-signals"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  User,
  Stethoscope,
  ShieldAlert,
  Phone,
  Mail,
  CreditCard,
  Heart,
  AlertTriangle,
  CheckCircle,
  Activity,
  Eye,
  Users,
  FileText,
} from "lucide-react"

/** Append T00:00:00 to date-only strings so they parse as local time, not UTC */
function toLocalDate(dateStr: string) {
  return new Date(dateStr.includes("T") ? dateStr : dateStr + "T00:00:00")
}

function formatDate(dateStr: string) {
  return toLocalDate(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

function daysBetween(dateStr: string) {
  const d = toLocalDate(dateStr)
  const now = new Date()
  return Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))
}

export default function ResidentOverviewPage() {
  const params = useParams()
  const { currentCommunity } = useCommunity()
  const resident = getResident(currentCommunity.id, params.residentId as string)

  const signals = useMemo(
    () => getResidentClinicalSignals(currentCommunity.id, params.residentId as string),
    [currentCommunity.id, params.residentId]
  )

  if (!resident) return null

  const lengthOfStay = daysBetween(resident.moveInDate)
  const lengthOfStayMonths = Math.floor(lengthOfStay / 30)

  const acuityColorMap: Record<string, string> = {
    Low: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
    Medium: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
    High: "bg-red-500/15 text-red-700 dark:text-red-400",
  }

  // Parse vitals for abnormal detection
  const vitals = resident.recentVitals
  const bpParts = vitals.bloodPressure.split("/")
  const systolic = parseInt(bpParts[0], 10)
  const diastolic = parseInt(bpParts[1], 10)
  const bpAbnormal = systolic > 140 || diastolic > 90
  const hrAbnormal = vitals.heartRate < 60 || vitals.heartRate > 100
  const o2Abnormal = vitals.oxygenSaturation < 95

  const hasNoActiveIssues =
    signals.overdueAssessments === 0 &&
    signals.openIncidents === 0 &&
    signals.pendingOrders === 0

  // Decline watch badge color
  const declineWatchColorMap: Record<string, string> = {
    returned: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
    declining: "bg-red-500/15 text-red-700 dark:text-red-400",
    monitoring: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
  }

  return (
    <div className="space-y-6 p-6">
      {/* Clinical & Operational Snapshot */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <Activity className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Clinical &amp; Operational Snapshot</h3>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {/* 1. Active Issues */}
          <div className="rounded-lg border border-border/40 p-3">
            <p className="text-xs font-medium text-muted-foreground mb-2">Active Issues</p>
            {hasNoActiveIssues ? (
              <div className="flex items-center gap-1.5">
                <CheckCircle className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">No active issues</span>
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {signals.overdueAssessments > 0 && (
                  <Badge className="bg-red-500/15 text-red-700 dark:text-red-400 border-0 text-[0.65rem] h-5">
                    {signals.overdueAssessments} overdue assessments
                  </Badge>
                )}
                {signals.openIncidents > 0 && (
                  <Badge className="bg-red-500/15 text-red-700 dark:text-red-400 border-0 text-[0.65rem] h-5">
                    {signals.openIncidents} open incidents
                  </Badge>
                )}
                {signals.pendingOrders > 0 && (
                  <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-400 border-0 text-[0.65rem] h-5">
                    {signals.pendingOrders} pending orders
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* 2. Care Plan Status */}
          <div className="rounded-lg border border-border/40 p-3">
            <p className="text-xs font-medium text-muted-foreground mb-2">Care Plan Status</p>
            {signals.overdueCarePlans > 0 ? (
              <div className="flex items-center gap-1.5">
                <FileText className="size-3.5 text-red-600 dark:text-red-400" />
                <span className="text-xs font-medium text-red-700 dark:text-red-400">
                  {signals.overdueCarePlans} overdue
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <CheckCircle className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Care plans current</span>
              </div>
            )}
          </div>

          {/* 3. Decline Watch (conditional) */}
          {signals.declineWatchStatus && (
            <div className="rounded-lg border border-border/40 p-3">
              <p className="text-xs font-medium text-muted-foreground mb-2">Decline Watch</p>
              <div className="space-y-1.5">
                <Badge className={`border-0 text-[0.65rem] h-5 capitalize ${declineWatchColorMap[signals.declineWatchStatus] || ""}`}>
                  <Eye className="size-3 mr-1" />
                  {signals.declineWatchStatus}
                </Badge>
                {signals.declineWatchReason && (
                  <p className="text-xs text-muted-foreground truncate" title={signals.declineWatchReason}>
                    {signals.declineWatchReason}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 4. Family Engagement */}
          <div className="rounded-lg border border-border/40 p-3">
            <p className="text-xs font-medium text-muted-foreground mb-2">Family Engagement</p>
            {signals.familyFollowUpPending ? (
              <div className="flex items-center gap-1.5">
                <Users className="size-3.5 text-amber-600 dark:text-amber-400" />
                <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
                  {signals.familyFollowUpItems.length} pending follow-ups
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <CheckCircle className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">No pending follow-ups</span>
              </div>
            )}
          </div>

          {/* 5. Recent Vitals */}
          <div className="rounded-lg border border-border/40 p-3">
            <p className="text-xs font-medium text-muted-foreground mb-2">Recent Vitals</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <span className="text-xs">
                <span className="text-muted-foreground">BP </span>
                <span className={`font-medium ${bpAbnormal ? "text-red-700 dark:text-red-400" : "text-emerald-700 dark:text-emerald-400"}`}>
                  {vitals.bloodPressure}
                </span>
              </span>
              <span className="text-xs">
                <span className="text-muted-foreground">HR </span>
                <span className={`font-medium ${hrAbnormal ? "text-red-700 dark:text-red-400" : "text-emerald-700 dark:text-emerald-400"}`}>
                  {vitals.heartRate}
                </span>
              </span>
              <span className="text-xs">
                <span className="text-muted-foreground">O2 </span>
                <span className={`font-medium ${o2Abnormal ? "text-red-700 dark:text-red-400" : "text-emerald-700 dark:text-emerald-400"}`}>
                  {vitals.oxygenSaturation}%
                </span>
              </span>
            </div>
          </div>

          {/* 6. Quick Facts */}
          <div className="rounded-lg border border-border/40 p-3">
            <p className="text-xs font-medium text-muted-foreground mb-2">Quick Facts</p>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Age</span>
                <span className="text-xs font-medium text-foreground">{resident.age}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Length of Stay</span>
                <span className="text-xs font-medium text-foreground">
                  {lengthOfStayMonths > 0 ? `${lengthOfStayMonths} mo` : `${lengthOfStay} days`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Monthly Rate</span>
                <span className="text-xs font-medium text-foreground">${resident.monthlyRate.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Payer Type</span>
                <Badge variant="secondary" className="text-[0.6rem] h-4">{resident.payerType}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Move-in Date</span>
                <span className="text-xs font-medium text-foreground">{formatDate(resident.moveInDate)}</span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Personal Information */}
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <User className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Personal Information</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Date of Birth</span>
              <span className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <Calendar className="size-3 text-muted-foreground" />
                {formatDate(resident.dateOfBirth)}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Gender</span>
              <span className="text-sm font-medium text-foreground">{resident.gender}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Admission Date</span>
              <span className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <Calendar className="size-3 text-muted-foreground" />
                {formatDate(resident.moveInDate)}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Primary Physician</span>
              <span className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <Stethoscope className="size-3 text-muted-foreground" />
                {resident.primaryPhysician}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Acuity Level</span>
              <Badge className={`text-[0.65rem] h-5 border-0 ${acuityColorMap[resident.acuityLevel] || ""}`}>
                {resident.acuityLevel}
              </Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Fall Risk</span>
              <Badge className={`text-[0.65rem] h-5 border-0 ${acuityColorMap[resident.fallRisk] || ""}`}>
                {resident.fallRisk}
              </Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">ADL Score</span>
              <span className="text-sm font-medium text-foreground">{resident.adlScore} / 28</span>
            </div>
          </div>
        </GlassCard>

        {/* Emergency Contacts */}
        <div className="space-y-6">
          <GlassCard>
            <div className="mb-4 flex items-center gap-2">
              <Phone className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Emergency Contacts</h3>
            </div>
            <div className="space-y-3">
              {resident.emergencyContacts.map((contact, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border/40 p-3"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{contact.name}</span>
                    <Badge variant="secondary" className="text-[0.6rem] h-4">{contact.relation}</Badge>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Phone className="size-3" />
                      {contact.phone}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Mail className="size-3" />
                      {contact.email}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Insurance */}
          <GlassCard>
            <div className="mb-4 flex items-center gap-2">
              <CreditCard className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Insurance</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
                <span className="text-xs text-muted-foreground">Primary Insurance</span>
                <span className="text-sm font-medium text-foreground">{resident.insurancePrimary}</span>
              </div>
              {resident.insuranceSecondary && (
                <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
                  <span className="text-xs text-muted-foreground">Secondary Insurance</span>
                  <span className="text-sm font-medium text-foreground">{resident.insuranceSecondary}</span>
                </div>
              )}
              <div className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2.5">
                <span className="text-xs text-muted-foreground">Payer Type</span>
                <Badge variant="secondary" className="text-[0.6rem] h-4">{resident.payerType}</Badge>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Allergies & Dietary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <AlertTriangle className="size-4 text-red-500" />
            <h3 className="text-sm font-semibold text-foreground">Allergies</h3>
          </div>
          {resident.allergies.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {resident.allergies.map((allergy, i) => (
                <Badge key={i} className="bg-red-500/10 text-red-700 dark:text-red-400 border-0 text-xs">
                  <ShieldAlert className="size-3 mr-1" />
                  {allergy}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No known allergies</p>
          )}
        </GlassCard>

        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <Heart className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Dietary Restrictions</h3>
          </div>
          {resident.dietaryRestrictions.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {resident.dietaryRestrictions.map((diet, i) => (
                <Badge key={i} variant="secondary" className="text-xs">
                  {diet}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No dietary restrictions</p>
          )}
        </GlassCard>
      </div>

      {/* AI Insights */}
      {resident.aiInsights.length > 0 && (
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <div className="flex size-5 items-center justify-center rounded-full bg-primary/10">
              <span className="text-[0.6rem] font-bold text-primary">AI</span>
            </div>
            <h3 className="text-sm font-semibold text-foreground">AI Insights</h3>
          </div>
          <div className="space-y-2">
            {resident.aiInsights.map((insight, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border border-border/40 p-3"
              >
                <div className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                <p className="text-sm text-foreground">{insight}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  )
}
