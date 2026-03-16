"use client"

import { useParams } from "next/navigation"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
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
  Clock,
  DollarSign,
  Heart,
  AlertTriangle,
} from "lucide-react"

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

function daysBetween(dateStr: string) {
  const d = new Date(dateStr)
  const now = new Date()
  return Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))
}

export default function ResidentOverviewPage() {
  const params = useParams()
  const { currentCommunity } = useCommunity()
  const resident = getResident(currentCommunity.id, params.residentId as string)

  if (!resident) return null

  const lengthOfStay = daysBetween(resident.moveInDate)
  const lengthOfStayMonths = Math.floor(lengthOfStay / 30)

  const acuityColorMap: Record<string, string> = {
    Low: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
    Medium: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
    High: "bg-red-500/15 text-red-700 dark:text-red-400",
  }

  return (
    <div className="space-y-6 p-6">
      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <GlassCard className="flex items-center gap-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
            <User className="size-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Age</p>
            <p className="text-xl font-bold text-foreground">{resident.age}</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
            <Clock className="size-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Length of Stay</p>
            <p className="text-xl font-bold text-foreground">
              {lengthOfStayMonths > 0 ? `${lengthOfStayMonths} mo` : `${lengthOfStay} days`}
            </p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
            <DollarSign className="size-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Monthly Rate</p>
            <p className="text-xl font-bold text-foreground">
              ${resident.monthlyRate.toLocaleString()}
            </p>
          </div>
        </GlassCard>
      </div>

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
