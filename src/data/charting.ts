import { getResident } from "./residents"
import {
  buildOxnardResidentChartingData,
  buildOxnardResidentFaceSheetData,
} from "./oxnard-facility"

export type ResidentChartNoteType =
  | "Incident Note"
  | "Clinical Note"
  | "Behavior Note"
  | "Family Follow-Up"
  | "Provider Note"
  | "Care Tracker"
  | "Admission Follow-Up"
  | "Late Entry"

export interface ResidentChartNote {
  id: string
  residentId: string
  residentName: string
  room: string
  noteType: ResidentChartNoteType
  author: string
  timestamp: string
  summary: string
  body: string
  flagged?: boolean
  linkedModule?: {
    label: string
    href: string
  }
  lateEntry?: {
    originalDate: string
    reason: string
  }
  tags: string[]
}

export interface ResidentChartingData {
  residentId: string
  summary: {
    notesLast7Days: number
    flaggedNotes: number
    familyTouches: number
    openClinicalLoops: number
    lastEntry: string
  }
  aiSignals: string[]
  notes: ResidentChartNote[]
}

export interface ResidentFaceSheetData {
  residentId: string
  residentName: string
  preferredName?: string
  room: string
  careLevel: string
  status: string
  dateOfBirth: string
  age: number
  gender: string
  moveInDate: string
  primaryPhysician: string
  pharmacy: string
  codeStatus: string
  dietOrder: string
  payerType: string
  monthlyRate: number
  insurancePrimary: string
  insuranceSecondary?: string
  emergencyContacts: {
    name: string
    relation: string
    phone: string
    email: string
  }[]
  diagnoses: string[]
  allergies: string[]
  currentRisks: string[]
  currentInstructions: string[]
  equipment: string[]
  medications: {
    activeCount: number
    prnCount: number
    keyMeds: string[]
  }
  recentVitals: {
    bloodPressure: string
    heartRate: number
    temperature: number
    oxygenSaturation: number
    weight: number
    recordedAt: string
  }
  clinicalSummary: string
}

function createFallbackChartingData(
  communityId: string,
  residentId: string,
): ResidentChartingData {
  const resident = getResident(communityId, residentId)
  if (!resident) {
    return {
      residentId,
      summary: {
        notesLast7Days: 0,
        flaggedNotes: 0,
        familyTouches: 0,
        openClinicalLoops: 0,
        lastEntry: "No entries",
      },
      aiSignals: ["No resident charting available for this community."],
      notes: [],
    }
  }

  const notes: ResidentChartNote[] = [
    {
      id: `chart-${residentId}-1`,
      residentId,
      residentName: `${resident.firstName} ${resident.lastName}`,
      room: resident.unitNumber,
      noteType: "Clinical Note",
      author: "Charge Nurse",
      timestamp: "Mar 17, 9:10 AM",
      summary: "Routine status review completed.",
      body: `${resident.firstName} remains stable in ${resident.careLevel.toLowerCase()} with no new urgent changes documented this shift.`,
      tags: [resident.careLevel, resident.acuityLevel],
    },
  ]

  return {
    residentId,
    summary: {
      notesLast7Days: notes.length,
      flaggedNotes: 0,
      familyTouches: 0,
      openClinicalLoops: 0,
      lastEntry: notes[0].timestamp,
    },
    aiSignals: [
      "Fallback communities use a lightweight charting view so Oxnard remains the richest resident-record demo path.",
    ],
    notes,
  }
}

function createFallbackFaceSheetData(
  communityId: string,
  residentId: string,
): ResidentFaceSheetData | undefined {
  const resident = getResident(communityId, residentId)
  if (!resident) return undefined

  return {
    residentId,
    residentName: `${resident.firstName} ${resident.lastName}`,
    preferredName: resident.preferredName,
    room: resident.unitNumber,
    careLevel: resident.careLevel,
    status: resident.status,
    dateOfBirth: resident.dateOfBirth,
    age: resident.age,
    gender: resident.gender,
    moveInDate: resident.moveInDate,
    primaryPhysician: resident.primaryPhysician,
    pharmacy: "Community Pharmacy",
    codeStatus: "Full Code",
    dietOrder: resident.dietaryRestrictions.join(", ") || "Regular",
    payerType: resident.payerType,
    monthlyRate: resident.monthlyRate,
    insurancePrimary: resident.insurancePrimary,
    insuranceSecondary: resident.insuranceSecondary,
    emergencyContacts: resident.emergencyContacts,
    diagnoses: resident.diagnoses,
    allergies: resident.allergies,
    currentRisks: [resident.fallRisk, `${resident.acuityLevel} acuity`],
    currentInstructions: [
      "Review routine care needs at shift start.",
      "Escalate changes in condition to clinical leadership.",
    ],
    equipment: [],
    medications: {
      activeCount: resident.medications.filter((med) => med.status === "Active").length,
      prnCount: resident.medications.filter((med) => med.status === "PRN").length,
      keyMeds: resident.medications.slice(0, 4).map((med) => `${med.name} ${med.dosage}`),
    },
    recentVitals: {
      bloodPressure: resident.recentVitals.bloodPressure,
      heartRate: resident.recentVitals.heartRate,
      temperature: resident.recentVitals.temperature,
      oxygenSaturation: resident.recentVitals.oxygenSaturation,
      weight: resident.recentVitals.weight,
      recordedAt: resident.recentVitals.recordedAt,
    },
    clinicalSummary: resident.aiInsights[0] ?? "Routine resident summary available.",
  }
}

export function getResidentChartingData(
  communityId: string,
  residentId: string,
): ResidentChartingData {
  if (communityId === "oxnard-vista") {
    return buildOxnardResidentChartingData(residentId)
  }

  return createFallbackChartingData(communityId, residentId)
}

export function getResidentFaceSheetData(
  communityId: string,
  residentId: string,
): ResidentFaceSheetData | undefined {
  if (communityId === "oxnard-vista") {
    return buildOxnardResidentFaceSheetData(residentId)
  }

  return createFallbackFaceSheetData(communityId, residentId)
}
