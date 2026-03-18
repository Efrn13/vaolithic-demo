import type { Resident, EmergencyContact, Medication, Vitals } from "../types/resident"
import type {
  CareServiceCategory,
  CareServiceEvent,
  CareTrackerData,
  CareTrackerResident,
  CareTrackerRevenueSignal,
} from "./care-tracker"
import type { WorkItem, WorklistData } from "../types/workflows"
import type { AdmissionsData, AdmissionProspect, ReadinessChecklist } from "./admissions"
import type { ArchiveRecord, ArchivesData, ArchivedDocumentSummary, ArchiveTimeline } from "./archives"
import type { BillingData, OutstandingAccount, PayerMixEntry, RecentTransaction } from "./billing"
import type { CareLevelWatchData, CareLevelReview } from "./care-level-watch"
import type {
  ResidentChartNote,
  ResidentChartingData,
  ResidentFaceSheetData,
} from "./charting"
import type { ClinicalDashboardData } from "./clinical-dashboard"
import type { CommunicationsData, CommunicationsThread } from "./communications"
import type { DashboardData } from "./dashboard"
import type { DemoStorylinesData } from "./demo-storylines"
import type {
  IncidentCategory,
  IncidentCenterData,
  IncidentFollowUp,
  IncidentNotification,
  IncidentRecord,
  IncidentSeverity,
  IncidentSourceModule,
  IncidentStatus,
} from "./incidents"
import type { OperationsData, ComplianceItem, UnitReadiness, WorkOrder } from "./operations"
import type {
  ReportCategory,
  ReportDefinition,
  ReportPreviewRow,
  ReportRun,
  ReportingData,
} from "./reports"
import type { Transition } from "./transitions"
import type { TransitionsData } from "./transitions"

type FacilityCareLevel = "IL" | "AL" | "MC"
type FacilityUnitState = "occupied" | "blocked" | "reserved" | "vacant-ready"

export type UnitInventoryStatus = "Occupied" | "Vacant" | "Maintenance" | "Reserved"

export interface UnitInventoryRecord {
  id: string
  unit: string
  building: string
  floor: number
  type: string
  careLevel: FacilityCareLevel
  status: UnitInventoryStatus
  resident: string | null
  monthlyRate: number
  note?: string
}

interface ResidentSeed {
  id: string
  firstName: string
  lastName: string
  preferredName?: string
  dateOfBirth: string
  gender: string
  unit: string
  careLevel: FacilityCareLevel
  moveInDate: string
  status?: Resident["status"]
  primaryPhysician?: string
  emergencyContacts?: EmergencyContact[]
  diagnoses?: string[]
  allergies?: string[]
  dietaryRestrictions?: string[]
  adlScore?: number
  fallRisk?: Resident["fallRisk"]
  acuityLevel?: Resident["acuityLevel"]
  medications?: Medication[]
  recentVitals?: Partial<Vitals>
  insurancePrimary?: string
  insuranceSecondary?: string
  monthlyRate: number
  payerType: Resident["payerType"]
  aiInsights?: string[]
}

interface UnoccupiedUnitSeed {
  unit: string
  careLevel: FacilityCareLevel
  monthlyRate: number
  state: Exclude<FacilityUnitState, "occupied">
  residentName: string | null
  moveInDate?: string | null
  note?: string
}

interface ProspectSeed {
  id: string
  name: string
  careLevel: FacilityCareLevel
  stage: AdmissionProspect["stage"]
  unit: string | null
  moveInDate: string | null
  source: AdmissionProspect["source"]
  referralDate: string
  owner: string
  nextAction: string
  urgency: AdmissionProspect["urgency"]
  blockers: string[]
  blocked: boolean
  readiness: ReadinessChecklist
  aiAction?: AdmissionProspect["aiAction"]
  revenue?: number
  postAdmission?: AdmissionProspect["postAdmission"]
}

interface SnapshotResident extends Resident {
  shortCareLevel: FacilityCareLevel
  fullName: string
}

interface FacilitySnapshot {
  operatingDate: string
  residents: SnapshotResident[]
  prospects: ProspectSeed[]
  units: UnitInventoryRecord[]
  census: { total: number; IL: number; AL: number; MC: number }
  totalUnits: number
  monthlyRevenue: number
  payerMix: PayerMixEntry[]
  residentById: Map<string, SnapshotResident>
  residentByName: Map<string, SnapshotResident>
  prospectByName: Map<string, ProspectSeed>
  unitByNumber: Map<string, UnitInventoryRecord>
}

const OPERATING_DATE = "2026-03-17"
const OXNARD_OWNER = "Maria Santos MSW"

const residentSeeds: ResidentSeed[] = [
  {
    id: "r-001",
    firstName: "Eleanor",
    lastName: "Vance",
    preferredName: "Ellie",
    dateOfBirth: "1938-04-12",
    gender: "Female",
    unit: "204-A",
    careLevel: "AL",
    moveInDate: "2026-03-12",
    primaryPhysician: "Dr. Sarah Patel",
    emergencyContacts: [
      { name: "Michael Vance", relation: "Son", phone: "(858) 555-0192", email: "m.vance@email.com" },
      { name: "Karen Vance", relation: "Daughter-in-law", phone: "(858) 555-0245", email: "k.vance@email.com" },
    ],
    diagnoses: ["Hypertension", "Type 2 Diabetes", "Osteoarthritis", "Mild Cognitive Impairment"],
    allergies: ["Penicillin", "Sulfa Drugs", "Latex"],
    dietaryRestrictions: ["Low Sodium", "Diabetic Diet"],
    adlScore: 18,
    fallRisk: "Moderate",
    acuityLevel: "Medium",
    medications: [
      createMedication("m1", "Lisinopril", "10mg", "Once daily", "08:00", "Dr. Patel", "2023-06-15"),
      createMedication("m2", "Metformin", "500mg", "Twice daily", ["08:00", "18:00"], "Dr. Patel", "2023-06-15"),
      createMedication("m3", "Amlodipine", "5mg", "Once daily", "08:00", "Dr. Patel", "2023-08-20"),
      createMedication("m4", "Donepezil", "5mg", "Once daily", "20:00", "Dr. James Nguyen", "2024-01-10"),
    ],
    recentVitals: {
      bloodPressure: "138/82",
      heartRate: 76,
      temperature: 98.4,
      weight: 142,
      painLevel: 2,
      oxygenSaturation: 96,
    },
    insurancePrimary: "Medicare Part A & B",
    insuranceSecondary: "AARP Supplemental",
    monthlyRate: 5200,
    payerType: "Private Pay",
    aiInsights: [
      "New admission on Mar 12 with orientation completed and portal setup pending.",
      "Blood pressure trending above baseline after first week in community.",
      "Initial care plan due Mar 26.",
    ],
  },
  {
    id: "r-002",
    firstName: "Harold",
    lastName: "Mitchell",
    dateOfBirth: "1941-11-08",
    gender: "Male",
    unit: "MC-12",
    careLevel: "MC",
    moveInDate: "2026-03-08",
    primaryPhysician: "Dr. James Nguyen",
    emergencyContacts: [
      { name: "Susan Mitchell", relation: "Wife", phone: "(619) 555-0310", email: "s.mitchell@email.com" },
    ],
    diagnoses: ["Alzheimer's Disease (moderate)", "Hypertension", "Atrial Fibrillation"],
    allergies: ["Aspirin"],
    dietaryRestrictions: ["Mechanical Soft"],
    adlScore: 24,
    fallRisk: "High",
    acuityLevel: "High",
    medications: [
      createMedication("m1", "Memantine", "10mg", "Twice daily", ["08:00", "20:00"], "Dr. Nguyen", "2026-03-08"),
      createMedication("m2", "Warfarin", "5mg", "Once daily", "18:00", "Dr. Nguyen", "2026-03-08"),
      createMedication("m3", "Metoprolol", "25mg", "Twice daily", ["08:00", "18:00"], "Dr. Nguyen", "2026-03-08"),
      createMedication("m4", "Trazodone", "50mg", "At bedtime", "21:00", "Dr. Nguyen", "2026-03-08"),
    ],
    recentVitals: {
      bloodPressure: "145/88",
      heartRate: 82,
      temperature: 98.2,
      weight: 178,
      painLevel: 0,
      oxygenSaturation: 95,
    },
    insurancePrimary: "Medicare Part A & B",
    insuranceSecondary: "Genworth LTC Insurance",
    monthlyRate: 7800,
    payerType: "LTC Insurance",
    aiInsights: [
      "Two agitation episodes documented overnight; care conference requested by spouse.",
      "Behavioral assessment refresh due Mar 18.",
      "High-acuity memory care resident requiring evening 1:3 coverage.",
    ],
  },
  {
    id: "r-003",
    firstName: "Patricia",
    lastName: "Wong",
    dateOfBirth: "1945-07-22",
    gender: "Female",
    unit: "110-B",
    careLevel: "IL",
    moveInDate: "2022-03-01",
    payerType: "Private Pay",
    monthlyRate: 3400,
    diagnoses: ["Hyperlipidemia", "Osteoporosis"],
    dietaryRestrictions: ["Vegetarian"],
    aiInsights: ["Stable independent living resident with annual wellness visit due in April."],
  },
  {
    id: "r-004",
    firstName: "Robert",
    lastName: "Garcia",
    dateOfBirth: "1940-02-14",
    gender: "Male",
    unit: "305-A",
    careLevel: "AL",
    moveInDate: "2024-06-15",
    primaryPhysician: "Dr. Sarah Patel",
    emergencyContacts: [
      { name: "Linda Garcia", relation: "Daughter", phone: "(858) 555-4567", email: "lgarcia@email.com" },
      { name: "Maria Garcia", relation: "Wife", phone: "(858) 555-4581", email: "mgarcia@email.com" },
    ],
    diagnoses: ["COPD", "Congestive Heart Failure"],
    allergies: ["Aspirin", "Iodine"],
    dietaryRestrictions: ["Low Sodium", "Fluid Restriction"],
    adlScore: 22,
    fallRisk: "High",
    acuityLevel: "High",
    medications: [
      createMedication("m1", "Furosemide", "40mg", "Once daily", "08:00", "Dr. Patel", "2024-06-15"),
      createMedication("m2", "Albuterol", "2 puffs", "Every 4 hours as needed", [], "Dr. Patel", "2024-06-15", "PRN", "Inhaled"),
      createMedication("m3", "Spironolactone", "25mg", "Once daily", "08:00", "Dr. Patel", "2025-11-21"),
    ],
    recentVitals: {
      bloodPressure: "145/90",
      heartRate: 88,
      temperature: 99.1,
      weight: 185,
      painLevel: 4,
      oxygenSaturation: 92,
    },
    insurancePrimary: "Medicare Part A & B",
    insuranceSecondary: "Medigap Plan F",
    monthlyRate: 5800,
    payerType: "Medicare",
    aiInsights: [
      "Returned from hospital on Mar 2 after CHF and pneumonia exacerbation.",
      "Day 15 post-discharge on Mar 17; 30-day follow-up due Mar 31.",
      "Family medication concern on Furosemide dosage remains unresolved.",
    ],
  },
  {
    id: "r-005",
    firstName: "Margaret",
    lastName: "Thompson",
    dateOfBirth: "1936-07-30",
    gender: "Female",
    unit: "214-B",
    careLevel: "AL",
    moveInDate: "2023-09-10",
    primaryPhysician: "Dr. James Nguyen",
    emergencyContacts: [
      { name: "James Thompson", relation: "Son", phone: "(858) 555-5678", email: "jthompson@email.com" },
    ],
    diagnoses: ["Osteoporosis", "Macular Degeneration"],
    allergies: ["Latex"],
    dietaryRestrictions: ["Diabetic"],
    adlScore: 20,
    fallRisk: "High",
    acuityLevel: "Medium",
    medications: [
      createMedication("m1", "Alendronate", "70mg", "Weekly", "07:00", "Dr. Nguyen", "2023-09-10"),
      createMedication("m2", "Calcium Carbonate", "600mg", "Twice daily", ["08:00", "18:00"], "Dr. Nguyen", "2023-09-10"),
    ],
    recentVitals: {
      bloodPressure: "130/78",
      heartRate: 74,
      temperature: 98.4,
      weight: 128,
      painLevel: 2,
      oxygenSaturation: 96,
    },
    insurancePrimary: "Medicare Part A & B",
    insuranceSecondary: "Mutual of Omaha LTC",
    monthlyRate: 5400,
    payerType: "LTC Insurance",
    aiInsights: [
      "Fall at 2:30 AM on Mar 17 with vitals stable and family notified.",
      "PT reassessment and fall prevention update due today.",
    ],
  },
  {
    id: "r-006",
    firstName: "James",
    lastName: "Nakamura",
    dateOfBirth: "1941-03-18",
    gender: "Male",
    unit: "102-A",
    careLevel: "IL",
    moveInDate: "2021-11-05",
    payerType: "Private Pay",
    monthlyRate: 3600,
    diagnoses: ["Benign Prostatic Hyperplasia", "Hypertension"],
    aiInsights: ["Independent with medication reminders only; routine PCP follow-up next week."],
  },
  {
    id: "r-007",
    firstName: "Dorothy",
    lastName: "Campbell",
    dateOfBirth: "1939-09-14",
    gender: "Female",
    unit: "MC-08",
    careLevel: "MC",
    moveInDate: "2024-01-20",
    primaryPhysician: "Dr. James Nguyen",
    emergencyContacts: [
      { name: "Richard Campbell", relation: "Son", phone: "(760) 555-1140", email: "rcampbell@email.com" },
    ],
    diagnoses: ["Parkinson's Disease", "Dementia", "Dysphagia"],
    allergies: ["Codeine"],
    dietaryRestrictions: ["Thickened Liquids", "Mechanical Soft"],
    adlScore: 25,
    fallRisk: "High",
    acuityLevel: "High",
    medications: [
      createMedication("m1", "Carbidopa-Levodopa", "25/100mg", "Three times daily", ["08:00", "14:00", "20:00"], "Dr. Nguyen", "2024-01-20"),
      createMedication("m2", "Melatonin", "3mg", "At bedtime", "21:00", "Dr. Nguyen", "2024-01-20"),
    ],
    recentVitals: {
      bloodPressure: "136/78",
      heartRate: 72,
      temperature: 98.0,
      weight: 149,
      painLevel: 1,
      oxygenSaturation: 95,
    },
    insurancePrimary: "Medicare Part A & B",
    insuranceSecondary: "Brighthouse LTC Insurance",
    monthlyRate: 9200,
    payerType: "LTC Insurance",
    aiInsights: [
      "Swallow precautions stable with no missed thickened-liquid orders this week.",
      "Evening tremor severity improved after Mar 11 medication timing adjustment.",
    ],
  },
  {
    id: "r-008",
    firstName: "Thomas",
    lastName: "Keller",
    dateOfBirth: "1944-01-09",
    gender: "Male",
    unit: "IL-09",
    careLevel: "IL",
    moveInDate: "2026-03-03",
    payerType: "Private Pay",
    monthlyRate: 3400,
    diagnoses: ["Coronary Artery Disease"],
    aiInsights: [
      "Recent move-in on Mar 3; 30-day check-in due Apr 2.",
      "Settling well into IL-09 with no service escalations.",
    ],
  },
  {
    id: "r-009",
    firstName: "Betty",
    lastName: "Anderson",
    dateOfBirth: "1937-12-01",
    gender: "Female",
    unit: "208-A",
    careLevel: "AL",
    moveInDate: "2023-02-11",
    status: "LOA",
    emergencyContacts: [
      { name: "Michael Anderson", relation: "Son", phone: "(760) 555-9012", email: "manderson@email.com" },
    ],
    diagnoses: ["Congestive Heart Failure", "Chronic Kidney Disease"],
    dietaryRestrictions: ["Cardiac Diet", "Fluid Restriction"],
    adlScore: 19,
    fallRisk: "Moderate",
    acuityLevel: "Medium",
    recentVitals: {
      bloodPressure: "132/76",
      heartRate: 74,
      temperature: 98.3,
      weight: 151,
      painLevel: 1,
      oxygenSaturation: 95,
    },
    insurancePrimary: "Blue Shield PPO",
    monthlyRate: 5000,
    payerType: "Private Pay",
    aiInsights: [
      "On approved LOA since Mar 10 after brief hospital observation stay.",
      "Return targeted for Mar 20 pending room re-inspection and medication reconciliation.",
      "Billing hold in place while leave exceeds 7 days.",
    ],
  },
  {
    id: "r-010",
    firstName: "Charles",
    lastName: "Rivera",
    dateOfBirth: "1942-05-05",
    gender: "Male",
    unit: "106-A",
    careLevel: "IL",
    moveInDate: "2020-08-14",
    payerType: "Private Pay",
    monthlyRate: 3400,
    diagnoses: ["Osteoarthritis"],
    aiInsights: ["Enjoys dining room ambassador role; no current clinical work items."],
  },
  {
    id: "r-011",
    firstName: "Frances",
    lastName: "Kowalski",
    dateOfBirth: "1938-11-22",
    gender: "Female",
    unit: "MC-15",
    careLevel: "MC",
    moveInDate: "2023-04-16",
    primaryPhysician: "Dr. James Nguyen",
    diagnoses: ["Vascular Dementia", "Type 2 Diabetes"],
    dietaryRestrictions: ["Diabetic Diet"],
    adlScore: 26,
    fallRisk: "High",
    acuityLevel: "High",
    insurancePrimary: "Medicare Part A & B",
    insuranceSecondary: "Sunrise LTC",
    monthlyRate: 8800,
    payerType: "LTC Insurance",
    aiInsights: [
      "Denied claim appeal remains open from January services.",
      "Requires cueing for mealtime completion and evening redirection.",
    ],
  },
  {
    id: "r-012",
    firstName: "George",
    lastName: "Yamamoto",
    dateOfBirth: "1940-09-28",
    gender: "Male",
    unit: "302-B",
    careLevel: "AL",
    moveInDate: "2024-05-19",
    payerType: "Medicare",
    monthlyRate: 5300,
    diagnoses: ["Chronic Kidney Disease", "Hypertension"],
    aiInsights: ["Quarterly nursing reassessment due this week."],
  },
  {
    id: "r-013",
    firstName: "Helen",
    lastName: "Okafor",
    dateOfBirth: "1943-10-03",
    gender: "Female",
    unit: "108-A",
    careLevel: "IL",
    moveInDate: "2021-09-27",
    payerType: "Private Pay",
    monthlyRate: 3700,
    diagnoses: ["Osteopenia", "GERD"],
    aiInsights: ["Active in exercise group and stable on current support plan."],
  },
  {
    id: "r-014",
    firstName: "Daniel",
    lastName: "Romero",
    dateOfBirth: "1941-06-10",
    gender: "Male",
    unit: "212-A",
    careLevel: "AL",
    moveInDate: "2025-02-18",
    payerType: "Medicare",
    monthlyRate: 5300,
    diagnoses: ["COPD", "Hypertension"],
    aiInsights: ["Uses inhaler reminders and remains stable with morning vitals checks."],
  },
  {
    id: "r-015",
    firstName: "Virginia",
    lastName: "Delgado",
    dateOfBirth: "1944-07-17",
    gender: "Female",
    unit: "210-A",
    careLevel: "AL",
    moveInDate: "2023-11-07",
    payerType: "Private Pay",
    monthlyRate: 5100,
    diagnoses: ["Hypertension", "Osteoarthritis"],
    aiInsights: ["Quarterly nursing assessment overdue and should be completed during Mar 17 rounds."],
  },
  {
    id: "r-016",
    firstName: "Arthur",
    lastName: "Johansson",
    dateOfBirth: "1938-02-19",
    gender: "Male",
    unit: "MC-20",
    careLevel: "MC",
    moveInDate: "2022-10-04",
    payerType: "Private Pay",
    monthlyRate: 8600,
    diagnoses: ["Lewy Body Dementia", "History of Falls"],
    adlScore: 25,
    fallRisk: "High",
    acuityLevel: "High",
    aiInsights: ["Collections follow-up needed on legacy private-pay balance."],
  },
  {
    id: "r-017",
    firstName: "Louise",
    lastName: "Pham",
    dateOfBirth: "1942-08-30",
    gender: "Female",
    unit: "104-B",
    careLevel: "IL",
    moveInDate: "2022-01-06",
    payerType: "Private Pay",
    monthlyRate: 3500,
    diagnoses: ["Hypothyroidism"],
    aiInsights: ["Independent with housekeeping add-on; no care escalations this month."],
  },
  {
    id: "r-018",
    firstName: "Donald",
    lastName: "Washington",
    dateOfBirth: "1939-03-09",
    gender: "Male",
    unit: "306-A",
    careLevel: "AL",
    moveInDate: "2024-09-12",
    payerType: "Medicaid",
    monthlyRate: 6200,
    diagnoses: ["Chronic Kidney Disease", "Congestive Heart Failure"],
    adlScore: 21,
    fallRisk: "Moderate",
    acuityLevel: "High",
    aiInsights: [
      "Medicaid reauthorization due Apr 1 with renal panel pending physician signature.",
      "Weight up 4 lbs this week and on clinical monitoring.",
    ],
  },
  {
    id: "r-020",
    firstName: "Edward",
    lastName: "Kim",
    dateOfBirth: "1942-09-15",
    gender: "Male",
    unit: "202-A",
    careLevel: "AL",
    moveInDate: "2024-10-01",
    payerType: "Private Pay",
    monthlyRate: 5500,
    diagnoses: ["Parkinson's Disease", "Insomnia"],
    aiInsights: ["Tremor assessment stable and sleep quality improved with bedtime routine."],
  },
  {
    id: "r-021",
    firstName: "Judith",
    lastName: "Morales",
    dateOfBirth: "1943-04-21",
    gender: "Female",
    unit: "112-A",
    careLevel: "IL",
    moveInDate: "2023-05-08",
    payerType: "Private Pay",
    monthlyRate: 3600,
    diagnoses: ["Osteoarthritis"],
    aiInsights: ["Receives weekly housekeeping support and remains fully independent."],
  },
  {
    id: "r-022",
    firstName: "Leonard",
    lastName: "Cruz",
    dateOfBirth: "1939-11-11",
    gender: "Male",
    unit: "114-B",
    careLevel: "IL",
    moveInDate: "2021-07-19",
    payerType: "Private Pay",
    monthlyRate: 3500,
    diagnoses: ["Hypertension"],
    aiInsights: ["Uses campus transportation for cardiology follow-up appointments."],
  },
  {
    id: "r-023",
    firstName: "Gloria",
    lastName: "Bennett",
    dateOfBirth: "1940-12-09",
    gender: "Female",
    unit: "116-A",
    careLevel: "IL",
    moveInDate: "2020-10-25",
    payerType: "Private Pay",
    monthlyRate: 3600,
    diagnoses: ["Osteoporosis"],
    aiInsights: ["No current alerts; participates in wellness walks daily."],
  },
  {
    id: "r-024",
    firstName: "Samuel",
    lastName: "Ortiz",
    dateOfBirth: "1941-01-15",
    gender: "Male",
    unit: "118-B",
    careLevel: "IL",
    moveInDate: "2022-06-12",
    payerType: "Private Pay",
    monthlyRate: 3600,
    diagnoses: ["Hyperlipidemia"],
    aiInsights: ["Maintains independent medication management and dining attendance."],
  },
  {
    id: "r-025",
    firstName: "Ruth",
    lastName: "O'Brien",
    dateOfBirth: "1938-08-04",
    gender: "Female",
    unit: "216-A",
    careLevel: "AL",
    moveInDate: "2024-07-15",
    payerType: "Private Pay",
    monthlyRate: 5200,
    diagnoses: ["Arthritis", "Hearing Loss"],
    aiInsights: ["Requested audiology follow-up at next primary care visit."],
  },
  {
    id: "r-026",
    firstName: "Nora",
    lastName: "Becker",
    dateOfBirth: "1937-05-29",
    gender: "Female",
    unit: "218-B",
    careLevel: "AL",
    moveInDate: "2023-12-02",
    payerType: "LTC Insurance",
    monthlyRate: 5150,
    diagnoses: ["Peripheral Neuropathy"],
    aiInsights: ["Insurer follow-up pending on 68-day claim balance."],
  },
  {
    id: "r-027",
    firstName: "Pauline",
    lastName: "Brooks",
    dateOfBirth: "1939-10-18",
    gender: "Female",
    unit: "220-A",
    careLevel: "AL",
    moveInDate: "2024-04-09",
    payerType: "Private Pay",
    monthlyRate: 5300,
    diagnoses: ["Type 2 Diabetes", "Macular Degeneration"],
    aiInsights: ["Meal supervision note updated after low appetite last weekend."],
  },
  {
    id: "r-028",
    firstName: "Victor",
    lastName: "Salazar",
    dateOfBirth: "1940-06-27",
    gender: "Male",
    unit: "222-B",
    careLevel: "AL",
    moveInDate: "2025-01-14",
    payerType: "Medicare",
    monthlyRate: 5500,
    diagnoses: ["COPD"],
    aiInsights: ["Respiratory status stable; inhaler refill queued for Mar 20."],
  },
  {
    id: "r-029",
    firstName: "Grace",
    lastName: "Lawson",
    dateOfBirth: "1941-02-08",
    gender: "Female",
    unit: "224-A",
    careLevel: "AL",
    moveInDate: "2024-08-22",
    payerType: "LTC Insurance",
    monthlyRate: 5350,
    diagnoses: ["CHF", "Arthritis"],
    aiInsights: ["Morning edema check added to care plan after weekend weight gain."],
  },
  {
    id: "r-030",
    firstName: "Omar",
    lastName: "Haddad",
    dateOfBirth: "1942-11-03",
    gender: "Male",
    unit: "226-B",
    careLevel: "AL",
    moveInDate: "2024-03-11",
    payerType: "Private Pay",
    monthlyRate: 5450,
    diagnoses: ["Hypertension", "GERD"],
    aiInsights: ["Stable vitals and no open family issues."],
  },
  {
    id: "r-031",
    firstName: "Elaine",
    lastName: "Foster",
    dateOfBirth: "1938-03-24",
    gender: "Female",
    unit: "228-A",
    careLevel: "AL",
    moveInDate: "2023-06-01",
    payerType: "Private Pay",
    monthlyRate: 5200,
    diagnoses: ["Hypertension"],
    aiInsights: ["Nighttime toileting assist remains on schedule."],
  },
  {
    id: "r-032",
    firstName: "Henry",
    lastName: "Castillo",
    dateOfBirth: "1941-12-14",
    gender: "Male",
    unit: "230-B",
    careLevel: "AL",
    moveInDate: "2024-02-06",
    payerType: "Medicaid",
    monthlyRate: 5100,
    diagnoses: ["Diabetes", "Neuropathy"],
    aiInsights: ["Routine foot check scheduled during weekly diabetic review."],
  },
  {
    id: "r-033",
    firstName: "Alma",
    lastName: "Reyes",
    dateOfBirth: "1937-09-17",
    gender: "Female",
    unit: "232-A",
    careLevel: "AL",
    moveInDate: "2023-10-10",
    payerType: "Private Pay",
    monthlyRate: 5250,
    diagnoses: ["Arthritis", "Anxiety"],
    aiInsights: ["PRN anxiety medication used once this week without escalation."],
  },
  {
    id: "r-034",
    firstName: "Clara",
    lastName: "Benson",
    dateOfBirth: "1939-04-30",
    gender: "Female",
    unit: "304-A",
    careLevel: "AL",
    moveInDate: "2024-05-27",
    payerType: "LTC Insurance",
    monthlyRate: 5400,
    diagnoses: ["CHF", "Chronic Pain"],
    aiInsights: ["Therapy continuation authorization approved through April."],
  },
  {
    id: "r-035",
    firstName: "Irene",
    lastName: "Chen",
    dateOfBirth: "1943-07-07",
    gender: "Female",
    unit: "308-B",
    careLevel: "AL",
    moveInDate: "2024-01-18",
    payerType: "Private Pay",
    monthlyRate: 5150,
    diagnoses: ["Glaucoma", "Osteoarthritis"],
    aiInsights: ["No acute issues; ophthalmology transport booked for Mar 24."],
  },
  {
    id: "r-036",
    firstName: "Martin",
    lastName: "Ellis",
    dateOfBirth: "1940-10-30",
    gender: "Male",
    unit: "312-B",
    careLevel: "AL",
    moveInDate: "2024-09-09",
    payerType: "Medicare",
    monthlyRate: 5500,
    diagnoses: ["COPD", "Sleep Apnea"],
    aiInsights: ["CPAP compliance noted at 92% this month."],
  },
  {
    id: "r-037",
    firstName: "June",
    lastName: "Park",
    dateOfBirth: "1941-08-13",
    gender: "Female",
    unit: "314-A",
    careLevel: "AL",
    moveInDate: "2025-02-05",
    payerType: "Private Pay",
    monthlyRate: 5250,
    diagnoses: ["Mild Cognitive Impairment", "Hypertension"],
    aiInsights: ["Remains appropriate for AL with monthly cognition check-ins."],
  },
  {
    id: "r-038",
    firstName: "Ralph",
    lastName: "Mercer",
    dateOfBirth: "1938-06-06",
    gender: "Male",
    unit: "316-B",
    careLevel: "AL",
    moveInDate: "2024-11-21",
    payerType: "LTC Insurance",
    monthlyRate: 5350,
    diagnoses: ["Stroke History", "Fall Risk"],
    aiInsights: ["Requires standby assist for transfers but no new incidents this week."],
  },
  {
    id: "r-039",
    firstName: "Sofia",
    lastName: "Alvarez",
    dateOfBirth: "1942-02-25",
    gender: "Female",
    unit: "318-A",
    careLevel: "AL",
    moveInDate: "2025-01-05",
    payerType: "Private Pay",
    monthlyRate: 5200,
    diagnoses: ["Hypertension", "Arthritis"],
    aiInsights: ["Stable with medication reminders and afternoon ambulation support."],
  },
  {
    id: "r-040",
    firstName: "Vivian",
    lastName: "Pope",
    dateOfBirth: "1937-03-15",
    gender: "Female",
    unit: "MC-09",
    careLevel: "MC",
    moveInDate: "2023-07-28",
    payerType: "LTC Insurance",
    monthlyRate: 7900,
    diagnoses: ["Dementia", "Anxiety"],
    aiInsights: ["Redirects well during sundowning with music intervention."],
  },
  {
    id: "r-041",
    firstName: "Esther",
    lastName: "Ruiz",
    dateOfBirth: "1936-12-18",
    gender: "Female",
    unit: "MC-10",
    careLevel: "MC",
    moveInDate: "2022-09-30",
    payerType: "Medicaid",
    monthlyRate: 8000,
    diagnoses: ["Dementia", "Diabetes"],
    aiInsights: ["Blood sugar check protocol current with no missed readings this week."],
  },
  {
    id: "r-042",
    firstName: "Calvin",
    lastName: "Lee",
    dateOfBirth: "1939-01-20",
    gender: "Male",
    unit: "MC-11",
    careLevel: "MC",
    moveInDate: "2023-02-14",
    payerType: "Medicare",
    monthlyRate: 7600,
    diagnoses: ["Dementia", "Atrial Fibrillation"],
    aiInsights: ["No overnight exit-seeking episodes since weekend medication review."],
  },
  {
    id: "r-043",
    firstName: "Ruby",
    lastName: "Hart",
    dateOfBirth: "1938-04-03",
    gender: "Female",
    unit: "MC-13",
    careLevel: "MC",
    moveInDate: "2024-01-11",
    payerType: "LTC Insurance",
    monthlyRate: 8100,
    diagnoses: ["Mixed Dementia"],
    aiInsights: ["High-acuity resident benefiting from smaller evening group activities."],
  },
  {
    id: "r-044",
    firstName: "Hector",
    lastName: "Silva",
    dateOfBirth: "1937-10-10",
    gender: "Male",
    unit: "MC-14",
    careLevel: "MC",
    moveInDate: "2022-12-08",
    payerType: "Medicaid",
    monthlyRate: 7700,
    diagnoses: ["Dementia", "Hypertension"],
    aiInsights: ["Requires full cueing for ADLs but no acute changes this week."],
  },
  {
    id: "r-045",
    firstName: "Lucille",
    lastName: "Webb",
    dateOfBirth: "1938-07-01",
    gender: "Female",
    unit: "MC-16",
    careLevel: "MC",
    moveInDate: "2023-03-19",
    payerType: "Private Pay",
    monthlyRate: 7900,
    diagnoses: ["Dementia", "Depression"],
    aiInsights: ["Responding well to structured morning routines and family photo cues."],
  },
  {
    id: "r-046",
    firstName: "Bernard",
    lastName: "Ross",
    dateOfBirth: "1937-11-05",
    gender: "Male",
    unit: "MC-17",
    careLevel: "MC",
    moveInDate: "2023-08-07",
    payerType: "Medicare",
    monthlyRate: 7800,
    diagnoses: ["Dementia", "CHF"],
    aiInsights: ["Fluid watch continues with no edema increase in past 72 hours."],
  },
  {
    id: "r-047",
    firstName: "Mei",
    lastName: "Lin",
    dateOfBirth: "1940-05-16",
    gender: "Female",
    unit: "MC-19",
    careLevel: "MC",
    moveInDate: "2024-06-03",
    payerType: "LTC Insurance",
    monthlyRate: 8000,
    diagnoses: ["Dementia", "Hypertension"],
    aiInsights: ["Evening reorientation plan remains effective with family voice recordings."],
  },
]

const unoccupiedUnits: UnoccupiedUnitSeed[] = [
  {
    unit: "204-B",
    careLevel: "AL",
    monthlyRate: 5400,
    state: "blocked",
    residentName: "George Sullivan",
    moveInDate: "Mar 19",
    note: "HVAC repair pending 3 days; move-in blocked",
  },
  {
    unit: "310-A",
    careLevel: "AL",
    monthlyRate: 5100,
    state: "reserved",
    residentName: "Catherine Moore",
    moveInDate: "Mar 22",
    note: "Reserved for Mar 22 move-in; family orientation still pending",
  },
  {
    unit: "MC-18",
    careLevel: "MC",
    monthlyRate: 7900,
    state: "vacant-ready",
    residentName: null,
    note: "Vacant-ready memory care suite",
  },
  {
    unit: "MC-21",
    careLevel: "MC",
    monthlyRate: 8000,
    state: "vacant-ready",
    residentName: null,
    note: "Vacant-ready memory care suite",
  },
]

const prospects: ProspectSeed[] = [
  {
    id: "adm-001",
    name: "George Sullivan",
    careLevel: "AL",
    stage: "move-in-scheduled",
    unit: "204-B",
    moveInDate: "Mar 19",
    source: "family",
    referralDate: "Feb 28",
    owner: OXNARD_OWNER,
    nextAction: "Escalate HVAC repair and confirm family orientation timing.",
    urgency: "critical",
    blockers: ["HVAC repair pending 3 days"],
    blocked: true,
    readiness: {
      roomReady: false,
      maintenanceComplete: false,
      paperworkSigned: true,
      clinicalAssessment: true,
      physicianForms: true,
      familyOrientation: false,
      pharmacySetup: false,
    },
    aiAction: {
      label: "Escalate Maintenance",
      description: "HVAC repair is blocking a $5,400/mo move-in scheduled for Mar 19.",
    },
    revenue: 5400,
  },
  {
    id: "adm-002",
    name: "Catherine Moore",
    careLevel: "AL",
    stage: "ready-for-move-in",
    unit: "310-A",
    moveInDate: "Mar 22",
    source: "family",
    referralDate: "Mar 1",
    owner: OXNARD_OWNER,
    nextAction: "Finalize family orientation before Mar 20.",
    urgency: "high",
    blockers: [],
    blocked: false,
    readiness: {
      roomReady: true,
      maintenanceComplete: true,
      paperworkSigned: true,
      clinicalAssessment: true,
      physicianForms: true,
      familyOrientation: false,
      pharmacySetup: true,
    },
    revenue: 5100,
  },
  {
    id: "adm-003",
    name: "Patricia Hughes",
    careLevel: "MC",
    stage: "approved-pending-docs",
    unit: null,
    moveInDate: null,
    source: "physician",
    referralDate: "Mar 6",
    owner: OXNARD_OWNER,
    nextAction: "Follow up on unsigned admission packet and pharmacy setup.",
    urgency: "high",
    blockers: ["Admission packet unsigned >48h", "Pharmacy setup pending"],
    blocked: false,
    readiness: {
      roomReady: null,
      maintenanceComplete: null,
      paperworkSigned: false,
      clinicalAssessment: true,
      physicianForms: true,
      familyOrientation: false,
      pharmacySetup: false,
    },
    aiAction: {
      label: "Draft Family Reminder",
      description: "Admission packet has been unsigned for 48 hours and move-in planning is slipping.",
    },
    revenue: 8200,
  },
  {
    id: "adm-004",
    name: "William Park",
    careLevel: "AL",
    stage: "assessment",
    unit: null,
    moveInDate: null,
    source: "family",
    referralDate: "Mar 10",
    owner: OXNARD_OWNER,
    nextAction: "Schedule clinical assessment after completed tour.",
    urgency: "medium",
    blockers: [],
    blocked: false,
    readiness: {
      roomReady: null,
      maintenanceComplete: null,
      paperworkSigned: false,
      clinicalAssessment: false,
      physicianForms: false,
      familyOrientation: false,
      pharmacySetup: null,
    },
  },
  {
    id: "adm-005",
    name: "James Barrett",
    careLevel: "MC",
    stage: "inquiry",
    unit: null,
    moveInDate: null,
    source: "hospital",
    referralDate: "Mar 15",
    owner: OXNARD_OWNER,
    nextAction: "Complete intake screening and confirm payor benefits.",
    urgency: "medium",
    blockers: [],
    blocked: false,
    readiness: {
      roomReady: null,
      maintenanceComplete: null,
      paperworkSigned: null,
      clinicalAssessment: null,
      physicianForms: null,
      familyOrientation: null,
      pharmacySetup: null,
    },
  },
  {
    id: "adm-006",
    name: "Rosa Mendoza",
    careLevel: "AL",
    stage: "assessment",
    unit: null,
    moveInDate: null,
    source: "agency",
    referralDate: "Mar 11",
    owner: OXNARD_OWNER,
    nextAction: "Complete nurse assessment and confirm physician packet before Thursday.",
    urgency: "medium",
    blockers: ["Nurse assessment not yet completed"],
    blocked: false,
    readiness: {
      roomReady: null,
      maintenanceComplete: null,
      paperworkSigned: null,
      clinicalAssessment: false,
      physicianForms: false,
      familyOrientation: false,
      pharmacySetup: null,
    },
    revenue: 5300,
  },
  {
    id: "adm-007",
    name: "Linda Carver",
    careLevel: "AL",
    stage: "inquiry",
    unit: null,
    moveInDate: null,
    source: "website",
    referralDate: "Mar 16",
    owner: OXNARD_OWNER,
    nextAction: "Call family within 24 hours and confirm tour date.",
    urgency: "low",
    blockers: [],
    blocked: false,
    readiness: {
      roomReady: null,
      maintenanceComplete: null,
      paperworkSigned: null,
      clinicalAssessment: null,
      physicianForms: null,
      familyOrientation: null,
      pharmacySetup: null,
    },
    revenue: 5000,
  },
  {
    id: "adm-008",
    name: "Omar Bennett",
    careLevel: "MC",
    stage: "approved-pending-docs",
    unit: null,
    moveInDate: null,
    source: "hospital",
    referralDate: "Mar 8",
    owner: OXNARD_OWNER,
    nextAction: "Collect signed admission packet and finalize pharmacy profile.",
    urgency: "high",
    blockers: ["Admission packet awaiting family signature", "Pharmacy profile pending"],
    blocked: false,
    readiness: {
      roomReady: null,
      maintenanceComplete: null,
      paperworkSigned: false,
      clinicalAssessment: true,
      physicianForms: true,
      familyOrientation: false,
      pharmacySetup: false,
    },
    aiAction: {
      label: "Draft Signature Reminder",
      description: "Packet is approved clinically but cannot progress until family signature is received.",
    },
    revenue: 8100,
  },
]

const oxnardResidents = residentSeeds.map(buildResident)

const oxnardUnits = [
  ...oxnardResidents.map((resident, index) => ({
    id: `unit-${String(index + 1).padStart(2, "0")}`,
    unit: resident.unitNumber,
    building: getBuildingForCareLevel(resident.shortCareLevel),
    floor: resident.floor,
    type: getUnitType(resident.shortCareLevel),
    careLevel: resident.shortCareLevel,
    status: "Occupied" as const,
    resident: resident.fullName,
    monthlyRate: resident.monthlyRate,
    note: resident.status === "LOA" ? "Occupied on approved LOA through Mar 20" : undefined,
  })),
  ...unoccupiedUnits.map((unit, index) => ({
    id: `unit-${String(oxnardResidents.length + index + 1).padStart(2, "0")}`,
    unit: unit.unit,
    building: getBuildingForCareLevel(unit.careLevel),
    floor: getFloor(unit.unit, unit.careLevel),
    type: getUnitType(unit.careLevel),
    careLevel: unit.careLevel,
    status: toInventoryStatus(unit.state),
    resident: unit.state === "reserved" ? unit.residentName : null,
    monthlyRate: unit.monthlyRate,
    note: unit.note,
  })),
]

const residentById = new Map(oxnardResidents.map((resident) => [resident.id, resident]))
const residentByName = new Map(oxnardResidents.map((resident) => [resident.fullName, resident]))
const prospectByName = new Map(prospects.map((prospect) => [prospect.name, prospect]))
const unitByNumber = new Map(oxnardUnits.map((unit) => [unit.unit, unit]))

const payerMix = buildPayerMix(oxnardResidents)
const census = buildCensus(oxnardResidents)
const monthlyRevenue = oxnardResidents.reduce((sum, resident) => sum + resident.monthlyRate, 0)

const oxnardSnapshot: FacilitySnapshot = {
  operatingDate: OPERATING_DATE,
  residents: oxnardResidents,
  prospects,
  units: oxnardUnits,
  census,
  totalUnits: oxnardUnits.length,
  monthlyRevenue,
  payerMix,
  residentById,
  residentByName,
  prospectByName,
  unitByNumber,
}

assertSnapshotInvariants(oxnardSnapshot)

export function getOxnardResidents(): Resident[] {
  return oxnardSnapshot.residents
}

export function getOxnardResident(residentId: string): Resident | undefined {
  return oxnardSnapshot.residentById.get(residentId)
}

export function getOxnardUnits(): UnitInventoryRecord[] {
  return oxnardSnapshot.units
}

export function getOxnardSnapshot(): FacilitySnapshot {
  return oxnardSnapshot
}

export function buildOxnardAdmissionsData(): AdmissionsData {
  const summary = {
    activeReferrals: prospects.length,
    scheduledMoveIns: prospects.filter((prospect) => prospect.stage === "move-in-scheduled").length,
    blockedMoveIns: prospects.filter((prospect) => prospect.blocked).length,
    paperworkPending: prospects.filter((prospect) => prospect.readiness.paperworkSigned === false).length,
    clinicalReviewPending: prospects.filter(
      (prospect) =>
        prospect.readiness.clinicalAssessment !== true ||
        prospect.readiness.physicianForms !== true,
    ).length,
    revenueAtRisk: prospects
      .filter((prospect) => prospect.blocked)
      .reduce((sum, prospect) => sum + (prospect.revenue ?? 0), 0),
  }

  const recentAdmissions = [
    buildRecentAdmission("adm-ra-001", "r-001", "Mar 26", "Mar 16", "Pending IT setup"),
    buildRecentAdmission("adm-ra-002", "r-002", "Mar 22", "Mar 18", "Active"),
    buildRecentAdmission("adm-ra-003", "r-008", "Apr 2", null, "Active"),
  ]

  return {
    summary,
    aiSignals: [
      "George Sullivan move-in is blocked by 204-B HVAC work with $5,400/mo at risk.",
      "Two approved referrals are stalled in pending-docs because signatures and pharmacy setup are still open.",
      "Four active referrals are still in early-stage clinical review across inquiry and assessment.",
      "Eleanor Vance initial care plan is due Mar 26 and portal onboarding remains open.",
    ],
    prospects: prospects.map(toAdmissionProspect),
    recentAdmissions,
  }
}

export function buildOxnardBillingData(): BillingData {
  const careLevelWatch = buildOxnardCareLevelWatchData()
  const outstandingAccounts: OutstandingAccount[] = [
    {
      id: "ar-001",
      resident: "Robert Garcia",
      unit: "305-A",
      payer: "Medicare",
      balance: 5800,
      daysOutstanding: 12,
      lastPayment: "Feb 1, 2026",
      status: "Current",
      note: "Post-hospital claim submitted Mar 5 and still pending adjudication.",
    },
    {
      id: "ar-002",
      resident: "Donald Washington",
      unit: "306-A",
      payer: "Medicaid",
      balance: 2400,
      daysOutstanding: 14,
      lastPayment: "Feb 3, 2026",
      status: "Current",
      note: "Reauthorization packet due Apr 1.",
    },
    {
      id: "ar-003",
      resident: "George Yamamoto",
      unit: "302-B",
      payer: "Medicare",
      balance: 2600,
      daysOutstanding: 19,
      lastPayment: "Feb 1, 2026",
      status: "Current",
      note: "Secondary review pending after corrected claim submission.",
    },
    {
      id: "ar-004",
      resident: "Harold Mitchell",
      unit: "MC-12",
      payer: "LTC Insurance",
      balance: 3200,
      daysOutstanding: 34,
      lastPayment: "Jan 15, 2026",
      status: "Follow Up",
      note: "Claim resubmitted with updated memory care documentation.",
    },
    {
      id: "ar-005",
      resident: "Margaret Thompson",
      unit: "214-B",
      payer: "LTC Insurance",
      balance: 2400,
      daysOutstanding: 37,
      lastPayment: "Jan 28, 2026",
      status: "Follow Up",
      note: "Supplemental claim awaiting family signature.",
    },
    {
      id: "ar-006",
      resident: "Frances Kowalski",
      unit: "MC-15",
      payer: "LTC Insurance",
      balance: 2600,
      daysOutstanding: 63,
      lastPayment: "Dec 20, 2025",
      status: "Past Due",
      note: "Denied claim appeal filed Mar 10.",
    },
    {
      id: "ar-007",
      resident: "Nora Becker",
      unit: "218-B",
      payer: "LTC Insurance",
      balance: 2000,
      daysOutstanding: 68,
      lastPayment: "Dec 18, 2025",
      status: "Past Due",
      note: "Insurer requested supplemental ADL documentation.",
    },
    {
      id: "ar-008",
      resident: "Arthur Johansson",
      unit: "MC-20",
      payer: "Private Pay",
      balance: 2450,
      daysOutstanding: 97,
      lastPayment: "Nov 15, 2025",
      status: "Collections",
      note: "Family payment plan proposal sent Mar 12.",
    },
  ]

  const arAging = [
    { label: "Current", amount: 10800, count: 3 },
    { label: "30 days", amount: 5600, count: 2 },
    { label: "60 days", amount: 4600, count: 2 },
    { label: "90+ days", amount: 2450, count: 1 },
  ]

  const revenueAtRisk = 10400

  return {
    summary: {
      monthlyRevenue,
      collectionsRate: 96.1,
      outstandingAR: outstandingAccounts.reduce((sum, account) => sum + account.balance, 0),
      revenueAtRisk,
    },
    aiSignals: [
      "George Sullivan move-in delay is holding back $5,400 in monthly revenue.",
      "Betty Anderson LOA hold leaves $5,000 of temporary March revenue exposure.",
      `${careLevelWatch.summary.pendingBillingUpdates} care-level updates still need billing posting to capture $${careLevelWatch.summary.monthlyRevenuePendingBilling.toLocaleString()} in recurring revenue.`,
      "Four long-term-care balances require follow-up before month-end close.",
    ],
    alerts: [
      {
        id: "ba-001",
        severity: "critical",
        text: "204-B HVAC is blocking George Sullivan's Mar 19 move-in and delaying $5,400/mo.",
        resident: "George Sullivan",
        unit: "204-B",
        revenueImpact: 5400,
        aiAction: {
          label: "Escalate Maintenance",
          description: "Operations escalation is needed today to protect the Mar 19 start date.",
        },
      },
      {
        id: "ba-002",
        severity: "high",
        text: "Betty Anderson has been on LOA since Mar 10 with a $5,000 monthly hold until her Mar 20 return.",
        resident: "Betty Anderson",
        unit: "208-A",
        revenueImpact: 5000,
      },
      {
        id: "ba-003",
        severity: "medium",
        text: "Donald Washington's Medicaid reauthorization packet is due Apr 1 and must be submitted this week.",
        resident: "Donald Washington",
        unit: "306-A",
        revenueImpact: 6200,
      },
      {
        id: "ba-004",
        severity: "high",
        text: "Margaret Thompson and Eleanor Vance both have approved care-level updates that are not yet reflected in billing.",
        revenueImpact: careLevelWatch.summary.monthlyRevenuePendingBilling,
        aiAction: {
          label: "Post Care Updates",
          description: "Billing should not wait on month-end to capture clinically approved support addenda.",
        },
      },
    ],
    arAging,
    payerMix: oxnardSnapshot.payerMix,
    recentTransactions: [
      transaction("tx-001", "Eleanor Vance", "204-A", 5200, "Monthly Rent", "Mar 1", "Paid"),
      transaction("tx-002", "Robert Garcia", "305-A", 5800, "Medicare Claim", "Mar 5", "Pending"),
      transaction("tx-003", "Harold Mitchell", "MC-12", 7800, "LTC Insurance", "Mar 1", "Paid"),
      transaction("tx-004", "Donald Washington", "306-A", 6200, "Medicaid Claim", "Mar 3", "Pending"),
      transaction("tx-005", "Margaret Thompson", "214-B", 5400, "LTC Insurance", "Mar 1", "Paid"),
      transaction("tx-006", "Thomas Keller", "IL-09", 3400, "Monthly Rent", "Mar 1", "Paid"),
    ],
    outstandingAccounts,
  }
}

export function buildOxnardOperationsData(): OperationsData {
  const workOrders: WorkOrder[] = [
    {
      id: "wo-001",
      unit: "204-B",
      area: "AL Wing",
      issue: "HVAC compressor replacement",
      category: "HVAC",
      daysPending: 3,
      priority: "critical",
      status: "waiting-vendor",
      assignee: "Mark Davis",
      nextAction: "Confirm contractor arrival window before noon to preserve Mar 19 move-in.",
      blocksMoveIn: true,
      moveInResident: "George Sullivan",
      revenueImpact: 5400,
      aiAction: {
        label: "Escalate to Director",
        description: "Critical move-in blocker has crossed the 72-hour mark.",
      },
    },
    {
      id: "wo-002",
      unit: "MC Common Area",
      area: "Memory Care",
      issue: "Ceiling tile water stain",
      category: "Facilities",
      daysPending: 2,
      priority: "high",
      status: "open",
      assignee: "Mark Davis",
      nextAction: "Inspect source and document remediation plan before evening shift.",
      blocksMoveIn: false,
    },
    {
      id: "wo-003",
      unit: "212-A",
      area: "AL Wing",
      issue: "Bathroom grab bar loose",
      category: "Safety",
      daysPending: 1,
      priority: "high",
      status: "in-progress",
      assignee: "Maintenance Tech",
      nextAction: "Complete repair today and close safety check.",
      blocksMoveIn: false,
    },
    {
      id: "wo-004",
      unit: "MC Wing",
      area: "Memory Care",
      issue: "Exit alarm intermittent",
      category: "Safety",
      daysPending: 4,
      priority: "medium",
      status: "waiting-parts",
      assignee: "Mark Davis",
      nextAction: "Replacement sensor arrives Mar 18; maintain manual exit checks until install.",
      blocksMoveIn: false,
    },
    {
      id: "wo-005",
      unit: "Kitchen",
      area: "Facility",
      issue: "Walk-in refrigerator temp fluctuation",
      category: "Equipment",
      daysPending: 1,
      priority: "medium",
      status: "open",
      assignee: "Mark Davis",
      nextAction: "Log temperature variance and call vendor if not stabilized by morning.",
      blocksMoveIn: false,
    },
    {
      id: "wo-006",
      unit: "AL Common Area",
      area: "AL Wing",
      issue: "Housekeeping deep clean needed",
      category: "Housekeeping",
      daysPending: 0,
      priority: "low",
      status: "open",
      assignee: "Housekeeping",
      nextAction: "Schedule after lunch round once staffing is confirmed.",
      blocksMoveIn: false,
    },
  ]

  const compliance: ComplianceItem[] = [
    {
      id: "comp-001",
      title: "Fire extinguisher inspection",
      area: "Building A",
      dueDate: "Mar 10",
      daysOverdue: 7,
      category: "Fire Safety",
      status: "overdue",
      nextAction: "Schedule certified inspector before Mar 19.",
    },
    {
      id: "comp-002",
      title: "Emergency generator load test",
      area: "Facility",
      dueDate: "Mar 12",
      daysOverdue: 5,
      category: "Emergency Systems",
      status: "overdue",
      nextAction: "Confirm electrician and document result same day.",
    },
    {
      id: "comp-003",
      title: "Dietary sanitation audit",
      area: "Kitchen",
      dueDate: "Mar 14",
      daysOverdue: 3,
      category: "Health & Safety",
      status: "overdue",
      nextAction: "Complete joint audit with dietary director before Friday.",
    },
    {
      id: "comp-004",
      title: "Elevator annual certification",
      area: "Building A",
      dueDate: "Mar 28",
      daysOverdue: 0,
      category: "Safety",
      status: "due-soon",
      nextAction: "Vendor confirmed for Mar 25.",
    },
  ]

  const unitReadiness: UnitReadiness[] = [
    {
      id: "ur-001",
      unit: "204-B",
      residentName: "George Sullivan",
      careLevel: "AL",
      moveInDate: "Mar 19",
      status: "blocked",
      blockers: ["HVAC repair pending 3 days"],
      checklist: {
        roomReady: false,
        maintenanceComplete: false,
        paperworkSigned: true,
        clinicalAssessment: true,
        pharmacySetup: false,
        familyOrientation: false,
      },
    },
    {
      id: "ur-002",
      unit: "310-A",
      residentName: "Catherine Moore",
      careLevel: "AL",
      moveInDate: "Mar 22",
      status: "in-prep",
      blockers: ["Family orientation pending"],
      checklist: {
        roomReady: true,
        maintenanceComplete: true,
        paperworkSigned: true,
        clinicalAssessment: true,
        pharmacySetup: true,
        familyOrientation: false,
      },
    },
    {
      id: "ur-003",
      unit: "MC-18",
      residentName: null,
      careLevel: "MC",
      moveInDate: null,
      status: "ready",
      blockers: [],
      checklist: {
        roomReady: true,
        maintenanceComplete: true,
        paperworkSigned: true,
        clinicalAssessment: true,
        pharmacySetup: true,
        familyOrientation: true,
      },
    },
    {
      id: "ur-004",
      unit: "MC-21",
      residentName: null,
      careLevel: "MC",
      moveInDate: null,
      status: "ready",
      blockers: [],
      checklist: {
        roomReady: true,
        maintenanceComplete: true,
        paperworkSigned: true,
        clinicalAssessment: true,
        pharmacySetup: true,
        familyOrientation: true,
      },
    },
  ]

  return {
    summary: {
      openWorkOrders: workOrders.length,
      criticalCount: workOrders.filter((item) => item.priority === "critical").length,
      complianceOverdue: compliance.filter((item) => item.status === "overdue").length,
      blockedUnits: unitReadiness.filter((item) => item.status === "blocked").length,
      revenueAtRisk: workOrders.reduce((sum, item) => sum + (item.revenueImpact ?? 0), 0),
      avgResolutionDays: 1.8,
    },
    aiSignals: [
      "204-B HVAC remains the highest-priority operational blocker because it holds a Mar 19 move-in.",
      "Three compliance items are already overdue with survey prep underway.",
      "Mark Davis is nearing overtime, so non-urgent evening work should be deferred.",
    ],
    workOrders,
    compliance,
    unitReadiness,
    handoff: [
      { id: "oh-1", color: "#EF4444", text: "204-B HVAC remains critical; contractor callback overdue and Sullivan move-in is at risk." },
      { id: "oh-2", color: "#EF4444", text: "Three compliance items remain overdue ahead of anticipated April survey window." },
      { id: "oh-3", color: "#F59E0B", text: "Mark Davis is at 38/40 hours; defer non-urgent evening maintenance work." },
      { id: "oh-4", color: "#3B82F6", text: "MC exit alarm sensor ETA remains Mar 18 with manual checks in place until install." },
    ],
  }
}

export function buildOxnardTransitionsData(): TransitionsData {
  const activeTransitions: Transition[] = [
    {
      id: "tr-001",
      resident: "George Sullivan",
      unit: "204-B",
      careLevel: "AL",
      type: "move-in",
      status: "blocked",
      date: "Mar 19",
      blockers: ["HVAC repair pending 3 days"],
      nextAction: "Escalate HVAC vendor and confirm pharmacy setup once repair window is locked.",
      owner: OXNARD_OWNER,
      crossFunctional: ["maintenance", "admissions", "pharmacy", "family"],
      aiAction: {
        label: "Escalate to Director",
        description: "A critical maintenance blocker is threatening the Mar 19 move-in date.",
      },
    },
    {
      id: "tr-002",
      resident: "Catherine Moore",
      unit: "310-A",
      careLevel: "AL",
      type: "move-in",
      status: "scheduled",
      date: "Mar 22",
      blockers: [],
      nextAction: "Complete family orientation and welcome packet before Friday.",
      owner: OXNARD_OWNER,
      crossFunctional: ["admissions", "family"],
    },
    {
      id: "tr-003",
      resident: "Betty Anderson",
      unit: "208-A",
      careLevel: "AL",
      type: "loa",
      status: "in-progress",
      date: "Mar 20",
      blockers: [],
      nextAction: "Complete room re-inspection and medication reconciliation ahead of return.",
      owner: "Jennifer Adams RN",
      crossFunctional: ["clinical", "pharmacy", "billing"],
    },
    {
      id: "tr-004",
      resident: "Robert Garcia",
      unit: "305-A",
      careLevel: "AL",
      type: "hospital-return",
      status: "in-progress",
      date: "Mar 31",
      blockers: [],
      nextAction: "Finish 30-day INTERACT follow-up and close family medication concern.",
      owner: "Dr. Sarah Patel",
      crossFunctional: ["clinical", "pharmacy", "billing", "family"],
    },
  ]

  const recentCompletions: Transition[] = [
    completedTransition("tr-c01", "r-001", "move-in", "Mar 12", "Finalize initial care plan by Mar 26", ["admissions", "clinical"]),
    completedTransition("tr-c02", "r-002", "move-in", "Mar 8", "Behavioral assessment refresh due Mar 18", ["admissions", "clinical"]),
    completedTransition("tr-c03", "r-008", "move-in", "Mar 3", "30-day check-in due Apr 2", ["admissions"]),
  ]

  return {
    summary: {
      activeTransitions: activeTransitions.length,
      blocked: activeTransitions.filter((item) => item.status === "blocked").length,
      completingThisWeek: activeTransitions.filter((item) => ["Mar 19", "Mar 20", "Mar 22"].includes(item.date)).length,
      recentlyCompleted: recentCompletions.length,
    },
    aiSignals: [
      "George Sullivan remains blocked by 204-B HVAC and needs same-day escalation.",
      "Betty Anderson return is targeted for Mar 20 with billing, room prep, and med reconciliation aligned.",
      "Robert Garcia's 30-day post-hospital assessment is due Mar 31 and should stay on the active transition board.",
    ],
    activeTransitions,
    recentCompletions,
  }
}

export function buildOxnardCommunicationsData(): CommunicationsData {
  const threads: CommunicationsThread[] = [
    {
      id: "comm-f1",
      category: "family",
      subject: "Furosemide dosage change and side effects",
      participants: ["Linda Garcia"],
      residentId: "r-004",
      residentName: "Robert Garcia",
      room: "305-A",
      urgency: "high",
      status: "needs-response",
      owner: "Jennifer Adams RN",
      nextAction: "Review with Dr. Patel and send same-day family explanation.",
      lastMessageTime: "Mar 16, 8:15 AM",
      lastMessagePreview:
        "I need clarification on Robert's Furosemide dosage change and what side effects we should watch for.",
      channel: "portal",
      unread: true,
    },
    {
      id: "comm-f2",
      category: "family",
      subject: "Post-fall PT reassessment update request",
      participants: ["James Thompson"],
      residentId: "r-005",
      residentName: "Margaret Thompson",
      room: "214-B",
      urgency: "high",
      status: "needs-response",
      owner: "Jennifer Adams RN",
      nextAction: "Confirm PT timing and return James Thompson's call before noon.",
      lastMessageTime: "Mar 17, 8:05 AM",
      lastMessagePreview:
        "Please let me know what the PT reassessment plan is after this morning's fall incident.",
      channel: "phone",
      unread: true,
    },
    {
      id: "comm-f3",
      category: "family",
      subject: "Care conference request for increased evening agitation",
      participants: ["Susan Mitchell"],
      residentId: "r-002",
      residentName: "Harold Mitchell",
      room: "MC-12",
      urgency: "medium",
      status: "in-progress",
      owner: OXNARD_OWNER,
      nextAction: "Lock Thursday 2 PM conference slot with Dr. Nguyen and nursing.",
      lastMessageTime: "Mar 16, 3:30 PM",
      lastMessagePreview:
        "Harold's evening agitation has increased, and we need to review the care plan together.",
      channel: "portal",
      unread: false,
    },
    {
      id: "comm-f4",
      category: "family",
      subject: "Move-in orientation follow-up and portal access",
      participants: ["Michael Vance"],
      residentId: "r-001",
      residentName: "Eleanor Vance",
      room: "204-A",
      urgency: "medium",
      status: "in-progress",
      owner: OXNARD_OWNER,
      nextAction: "Send portal credentials and confirm visiting schedule walkthrough.",
      lastMessageTime: "Mar 14, 1:20 PM",
      lastMessagePreview:
        "Thanks for the orientation packet. We still need portal credentials and a quick walkthrough of visiting rules.",
      channel: "email",
      unread: false,
    },
    {
      id: "comm-f5",
      category: "family",
      subject: "Medication timing update appreciated",
      participants: ["Richard Campbell"],
      residentId: "r-007",
      residentName: "Dorothy Campbell",
      room: "MC-08",
      urgency: "low",
      status: "resolved",
      owner: "Jennifer Adams RN",
      nextAction: "No action needed.",
      lastMessageTime: "Mar 13, 4:10 PM",
      lastMessagePreview:
        "Thank you for keeping us posted on Dorothy's Parkinson's medication timing update.",
      channel: "portal",
      unread: false,
    },
    {
      id: "comm-i1",
      category: "internal",
      subject: "MC evening shift coverage still 2 CNAs short",
      participants: ["Jennifer Adams RN"],
      urgency: "high",
      status: "escalated",
      owner: "Sarah Chen",
      nextAction: "Approve overtime or secure agency placement for tonight.",
      lastMessageTime: "Mar 17, 11:00 AM",
      lastMessagePreview:
        "Agency callback is still pending and we remain 2 CNAs short for Memory Care tonight.",
      channel: "internal",
      unread: true,
    },
    {
      id: "comm-i2",
      category: "internal",
      subject: "Medication expiry restock and pharmacy coordination",
      participants: ["Lisa Park RN", "Jennifer Adams RN"],
      urgency: "medium",
      status: "in-progress",
      owner: "Lisa Park RN",
      nextAction: "Confirm Lisinopril alternative and log replacement ETA.",
      lastMessageTime: "Mar 17, 9:30 AM",
      lastMessagePreview:
        "Metformin and Omeprazole are being replaced tomorrow morning, but Lisinopril sourcing still needs confirmation.",
      channel: "internal",
      unread: false,
    },
    {
      id: "comm-i3",
      category: "internal",
      subject: "Mitchell family conference scheduling",
      participants: ["Maria Santos MSW"],
      residentId: "r-002",
      residentName: "Harold Mitchell",
      room: "MC-12",
      urgency: "medium",
      status: "needs-response",
      owner: OXNARD_OWNER,
      nextAction: "Confirm Thursday 2 PM with nursing, physician, and spouse.",
      lastMessageTime: "Mar 17, 8:00 AM",
      lastMessagePreview:
        "Thursday at 2 PM still works for Susan Mitchell if Dr. Nguyen and nursing can confirm.",
      channel: "internal",
      unread: true,
    },
    {
      id: "comm-i4",
      category: "internal",
      subject: "Morning rounds summary with unsigned orders",
      participants: ["Dr. Sarah Patel"],
      urgency: "low",
      status: "in-progress",
      owner: "Dr. Sarah Patel",
      nextAction: "Close two remaining unsigned orders before end of day.",
      lastMessageTime: "Mar 17, 8:45 AM",
      lastMessagePreview:
        "Garcia Furosemide clarification and Washington renal panel remain unsigned after AL rounds.",
      channel: "internal",
      unread: false,
    },
    {
      id: "comm-e1",
      category: "escalation",
      subject: "Thompson fall notification complaint",
      participants: ["James Thompson", "Jennifer Adams RN"],
      residentId: "r-005",
      residentName: "Margaret Thompson",
      room: "214-B",
      urgency: "high",
      status: "escalated",
      owner: "Sarah Chen",
      nextAction: "Review notification timeline and send apology plus action plan.",
      lastMessageTime: "Mar 17, 7:30 AM",
      lastMessagePreview:
        "James Thompson stated he was not called until 6 AM even though the fall happened at 2:30 AM.",
      channel: "phone",
      unread: true,
    },
    {
      id: "comm-e2",
      category: "escalation",
      subject: "MC staffing escalation awaiting authorization",
      participants: ["Jennifer Adams RN", "Sarah Chen"],
      urgency: "high",
      status: "needs-response",
      owner: "Sarah Chen",
      nextAction: "Approve overtime and escalate agency contact immediately.",
      lastMessageTime: "Mar 17, 11:15 AM",
      lastMessagePreview:
        "Two call-outs are confirmed, the agency has not responded, and overtime approval is still missing.",
      channel: "internal",
      unread: true,
    },
    {
      id: "comm-e3",
      category: "escalation",
      subject: "Garcia medication concern has gone unanswered for 26 hours",
      participants: ["Linda Garcia"],
      residentId: "r-004",
      residentName: "Robert Garcia",
      room: "305-A",
      urgency: "medium",
      status: "escalated",
      owner: "Jennifer Adams RN",
      nextAction: "Send clinical response today and document physician clarification.",
      lastMessageTime: "Mar 17, 10:30 AM",
      lastMessagePreview:
        "Linda Garcia's portal message from Mar 16 at 8:15 AM is still unanswered after 26 hours.",
      channel: "portal",
      unread: false,
    },
    {
      id: "comm-t1",
      category: "transition",
      subject: "Eleanor Vance admission follow-up and portal access",
      participants: ["Michael Vance", OXNARD_OWNER],
      residentId: "r-001",
      residentName: "Eleanor Vance",
      room: "204-A",
      urgency: "medium",
      status: "in-progress",
      owner: OXNARD_OWNER,
      nextAction: "Confirm portal access and review initial care-plan timeline.",
      lastMessageTime: "Mar 15, 2:00 PM",
      lastMessagePreview:
        "Orientation packet sent, portal access pending, and initial care plan due Mar 26.",
      channel: "email",
      unread: false,
    },
    {
      id: "comm-t2",
      category: "transition",
      subject: "Robert Garcia hospital-return 30-day follow-up",
      participants: ["Lisa Park RN"],
      residentId: "r-004",
      residentName: "Robert Garcia",
      room: "305-A",
      urgency: "low",
      status: "in-progress",
      owner: "Lisa Park RN",
      nextAction: "Schedule 30-day post-discharge assessment for Mar 31.",
      lastMessageTime: "Mar 17, 7:10 AM",
      lastMessagePreview:
        "Day 15 post-discharge today; INTERACT follow-up remains due Mar 31 and CBC is still being monitored.",
      channel: "internal",
      unread: false,
    },
  ]

  const aiSuggestions = [
    {
      id: "ai-1",
      type: "draft" as const,
      description: "Draft a family explanation for Robert Garcia's Furosemide dose change and expected monitoring.",
      threadId: "comm-f1",
      relatedResident: "Robert Garcia",
    },
    {
      id: "ai-2",
      type: "summarize" as const,
      description: "Summarize the MC staffing escalation thread for shift handoff.",
      threadId: "comm-e2",
    },
    {
      id: "ai-3",
      type: "draft" as const,
      description: "Draft a family apology and action plan for the Thompson notification delay.",
      threadId: "comm-e1",
      relatedResident: "Margaret Thompson",
    },
    {
      id: "ai-4",
      type: "draft" as const,
      description: "Draft the Vance portal access follow-up and visiting schedule summary.",
      threadId: "comm-f4",
      relatedResident: "Eleanor Vance",
    },
    {
      id: "ai-5",
      type: "flag" as const,
      description: "Flag Garcia medication concern as overdue and high satisfaction risk.",
      threadId: "comm-e3",
      relatedResident: "Robert Garcia",
    },
  ]

  return {
    summary: {
      needsResponse: threads.filter((thread) => thread.status === "needs-response").length,
      escalated: threads.filter((thread) => thread.status === "escalated").length,
      familyThreads: threads.filter((thread) => thread.category === "family").length,
      internalThreads: threads.filter((thread) => thread.category === "internal").length,
      aiDraftsSuggested: aiSuggestions.filter((suggestion) => suggestion.type === "draft").length,
    },
    threads,
    aiSuggestions,
  }
}

export function buildOxnardIncidentCenterData(): IncidentCenterData {
  const incidents = [
    incidentRecord(
      "inc-1",
      "r-005",
      "Fall with no injury",
      "fall",
      "critical",
      "open",
      "PT reassessment pending",
      "Mar 17, 2:30 AM",
      0,
      "AL East",
      "Resident found seated on the floor beside bed during overnight rounding. Vitals were stable, no visible injury was observed, and family notification went out within 20 minutes.",
      {
        witnesses: ["Night CNA", "Charge nurse"],
        interventions: [
          "Neuro checks started every 4 hours",
          "Family notified at 2:48 AM",
          "PT reassessment order requested",
          "Bedside fall mat repositioned before shift change",
        ],
        rootCauseTags: ["Overnight toileting", "Transfer support timing", "Postural instability"],
        notifications: [
          incidentNotification("inc-1-note-1", "Family", "sent", "2:48 AM"),
          incidentNotification("inc-1-note-2", "Physician", "pending", "Before 10:00 AM"),
          incidentNotification("inc-1-note-3", "Clinical director", "sent", "6:15 AM"),
        ],
        followUps: [
          incidentFollowUpAction("inc-1-follow-up-1", "Schedule PT reassessment", "Jennifer Adams RN", "Today", "due-today"),
          incidentFollowUpAction("inc-1-follow-up-2", "Close fall-prevention care plan update", "Jennifer Adams RN", "Past due", "overdue"),
          incidentFollowUpAction("inc-1-follow-up-3", "Obtain physician co-sign on incident note", "Dr. Sarah Patel", "Today", "due-today"),
        ],
        sourceModule: "clinical",
      },
    ),
    incidentRecord(
      "inc-2",
      "r-002",
      "Agitation escalation",
      "behavioral",
      "high",
      "monitoring",
      "Care conference requested",
      "Mar 16, 7:40 PM",
      1,
      "MC North",
      "Two evening agitation episodes escalated to exit-seeking behavior before redirection and PRN support stabilized the resident for the remainder of the shift.",
      {
        witnesses: ["Overnight CNA", "Med Tech"],
        interventions: [
          "Behavior log updated after both episodes",
          "PRN intervention documented after failed first redirect",
          "Low-stimulation quiet-room reset completed",
        ],
        rootCauseTags: ["Sundowning", "Routine disruption", "Family visit change"],
        notifications: [
          incidentNotification("inc-2-note-1", "Clinical leadership", "sent", "8:20 PM"),
          incidentNotification("inc-2-note-2", "Family", "pending", "By noon"),
        ],
        followUps: [
          incidentFollowUpAction("inc-2-follow-up-1", "Confirm family care conference slot", "Jennifer Adams RN", "Today", "due-today"),
          incidentFollowUpAction("inc-2-follow-up-2", "Update behavior intervention plan", "Memory Care lead", "Mar 18", "pending"),
        ],
        sourceModule: "communications",
        repeatResident: true,
      },
    ),
    incidentRecord(
      "inc-3",
      "r-007",
      "Transfer near miss",
      "care-variance",
      "high",
      "open",
      "Transfer protocol huddle due",
      "Mar 17, 6:10 AM",
      0,
      "MC East",
      "A single-staff transfer attempt created a near-fall risk before a second aide arrived. No injury occurred, but the event confirms the missed two-person assist should be treated as an active safety variance.",
      {
        witnesses: ["MC Lead CNA"],
        interventions: [
          "Second aide completed the transfer safely",
          "Two-person assist flag was re-briefed at shift huddle",
          "Missed service captured in Care Tracker for same-shift follow-up",
        ],
        rootCauseTags: ["Staffing pressure", "Missed service", "Transfer protocol"],
        notifications: [
          incidentNotification("inc-3-note-1", "Charge nurse", "sent", "6:20 AM"),
        ],
        followUps: [
          incidentFollowUpAction("inc-3-follow-up-1", "Run transfer protocol huddle with MC team", "MC Lead CNA", "This shift", "due-today"),
          incidentFollowUpAction("inc-3-follow-up-2", "Audit missed two-person assist in Care Tracker", "Clinical Ops", "Today", "due-today"),
        ],
        sourceModule: "care-tracker",
      },
    ),
  ]

  const trend = [
    { label: "Wed", open: 2, resolved: 1 },
    { label: "Thu", open: 1, resolved: 2 },
    { label: "Fri", open: 3, resolved: 1 },
    { label: "Sat", open: 2, resolved: 2 },
    { label: "Sun", open: 1, resolved: 1 },
    { label: "Mon", open: 2, resolved: 0 },
    { label: "Tue", open: incidents.length, resolved: 1 },
  ]

  const focusQueue = incidents
    .flatMap((incident) =>
      incident.followUps.map((followUp) => ({
        id: `${incident.id}-${followUp.id}`,
        incidentId: incident.id,
        residentId: incident.residentId,
        residentName: incident.residentName,
        room: incident.room,
        title: followUp.title,
        detail: incident.statusLabel,
        owner: followUp.owner,
        dueLabel: followUp.dueLabel,
        severity: incident.severity,
        status: followUp.status,
      })),
    )
    .sort((a, b) => {
      const statusRank = { overdue: 0, "due-today": 1, pending: 2 }
      const severityRank = { critical: 0, high: 1, medium: 2 }
      return (
        (statusRank[a.status] ?? 3) - (statusRank[b.status] ?? 3) ||
        (severityRank[a.severity] ?? 3) - (severityRank[b.severity] ?? 3)
      )
    })

  const typeBreakdown = [
    { category: "fall" as const, label: "Falls", count: incidents.filter((incident) => incident.category === "fall").length },
    { category: "behavioral" as const, label: "Behavioral", count: incidents.filter((incident) => incident.category === "behavioral").length },
    { category: "care-variance" as const, label: "Care variance", count: incidents.filter((incident) => incident.category === "care-variance").length },
  ].filter((item) => item.count > 0)

  const locationCounts = incidents.reduce<Record<string, number>>((acc, incident) => {
    acc[incident.locationLabel] = (acc[incident.locationLabel] ?? 0) + 1
    return acc
  }, {})

  return {
    operatingDate: "2026-03-17",
    summary: {
      openIncidents: incidents.length,
      criticalIncidents: incidents.filter((incident) => incident.severity === "critical").length,
      followUpsDue: focusQueue.filter((item) => item.status !== "pending").length,
      pendingNotifications: incidents.flatMap((incident) => incident.notifications).filter((note) => note.status === "pending").length,
      repeatResidents: incidents.filter((incident) => incident.repeatResident).length,
      resolvedLast7Days: trend.reduce((sum, point) => sum + point.resolved, 0),
    },
    aiSignals: [
      "Memory Care incident pressure is clustering around staffing-dependent workflows, not isolated resident behavior alone.",
      "If Thompson fall follow-up and Campbell transfer protocol close today, Oxnard removes two of the three acute incident drivers before evening handoff.",
    ],
    incidents,
    focusQueue,
    trend,
    typeBreakdown,
    locationBreakdown: Object.entries(locationCounts).map(([label, count]) => ({ label, count })),
  }
}

export function buildOxnardClinicalDashboardData(): ClinicalDashboardData {
  const incidentCenter = buildOxnardIncidentCenterData()
  const highRiskResidents = [
    highRiskResident("r-005", "Margaret Thompson", "214-B", "Fall at 2:30 AM with PT reassessment still unscheduled.", ["Fall Risk", "Post-Incident"], "critical"),
    highRiskResident("r-002", "Harold Mitchell", "MC-12", "Escalating evening agitation with family conference pending.", ["Decline Watch", "High Acuity"], "critical"),
    highRiskResident("r-004", "Robert Garcia", "305-A", "Post-hospital follow-up open with unresolved medication concern.", ["Post-Hospital", "Med Change"], "critical"),
    highRiskResident("r-001", "Eleanor Vance", "204-A", "New admission with elevated blood-pressure trend and care plan still being finalized.", ["New Admission", "BP Watch"], "elevated"),
  ]

  const medWatchItems = [
    { id: "mw-1", residentId: "r-004", description: "Robert Garcia: Furosemide dosage clarification still pending physician response.", urgency: "high" as const },
    { id: "mw-2", description: "Metformin 500mg stock expires Mar 20 and affects two memory care residents.", urgency: "medium" as const },
    { id: "mw-3", description: "Lisinopril 10mg replacement ETA needs confirmation before Mar 22.", urgency: "medium" as const },
    { id: "mw-4", description: "One missed bedtime pass documented in Memory Care on Mar 16; chart audit pending.", urgency: "high" as const },
  ]

  const assessmentsDueItems = [
    assessmentItem("ad-1", "r-005", "Margaret Thompson", "214-B", "Post-fall reassessment", "Mar 17", "due-today", "Jennifer Adams RN", "AL"),
    assessmentItem("ad-2", "r-004", "Robert Garcia", "305-A", "30-day post-hospital review", "Mar 31", "due-soon", "Lisa Park RN", "AL"),
    assessmentItem("ad-3", "r-015", "Virginia Delgado", "210-A", "Quarterly nursing assessment", "Mar 15", "overdue", "Jennifer Adams RN", "AL"),
    assessmentItem("ad-4", "r-012", "George Yamamoto", "302-B", "Quarterly nursing assessment", "Mar 16", "overdue", "Jennifer Adams RN", "AL"),
    assessmentItem("ad-5", "r-001", "Eleanor Vance", "204-A", "Initial cognitive screening", "Mar 18", "due-soon", "Lisa Park RN", "AL"),
    assessmentItem("ad-6", "r-002", "Harold Mitchell", "MC-12", "Behavioral assessment update", "Mar 18", "due-soon", "Dr. Nguyen", "MC"),
  ]

  const documentationRiskItems = [
    { id: "doc-1", residentId: "r-005", description: "Margaret Thompson fall note requires physician co-signature.", severity: "high" as const, dueDate: "Mar 17" },
    { id: "doc-2", residentId: "r-004", description: "Robert Garcia Furosemide clarification order remains unsigned.", severity: "high" as const, dueDate: "Mar 17" },
    { id: "doc-3", residentId: "r-002", description: "Harold Mitchell agitation log is missing one overnight entry.", severity: "medium" as const, dueDate: "Mar 18" },
    { id: "doc-4", residentId: "r-001", description: "Eleanor Vance initial care plan narrative is not finalized in the chart.", severity: "medium" as const, dueDate: "Mar 19" },
  ]

  const incidentItems = incidentCenter.incidents.map((incident) =>
    incidentItem(
      incident.id,
      incident.residentId,
      incident.residentName,
      incident.room,
      incident.incidentType,
      incident.statusLabel,
      incident.daysOpen,
    ),
  )

  const physicianOrderItems = [
    physicianOrder("po-1", "r-004", "Robert Garcia", "305-A", "Furosemide clarification order awaiting Dr. Patel signature.", "high"),
    physicianOrder("po-2", "r-018", "Donald Washington", "306-A", "Renal panel recheck order unsigned after morning rounds.", "high"),
    physicianOrder("po-3", "r-005", "Margaret Thompson", "214-B", "PT reassessment order needs cosign before referral release.", "medium"),
    physicianOrder("po-4", "r-001", "Eleanor Vance", "204-A", "Amlodipine adjustment recommendation under review.", "routine"),
  ]

  const familyFollowUpItems = [
    familyFollowUp("ff-1", "r-004", "Linda Garcia", "Robert Garcia", "305-A", "Medication change explanation overdue", "26 hours ago"),
    familyFollowUp("ff-2", "r-005", "James Thompson", "Margaret Thompson", "214-B", "Family requested post-fall PT timeline", "4 hours ago"),
    familyFollowUp("ff-3", "r-002", "Susan Mitchell", "Harold Mitchell", "MC-12", "Care conference scheduling follow-up", "1 day ago"),
  ]

  const carePlanItems = [
    carePlan("cp-1", "r-005", "Margaret Thompson", "214-B", "Update fall prevention interventions after Mar 17 incident", "Mar 17", "Fall Prevention", "overdue", "2023-09-10", "AL", 2),
    carePlan("cp-2", "r-004", "Robert Garcia", "305-A", "Close post-hospital INTERACT follow-up and medication education addendum", "Mar 31", "Transitions", "pending", "2024-06-15", "AL", 1),
    carePlan("cp-3", "r-002", "Harold Mitchell", "MC-12", "Revise behavioral interventions for sundowning pattern", "Mar 18", "Behavioral", "pending", "2026-03-08", "MC", 2),
    carePlan("cp-4", "r-001", "Eleanor Vance", "204-A", "Finalize initial admission care plan within 14-day window", "Mar 26", "Admission", "pending", "2026-03-12", "AL", 1),
  ]

  const declineWatchItems = [
    { id: "dw-1", residentId: "r-004", residentName: "Robert Garcia", room: "305-A", reason: "Day 15 post-hospital monitoring after CHF and pneumonia exacerbation", status: "returned" as const, daysSince: 15 },
    { id: "dw-2", residentId: "r-002", residentName: "Harold Mitchell", room: "MC-12", reason: "Increased evening agitation and sleep disruption over past week", status: "declining" as const, daysSince: 6 },
    { id: "dw-3", residentId: "r-001", residentName: "Eleanor Vance", room: "204-A", reason: "New-admission blood-pressure trend being monitored after first weekend", status: "monitoring" as const, daysSince: 5 },
  ]

  const progressNotes = [
    progressNote("pn-1", "r-005", "Margaret Thompson", "214-B", "Incident Note", "Jennifer Adams RN", "Mar 17, 6:40 AM", "Resident found on floor at 2:30 AM with no visible injury; vitals stable and family notified.", true),
    progressNote("pn-2", "r-004", "Robert Garcia", "305-A", "Clinical Note", "Lisa Park RN", "Mar 17, 7:20 AM", "Post-hospital monitoring continues; family requested clarification on Furosemide dosage change.", true),
    progressNote("pn-3", "r-002", "Harold Mitchell", "MC-12", "Behavior Note", "Overnight CNA", "Mar 17, 5:55 AM", "Two agitation episodes overnight with successful redirection and one PRN administered."),
    progressNote("pn-4", "r-001", "Eleanor Vance", "204-A", "Admission Follow-Up", "Maria Santos MSW", "Mar 16, 3:10 PM", "Family portal setup still pending; resident participating in dining orientation."),
  ]

  const conditionWatchItems = [
    createConditionWatch("cw-1", "r-004", "Robert Garcia", "305-A", "Weight and oxygenation after hospital return", "stable", "Mar 17, 7:00 AM", "Continue daily monitoring until Mar 31"),
    createConditionWatch("cw-2", "r-005", "Margaret Thompson", "214-B", "Post-fall pain and mobility tolerance", "worsening", "Mar 17, 8:30 AM", "PT reassessment should not slip past today"),
    createConditionWatch("cw-3", "r-001", "Eleanor Vance", "204-A", "Blood-pressure trend above move-in baseline", "stable", "Mar 17, 8:00 AM"),
  ]

  const hospitalReturns = [
    {
      id: "hr-1",
      residentId: "r-004",
      residentName: "Robert Garcia",
      room: "305-A",
      returnDate: "Mar 2",
      diagnosis: "CHF and pneumonia exacerbation",
      daysSinceReturn: 15,
      followUpStatus: "30-day assessment due Mar 31",
      nextAction: "Close dosage clarification and complete INTERACT review.",
    },
  ]

  const labsWatch: NonNullable<ClinicalDashboardData["labsWatch"]>["items"] = [
    {
      id: "lab-1",
      residentId: "r-004",
      residentName: "Robert Garcia",
      room: "305-A",
      testName: "CBC",
      status: "abnormal",
      orderedDate: "Mar 14",
      resultDate: "Mar 16",
      flagNote: "Mild WBC elevation; monitor respiratory symptoms.",
    },
    {
      id: "lab-2",
      residentId: "r-018",
      residentName: "Donald Washington",
      room: "306-A",
      testName: "Renal Panel",
      status: "pending",
      orderedDate: "Mar 17",
    },
    {
      id: "lab-3",
      residentId: "r-002",
      residentName: "Harold Mitchell",
      room: "MC-12",
      testName: "INR",
      status: "normal",
      orderedDate: "Mar 16",
      resultDate: "Mar 17",
    },
  ]

  const overdueAssessments = assessmentsDueItems.filter((item) => item.status === "overdue").length
  const dueToday = assessmentsDueItems.filter((item) => item.status === "due-today").length
  const dueSoon = assessmentsDueItems.filter((item) => item.status === "due-soon").length

  return {
    clinicalBrief: {
      items: [
        {
          id: "cb-1",
          severity: "critical",
          title: "Margaret Thompson fall follow-up still open",
          detail: "PT reassessment and care-plan update are both due today after the 2:30 AM fall in 214-B.",
          suggestedAction: "View Resident",
          link: "/residents/r-005",
        },
        {
          id: "cb-2",
          severity: "critical",
          title: "Memory Care evening shift short 2 CNAs",
          detail: "Twelve memory care residents, including four high-acuity residents, are scheduled with only six of eight required CNAs tonight.",
          suggestedAction: "View Staffing",
          link: "/staff",
        },
        {
          id: "cb-3",
          severity: "warning",
          title: "Garcia medication concern remains unresolved",
          detail: "Linda Garcia's message from Mar 16 is still unanswered after 26 hours while Robert remains on post-hospital monitoring.",
          suggestedAction: "View Communications",
          link: "/communications",
        },
        {
          id: "cb-4",
          severity: "warning",
          title: "Three medications expire within 7 days",
          detail: "Replacement timing still needs confirmation for Metformin, Lisinopril, and Omeprazole used across Memory Care.",
          suggestedAction: "View eMAR",
          link: "/clinical/emar",
        },
      ],
      updatedAgo: "2 minutes ago",
    },
    highRiskResidents: { items: highRiskResidents },
    medWatch: {
      expiringMeds: 3,
      missedPasses: 1,
      pendingPharmacy: 2,
      residentsAffected: 5,
      items: medWatchItems,
    },
    assessmentsDue: {
      totalOverdue: overdueAssessments,
      dueToday,
      dueSoon,
      items: assessmentsDueItems,
    },
    documentationRisk: {
      unsignedOrders: 2,
      overdueCarePlans: 1,
      missingDocumentation: 2,
      items: documentationRiskItems,
    },
    incidentFollowUp: {
      openIncidents: incidentItems.length,
      pendingFollowUp: incidentItems.length,
      items: incidentItems,
    },
    physicianOrders: {
      pendingSignatures: 2,
      expiringOrders: 1,
      newRecommendations: 1,
      items: physicianOrderItems,
    },
    staffingByAcuity: {
      summary: "Evening staffing is tight in Memory Care while AL has one RN covering the full 24-resident wing.",
      concernAreas: [
        {
          id: "sa-1",
          area: "Memory Care",
          issue: "2 CNAs short; 4 high-acuity residents require 1:3 support and the shift is currently closer to 1:4.5.",
          severity: "high",
        },
        {
          id: "sa-2",
          area: "Assisted Living",
          issue: "1 RN is covering 24 AL residents on evening rounds; backup support is recommended for med pass and follow-up calls.",
          severity: "medium",
        },
      ],
      nurseToResidentRatio: "1 RN : 24 AL residents · 1 CNA : 4.5 MC residents tonight",
    },
    familyClinicalFollowUp: {
      pendingFollowUps: familyFollowUpItems.length,
      items: familyFollowUpItems,
    },
    carePlans: {
      overdueReviews: carePlanItems.filter((item) => item.status === "overdue").length,
      pendingUpdates: carePlanItems.filter((item) => item.status !== "overdue").length,
      items: carePlanItems,
    },
    declineWatch: { items: declineWatchItems },
    clinicalHandoff: {
      shiftName: "Morning Shift (6 AM – 2 PM)",
      preparedBy: "Jennifer Adams RN",
      items: [
        {
          id: "ch-1",
          color: "#EF4444",
          text: "Margaret Thompson in 214-B fell at 2:30 AM; vitals stable, no visible injury, PT reassessment still pending.",
        },
        {
          id: "ch-2",
          color: "#F59E0B",
          text: "Robert Garcia medication clarification and family response remain open while post-hospital monitoring continues.",
        },
        {
          id: "ch-3",
          color: "#3B82F6",
          text: "Eleanor Vance portal onboarding is still open and initial care plan remains due Mar 26.",
        },
        {
          id: "ch-4",
          color: "#50B86B",
          text: "Harold Mitchell behavioral conference slot held for Thursday pending final family confirmation.",
        },
      ],
    },
    progressNotes: { items: progressNotes },
    conditionWatch: { items: conditionWatchItems },
    hospitalReturns: { items: hospitalReturns },
    labsWatch: { items: labsWatch },
    censusMix: {
      total: oxnardSnapshot.census.total,
      byLevel: [
        { level: "IL", count: oxnardSnapshot.census.IL, pct: percentage(oxnardSnapshot.census.IL, oxnardSnapshot.census.total) },
        { level: "AL", count: oxnardSnapshot.census.AL, pct: percentage(oxnardSnapshot.census.AL, oxnardSnapshot.census.total) },
        { level: "MC", count: oxnardSnapshot.census.MC, pct: percentage(oxnardSnapshot.census.MC, oxnardSnapshot.census.total) },
      ],
      highAcuity: oxnardSnapshot.residents.filter((resident) => resident.acuityLevel === "High").length,
      avgAcuityScore: 2.2,
    },
  }
}

export function buildOxnardCareTrackerData(): CareTrackerData {
  const residents: CareTrackerResident[] = [
    careTrackerResident("ctr-001", "r-005", ["Post-fall", "2-person assist"], [
      careServiceEvent("svc-001", "r-005", "Post-fall neuro check", "safety", "6:15 AM", "Jennifer Adams RN", "completed", {
        note: "Completed during early post-fall rounds before breakfast.",
      }),
      careServiceEvent("svc-002", "r-005", "Toileting assist", "adl", "8:00 AM", "AL CNA Team", "completed"),
      careServiceEvent("svc-003", "r-005", "Two-person transfer assist", "adl", "1:45 PM", "Float CNA", "late", {
        note: "Documented 25 minutes late while therapy transport was finishing.",
      }),
      careServiceEvent("svc-004", "r-005", "Evening shower assist", "adl", "7:00 PM", "AL CNA Team", "scheduled"),
    ]),
    careTrackerResident("ctr-002", "r-004", ["Post-hospital", "Respiratory watch"], [
      careServiceEvent("svc-005", "r-004", "Weight and edema check", "safety", "7:30 AM", "Lisa Park RN", "completed"),
      careServiceEvent("svc-006", "r-004", "Fluid intake coaching", "nutrition", "9:30 AM", "Med Tech", "late", {
        note: "Coaching happened after physician callback window reopened.",
      }),
      careServiceEvent("svc-007", "r-004", "Respiratory observation after exertion", "respiratory", "11:20 AM", "Lisa Park RN", "completed", {
        isUnscheduled: true,
        billableAmount: 95,
        revenueStatus: "captured",
        note: "AI flagged the observation as billable because it exceeded routine monitoring scope.",
      }),
      careServiceEvent("svc-008", "r-004", "Medication cueing", "med-support", "1:00 PM", "Med Tech", "completed"),
    ]),
    careTrackerResident("ctr-003", "r-002", ["Behavior support", "Memory care"], [
      careServiceEvent("svc-009", "r-002", "Behavioral redirect rounds", "behavioral", "8:45 AM", "MC Lead CNA", "completed"),
      careServiceEvent("svc-010", "r-002", "Meal cueing and hydration", "nutrition", "12:00 PM", "Dining + MC CNA", "completed"),
      careServiceEvent("svc-011", "r-002", "Toileting assist", "adl", "1:30 PM", "MC CNA", "partial", {
        note: "Accepted cueing but declined full clothing change after redirection.",
      }),
      careServiceEvent("svc-012", "r-002", "Evening shower assist", "adl", "6:30 PM", "MC CNA Team", "scheduled"),
    ]),
    careTrackerResident("ctr-004", "r-007", ["2-person transfer", "Parkinson's"], [
      careServiceEvent("svc-013", "r-007", "Two-person transfer assist", "adl", "7:20 AM", "MC CNA Team", "missed", {
        note: "Window slipped while staff were tied up with the Thompson post-fall workflow.",
      }),
      careServiceEvent("svc-014", "r-007", "Mobility assist", "adl", "10:15 AM", "Rehab Aide", "completed"),
      careServiceEvent("svc-015", "r-007", "Parkinson's meal setup", "nutrition", "12:00 PM", "Dining Aide", "completed"),
      careServiceEvent("svc-016", "r-007", "Laundry pickup", "laundry", "2:10 PM", "Housekeeping", "completed", {
        isUnscheduled: true,
        billableAmount: 35,
        revenueStatus: "pending-review",
        note: "Requested outside normal schedule after linen change during mobility support.",
      }),
    ]),
    careTrackerResident("ctr-005", "r-001", ["New admission", "Orientation"], [
      careServiceEvent("svc-017", "r-001", "Morning orientation escort", "safety", "9:00 AM", "Maria Santos MSW", "completed"),
      careServiceEvent("svc-018", "r-001", "Bathing assist", "adl", "11:00 AM", "AL CNA Team", "completed"),
      careServiceEvent("svc-019", "r-001", "Medication supervision", "med-support", "1:00 PM", "Med Tech", "completed"),
      careServiceEvent("svc-020", "r-001", "Welcome room reset", "housekeeping", "3:00 PM", "Housekeeping", "scheduled"),
    ]),
    careTrackerResident("ctr-006", "r-011", ["Wander support", "Routine cueing"], [
      careServiceEvent("svc-021", "r-011", "Meal cueing", "nutrition", "8:00 AM", "MC CNA", "completed"),
      careServiceEvent("svc-022", "r-011", "Laundry assist", "laundry", "10:00 AM", "Housekeeping", "completed"),
      careServiceEvent("svc-023", "r-011", "Safety rounding", "safety", "2:30 PM", "MC CNA", "late", {
        note: "Rounded 18 minutes late during a wander redirection on the opposite hall.",
      }),
      careServiceEvent("svc-024", "r-011", "Behavioral reassurance", "behavioral", "3:15 PM", "MC CNA", "completed", {
        isUnscheduled: true,
        billableAmount: 55,
        revenueStatus: "captured",
        note: "Extended reassurance support documented after a prolonged sundowning episode.",
      }),
    ]),
  ]

  const allServices = residents.flatMap((resident) => resident.services)
  const scheduledServices = allServices.filter((item) => !item.isUnscheduled)
  const completedServices = allServices.filter((item) => item.status === "completed").length
  const lateServices = allServices.filter((item) => item.status === "late").length
  const missedServices = allServices.filter((item) => item.status === "missed").length
  const partialServices = allServices.filter((item) => item.status === "partial").length
  const unscheduledServices = allServices.filter((item) => item.isUnscheduled).length
  const completionPct = Math.round(
    ((completedServices + lateServices + partialServices) / Math.max(scheduledServices.length, 1)) * 100,
  )
  const revenueCaptured = allServices.reduce(
    (sum, item) => sum + (item.revenueStatus === "captured" ? item.billableAmount ?? 0 : 0),
    0,
  )
  const revenuePendingReview = allServices.reduce(
    (sum, item) => sum + (item.revenueStatus === "pending-review" ? item.billableAmount ?? 0 : 0),
    0,
  )
  const exceptionQueue = allServices.filter(
    (item) =>
      item.status === "late" ||
      item.status === "missed" ||
      item.status === "partial" ||
      item.revenueStatus === "pending-review",
  )
  const revenueSignals: CareTrackerRevenueSignal[] = allServices
    .filter((item) => item.billableAmount && item.revenueStatus)
    .map((item) => ({
      id: `rev-${item.id}`,
      residentId: item.residentId,
      residentName: item.residentName,
      room: item.room,
      title: item.isUnscheduled ? `Unscheduled ${item.serviceName}` : item.serviceName,
      description:
        item.revenueStatus === "captured"
          ? "Documentation was strong enough to keep the service billable without extra review."
          : "Documentation needs billing review before the service can be posted.",
      amount: item.billableAmount ?? 0,
      status: item.revenueStatus!,
    }))

  const serviceMixLabels: Record<CareServiceCategory, string> = {
    adl: "ADL",
    safety: "Safety",
    nutrition: "Nutrition",
    "med-support": "Med Support",
    behavioral: "Behavioral",
    laundry: "Laundry",
    housekeeping: "Housekeeping",
    respiratory: "Respiratory",
  }

  const serviceMix = (Object.keys(serviceMixLabels) as CareServiceCategory[])
    .map((category) => ({
      category,
      label: serviceMixLabels[category],
      count: allServices.filter((item) => item.category === category).length,
    }))
    .filter((item) => item.count > 0)

  return {
    operatingDate: OPERATING_DATE,
    summary: {
      scheduledServices: scheduledServices.length,
      completedServices,
      lateServices,
      missedServices,
      partialServices,
      unscheduledServices,
      completionPct,
      exceptionCount: exceptionQueue.length,
      revenueCaptured,
      revenuePendingReview,
    },
    aiSignals: [
      "Three care-tracker exceptions are clustering in higher-acuity residents, so the team should intervene before evening routines stack up.",
      "Two unscheduled services have already converted into billable support, and one additional service still needs billing review.",
      "Dorothy Campbell's missed transfer assist is the clearest point-of-care reliability risk on the board today.",
    ],
    residents,
    exceptionQueue,
    revenueSignals,
    serviceMix,
  }
}

export function buildOxnardCareLevelWatchData(): CareLevelWatchData {
  const clinical = buildOxnardClinicalDashboardData()

  const margaretAssessment =
    clinical.assessmentsDue.items.find((item) => item.residentId === "r-005") ??
    assessmentItem("ad-fallback-r005", "r-005", "Margaret Thompson", "214-B", "Post-fall reassessment", "Mar 17", "due-today", "Jennifer Adams RN", "AL")
  const robertAssessment =
    clinical.assessmentsDue.items.find((item) => item.residentId === "r-004") ??
    assessmentItem("ad-fallback-r004", "r-004", "Robert Garcia", "305-A", "30-day post-hospital review", "Mar 31", "due-soon", "Lisa Park RN", "AL")
  const haroldAssessment =
    clinical.assessmentsDue.items.find((item) => item.residentId === "r-002") ??
    assessmentItem("ad-fallback-r002", "r-002", "Harold Mitchell", "MC-12", "Behavioral assessment update", "Mar 18", "due-soon", "Dr. Nguyen", "MC")
  const eleanorAssessment =
    clinical.assessmentsDue.items.find((item) => item.residentId === "r-001") ??
    assessmentItem("ad-fallback-r001", "r-001", "Eleanor Vance", "204-A", "Initial cognitive screening", "Mar 18", "due-soon", "Lisa Park RN", "AL")

  const items: CareLevelReview[] = [
    {
      id: "cl-001",
      residentId: "r-005",
      residentName: "Margaret Thompson",
      room: "214-B",
      currentCareLevel: "AL",
      recommendedCareLevel: "AL Plus Transfers",
      assessmentType: margaretAssessment.assessmentType,
      dueDate: margaretAssessment.dueDate,
      status: "urgent",
      reason:
        "The Mar 17 fall and slower transfer tolerance now require temporary two-person support plus a short-term fall-prevention addendum.",
      monthlyRevenueDelta: 180,
      staffingHoursDeltaWeekly: 6,
      staffingCostDeltaMonthly: 260,
      staffingImpactLabel: "+6 aide hrs/wk for transfer and toileting coverage",
      approvalStatus: "Needs clinical sign-off today",
      billingState: "pending-update",
      billingStatus: "Pending billing update",
      clinicalOwner: "Jennifer Adams RN",
      billingOwner: "Nina Patel",
      staffingOwner: "Sarah Chen",
      nextAction:
        "Complete the post-fall reassessment and send the temporary support addendum to billing before afternoon handoff.",
      aiSummary:
        "AI expects the care uplift to be delivered anyway, so leaving billing unposted would create avoidable leakage.",
    },
    {
      id: "cl-002",
      residentId: "r-004",
      residentName: "Robert Garcia",
      room: "305-A",
      currentCareLevel: "AL",
      recommendedCareLevel: "AL Recovery Watch",
      assessmentType: robertAssessment.assessmentType,
      dueDate: robertAssessment.dueDate,
      status: "pending-billing",
      reason:
        "Post-hospital monitoring still includes extra respiratory checks, edema coaching, and med oversight beyond his pre-admit baseline.",
      monthlyRevenueDelta: 240,
      staffingHoursDeltaWeekly: 3,
      staffingCostDeltaMonthly: 140,
      staffingImpactLabel: "+3 nurse-support hrs/wk while recovery monitoring stays active",
      approvalStatus: "Clinical review already aligns with the recovery plan",
      billingState: "queued",
      billingStatus: "Queued for April invoice build",
      clinicalOwner: "Lisa Park RN",
      billingOwner: "Nina Patel",
      staffingOwner: "Sarah Chen",
      nextAction:
        "Keep the post-hospital service add-on queued so the Mar 31 review closes into billing instead of aging in notes.",
      aiSummary:
        "This is the cleanest example of hospital-return monitoring converting into a time-bound revenue and staffing signal.",
    },
    {
      id: "cl-003",
      residentId: "r-002",
      residentName: "Harold Mitchell",
      room: "MC-12",
      currentCareLevel: "MC",
      recommendedCareLevel: "MC Behavioral Support Plus",
      assessmentType: haroldAssessment.assessmentType,
      dueDate: haroldAssessment.dueDate,
      status: "urgent",
      reason:
        "Escalating evening agitation, PRN use, and the pending family conference all point to a higher behavior-support intensity plan.",
      monthlyRevenueDelta: 430,
      staffingHoursDeltaWeekly: 8,
      staffingCostDeltaMonthly: 360,
      staffingImpactLabel: "+8 behavior-support hrs/wk concentrated on evenings",
      approvalStatus: "Family conference still pending",
      billingState: "awaiting-approval",
      billingStatus: "Waiting on family plan approval",
      clinicalOwner: "Dr. Nguyen",
      billingOwner: "Nina Patel",
      staffingOwner: "Sarah Chen",
      nextAction:
        "Hold Thursday's family conference, finalize the behavior-support addendum, and release the revised plan to staffing and billing together.",
      aiSummary:
        "If Harold's support level changes, staffing and billing should update in the same motion to avoid under-resourcing Memory Care.",
    },
    {
      id: "cl-004",
      residentId: "r-001",
      residentName: "Eleanor Vance",
      room: "204-A",
      currentCareLevel: "AL",
      recommendedCareLevel: "AL Level 2 Confirmation",
      assessmentType: eleanorAssessment.assessmentType,
      dueDate: eleanorAssessment.dueDate,
      status: "ready",
      reason:
        "Her first-week baseline shows more hands-on medication cueing and orientation support than the move-in packet originally priced.",
      monthlyRevenueDelta: 400,
      staffingHoursDeltaWeekly: 4,
      staffingCostDeltaMonthly: 175,
      staffingImpactLabel: "+4 orientation and med-cueing hrs/wk",
      approvalStatus: "Admission plan is ready for revenue confirmation",
      billingState: "pending-update",
      billingStatus: "Pending final care plan post",
      clinicalOwner: "Lisa Park RN",
      billingOwner: "Nina Patel",
      staffingOwner: "Sarah Chen",
      nextAction:
        "Finalize the 14-day admission level confirmation so the updated service plan is visible to billing before month-end.",
      aiSummary:
        "Eleanor is the cleanest new-admission example of real care intensity exceeding the original referral estimate.",
    },
  ]

  const pendingBillingUpdates = items.filter((item) =>
    item.billingState === "pending-update" || item.billingState === "queued",
  )

  return {
    summary: {
      activeReviews: items.length,
      urgentReviews: items.filter((item) => item.status === "urgent").length,
      pendingBillingUpdates: pendingBillingUpdates.length,
      monthlyRevenueOpportunity: items.reduce((sum, item) => sum + item.monthlyRevenueDelta, 0),
      monthlyRevenuePendingBilling: pendingBillingUpdates.reduce(
        (sum, item) => sum + item.monthlyRevenueDelta,
        0,
      ),
      staffingHoursDeltaWeekly: items.reduce(
        (sum, item) => sum + item.staffingHoursDeltaWeekly,
        0,
      ),
      staffingCostDeltaMonthly: items.reduce(
        (sum, item) => sum + item.staffingCostDeltaMonthly,
        0,
      ),
    },
    aiSignals: [
      "Four residents are under active care-level review, representing $1,250/mo of recurring revenue opportunity if the plan updates are posted cleanly.",
      "Three of those reviews already have billing implications, but only two are ready to post without waiting on another clinical or family touch.",
      "Harold Mitchell is the clearest example where staffing and billing must move together after the reassessment lands.",
    ],
    items,
  }
}

export function buildOxnardResidentChartingData(residentId: string): ResidentChartingData {
  const resident = requireResident(residentId)
  const clinical = buildOxnardClinicalDashboardData()
  const incidentCenter = buildOxnardIncidentCenterData()
  const careTracker = buildOxnardCareTrackerData()

  const progressNotes = (clinical.progressNotes?.items ?? [])
    .filter((item) => item.residentId === residentId)
    .map((item) =>
      residentChartNote(
        item.id,
        residentId,
        normalizeChartNoteType(item.noteType),
        item.author,
        item.timestamp,
        item.noteType,
        item.snippet,
        {
          flagged: item.flagged,
          linkedModule: { label: "Clinical Operations", href: "/clinical" },
          tags: [resident.shortCareLevel, resident.acuityLevel],
        },
      ),
    )

  const familyNotes = clinical.familyClinicalFollowUp.items
    .filter((item) => item.residentId === residentId)
    .map((item, index) =>
      residentChartNote(
        `family-${residentId}-${index + 1}`,
        residentId,
        "Family Follow-Up",
        OXNARD_OWNER,
        familyFollowUpTimestamp(residentId, index),
        `${item.familyMember} follow-up`,
        `${item.reason}. Follow-up remains open and should be closed before the next communication sweep.`,
        {
          flagged: index === 0,
          linkedModule: { label: "Communications", href: "/communications" },
          tags: ["Family", item.timeAgo],
        },
      ),
    )

  const orderNotes = clinical.physicianOrders.items
    .filter((item) => item.residentId === residentId)
    .slice(0, 1)
    .map((item) =>
      residentChartNote(
        `order-${item.id}`,
        residentId,
        "Provider Note",
        item.physician ?? resident.primaryPhysician,
        providerNoteTimestamp(residentId),
        item.orderType ?? "Order review",
        item.description,
        {
          linkedModule: { label: "Physician Orders", href: "/clinical/physician-orders" },
          tags: ["Order", item.urgency],
        },
      ),
    )

  const incident = incidentCenter.incidents.find((item) => item.residentId === residentId)
  const incidentNotes =
    incident && !progressNotes.some((note) => note.noteType === "Incident Note")
      ? [
          residentChartNote(
            `incident-${incident.id}`,
            residentId,
            "Incident Note",
            "Clinical Ops",
            incident.occurredAt,
            incident.incidentType,
            `${incident.summary} Follow-up still includes ${incident.followUps.map((item) => item.title).join(", ").toLowerCase()}.`,
            {
              flagged: incident.severity === "critical",
              linkedModule: { label: "Incident Center", href: "/clinical/incidents" },
              tags: incident.rootCauseTags,
            },
          ),
        ]
      : []

  const careTrackerResident = careTracker.residents.find((item) => item.residentId === residentId)
  const careTrackerNotes = (careTrackerResident?.services ?? [])
    .filter((item) => item.status !== "completed" || item.isUnscheduled)
    .slice(0, 2)
    .map((item) =>
      residentChartNote(
        `care-${item.id}`,
        residentId,
        "Care Tracker",
        item.assignedTo,
        careServiceTimestamp(item.windowLabel),
        item.serviceName,
        item.note ??
          (item.isUnscheduled
            ? `Unscheduled ${item.serviceName.toLowerCase()} was documented for billing review.`
            : `${item.serviceName} remains ${item.status} and should be reviewed before handoff.`),
        {
          linkedModule: { label: "Care Tracker", href: "/clinical/care-tracker" },
          tags: [item.category, item.status, item.isUnscheduled ? "unscheduled" : resident.shortCareLevel],
        },
      ),
    )

  const manualNotes: Record<string, ResidentChartNote[]> = {
    "r-002": [
      residentChartNote(
        "late-r-002-1",
        "r-002",
        "Late Entry",
        "Overnight CNA",
        "Mar 17, 9:05 AM",
        "Late entry for overnight agitation episode",
        "Late entry added after shift handoff to document the second evening escalation, PRN response, and safe redirection back to room.",
        {
          lateEntry: {
            originalDate: "Mar 16, 10:45 PM",
            reason: "Entered after handoff once the overnight behavior log and witness details were verified.",
          },
          linkedModule: { label: "Incident Center", href: "/clinical/incidents" },
          tags: ["Late entry", "Behavioral"],
        },
      ),
    ],
  }

  const notes = [
    ...progressNotes,
    ...(manualNotes[residentId] ?? []),
    ...incidentNotes,
    ...familyNotes,
    ...orderNotes,
    ...careTrackerNotes,
  ]

  if (notes.length < 2) {
    resident.aiInsights.slice(0, 2 - notes.length).forEach((insight, index) => {
      notes.push(
        residentChartNote(
          `insight-${residentId}-${index + 1}`,
          residentId,
          resident.status === "LOA" ? "Clinical Note" : "Admission Follow-Up",
          OXNARD_OWNER,
          insightTimestamp(index),
          "Resident update",
          insight,
          {
            tags: [resident.shortCareLevel, "AI summary"],
          },
        ),
      )
    })
  }

  const dedupedNotes = dedupeChartNotes(notes)
  const sortedNotes = [...dedupedNotes].sort((a, b) => chartTimestampValue(b.timestamp) - chartTimestampValue(a.timestamp))
  const familyTouches = sortedNotes.filter((item) => item.noteType === "Family Follow-Up").length
  const openClinicalLoops =
    clinical.assessmentsDue.items.filter((item) => item.residentId === residentId).length +
    clinical.carePlans.items.filter((item) => item.residentId === residentId).length +
    clinical.physicianOrders.items.filter((item) => item.residentId === residentId).length +
    clinical.incidentFollowUp.items.filter((item) => item.residentId === residentId).length

  const aiSignals = [
    incident
      ? `${resident.fullName}'s chart still has an open ${incident.incidentType.toLowerCase()} loop touching clinical follow-up and handoff discipline.`
      : `${resident.fullName}'s chart is currently being driven more by routine follow-up than acute incident work.`,
    careTrackerResident && careTrackerResident.exceptionCount > 0
      ? `Point-of-care documentation shows ${careTrackerResident.exceptionCount} active care execution exception${careTrackerResident.exceptionCount > 1 ? "s" : ""} tied to this resident today.`
      : `Today's service documentation for ${resident.fullName} has no active care exceptions driving escalation.`,
  ]

  return {
    residentId,
    summary: {
      notesLast7Days: sortedNotes.length,
      flaggedNotes: sortedNotes.filter((item) => item.flagged).length,
      familyTouches,
      openClinicalLoops,
      lastEntry: sortedNotes[0]?.timestamp ?? "No entries",
    },
    aiSignals,
    notes: sortedNotes,
  }
}

export function buildOxnardResidentFaceSheetData(residentId: string): ResidentFaceSheetData {
  const resident = requireResident(residentId)
  const clinical = buildOxnardClinicalDashboardData()
  const incident = buildOxnardIncidentCenterData().incidents.find((item) => item.residentId === residentId)
  const careTrackerResident = buildOxnardCareTrackerData().residents.find((item) => item.residentId === residentId)
  const declineWatch = clinical.declineWatch.items.find((item) => item.residentId === residentId)

  const faceSheetOverrides = residentFaceSheetOverrides(residentId)
  const currentRisks = [
    `${resident.fallRisk} fall risk`,
    `${resident.acuityLevel} acuity`,
    ...(incident ? [incident.incidentType] : []),
    ...(declineWatch ? [declineWatch.reason] : []),
  ].slice(0, 4)

  const currentInstructions = [
    ...faceSheetOverrides.currentInstructions,
    ...(careTrackerResident?.riskFlags ?? []),
  ].slice(0, 5)

  return {
    residentId,
    residentName: resident.fullName,
    preferredName: resident.preferredName,
    room: resident.unitNumber,
    careLevel: resident.careLevel,
    status: resident.status,
    dateOfBirth: resident.dateOfBirth,
    age: resident.age,
    gender: resident.gender,
    moveInDate: resident.moveInDate,
    primaryPhysician: resident.primaryPhysician,
    pharmacy: faceSheetOverrides.pharmacy,
    codeStatus: faceSheetOverrides.codeStatus,
    dietOrder: resident.dietaryRestrictions.join(", ") || "Regular",
    payerType: resident.payerType,
    monthlyRate: resident.monthlyRate,
    insurancePrimary: resident.insurancePrimary,
    insuranceSecondary: resident.insuranceSecondary,
    emergencyContacts: resident.emergencyContacts,
    diagnoses: resident.diagnoses,
    allergies: resident.allergies,
    currentRisks,
    currentInstructions,
    equipment: faceSheetOverrides.equipment,
    medications: {
      activeCount: resident.medications.filter((medication) => medication.status === "Active").length,
      prnCount: resident.medications.filter((medication) => medication.status === "PRN").length,
      keyMeds: resident.medications.slice(0, 4).map((medication) => `${medication.name} ${medication.dosage}`),
    },
    recentVitals: {
      bloodPressure: resident.recentVitals.bloodPressure,
      heartRate: resident.recentVitals.heartRate,
      temperature: resident.recentVitals.temperature,
      oxygenSaturation: resident.recentVitals.oxygenSaturation,
      weight: resident.recentVitals.weight,
      recordedAt: resident.recentVitals.recordedAt,
    },
    clinicalSummary: faceSheetOverrides.clinicalSummary ?? resident.aiInsights.slice(0, 2).join(" "),
  }
}

export function buildOxnardArchivesData(): ArchivesData {
  const items: ArchiveRecord[] = [
    archiveRecord(
      "archive-001",
      "Dorothy Reynolds",
      "212-A",
      "AL",
      "Transferred",
      "Transferred to skilled nursing for short-term rehab after mobility decline.",
      "Mar 9, 2026",
      "Jul 8, 2025",
      "Maria Santos MSW",
      "Coastal Rehab Center",
      "LTC Insurance",
      5200,
      245,
      "Records packet sent to Coastal Rehab and billing stop date confirmed.",
      "Two-person transfer needs escalated over the final 10 days, and therapy recommended a SNF step-down before return evaluation.",
      ["SNF transfer", "Rehab packet sent"],
      [
        archiveDocument("archive-001-doc-1", "Discharge summary", "Complete", "Mar 9, 2026"),
        archiveDocument("archive-001-doc-2", "Medication reconciliation", "Sent", "Mar 9, 2026"),
        archiveDocument("archive-001-doc-3", "Face sheet handoff", "Sent", "Mar 9, 2026"),
      ],
      [
        archiveTimelineEntry("archive-001-tl-1", "Mar 4, 2026", "Therapy escalation", "PT documented that Dorothy now required two-person transfer support for toileting and bed mobility."),
        archiveTimelineEntry("archive-001-tl-2", "Mar 7, 2026", "Family accepted rehab transfer", "Family and physician agreed to a skilled nursing rehab step-down before any assisted living return decision."),
        archiveTimelineEntry("archive-001-tl-3", "Mar 9, 2026", "Archive released", "Discharge packet, med list, and transport summary were all marked complete and archived the same day."),
      ],
    ),
    archiveRecord(
      "archive-002",
      "Samuel Price",
      "MC-09",
      "MC",
      "Discharged",
      "Transitioned to hospice partner after rapid decline and family comfort-care decision.",
      "Mar 5, 2026",
      "Nov 14, 2024",
      "Jennifer Adams RN",
      "Serenity Hospice Residence",
      "LTC Insurance",
      7600,
      477,
      "Clinical chart closed; hospice handoff packet acknowledged.",
      "Samuel's decline accelerated in late February, and the family chose a hospice environment with 24/7 symptom management support.",
      ["Hospice", "Closed clinical record"],
      [
        archiveDocument("archive-002-doc-1", "Hospice transition summary", "Complete", "Mar 5, 2026"),
        archiveDocument("archive-002-doc-2", "POLST and code-status packet", "Sent", "Mar 5, 2026"),
        archiveDocument("archive-002-doc-3", "Final MAR extract", "Complete", "Mar 5, 2026"),
      ],
      [
        archiveTimelineEntry("archive-002-tl-1", "Feb 27, 2026", "Goals-of-care review", "Family conference documented the comfort-care pivot and hospice referral request."),
        archiveTimelineEntry("archive-002-tl-2", "Mar 3, 2026", "Hospice intake approved", "Partner hospice accepted same-week placement after physician certification."),
        archiveTimelineEntry("archive-002-tl-3", "Mar 5, 2026", "Resident discharged to hospice", "Clinical handoff, med reconciliation, and room turnover authorization were completed before transport."),
      ],
    ),
    archiveRecord(
      "archive-003",
      "Irene Morales",
      "IL-09",
      "IL",
      "Discharged",
      "Returned home after family relocated her closer to adult children in Ventura.",
      "Mar 1, 2026",
      "Jan 18, 2025",
      "Maria Santos MSW",
      "Family home",
      "Private Pay",
      3400,
      407,
      "Account closed and final statement delivered to family portal.",
      "Irene remained functionally stable, and the move was driven by geography rather than care breakdown or clinical decline.",
      ["Returned home", "Family relocation"],
      [
        archiveDocument("archive-003-doc-1", "Resident move-out summary", "Complete", "Mar 1, 2026"),
        archiveDocument("archive-003-doc-2", "Final statement", "Sent", "Mar 2, 2026"),
      ],
      [
        archiveTimelineEntry("archive-003-tl-1", "Feb 19, 2026", "Move-out notice logged", "Family gave notice after securing a condo near their Ventura home."),
        archiveTimelineEntry("archive-003-tl-2", "Feb 27, 2026", "Records requested", "Family requested the most recent medication list and physician contact sheet."),
        archiveTimelineEntry("archive-003-tl-3", "Mar 1, 2026", "Resident discharged home", "Move-out was completed without open clinical or billing follow-up."),
      ],
    ),
    archiveRecord(
      "archive-004",
      "Peter Romano",
      "305-A",
      "AL",
      "Hospital Hold",
      "Long-stay hospital hold opened while return-to-community readiness is still being determined.",
      "Mar 14, 2026",
      "May 10, 2025",
      "Lisa Park RN",
      "St. John's Regional Medical Center",
      "Medicare",
      5800,
      309,
      "Hospital-utilization review remains open and return date is still unknown.",
      "Peter was admitted after CHF exacerbation, and the team is holding his historical chart in an archive-ready state until return planning is finalized.",
      ["Hospital hold", "Return pending"],
      [
        archiveDocument("archive-004-doc-1", "Hospital transfer packet", "Sent", "Mar 14, 2026"),
        archiveDocument("archive-004-doc-2", "Return readiness checklist", "Pending", "Mar 17, 2026"),
        archiveDocument("archive-004-doc-3", "Payer authorization notes", "Complete", "Mar 16, 2026"),
      ],
      [
        archiveTimelineEntry("archive-004-tl-1", "Mar 14, 2026", "Transferred to hospital", "EMS transfer completed after overnight shortness of breath and physician escalation."),
        archiveTimelineEntry("archive-004-tl-2", "Mar 15, 2026", "Hold status opened", "Business office moved Peter into a hospital-hold archive state while his bed status and payer coverage were reviewed."),
        archiveTimelineEntry("archive-004-tl-3", "Mar 17, 2026", "Return review pending", "Clinical team is still waiting on discharge planning and home oxygen determination."),
      ],
    ),
    archiveRecord(
      "archive-005",
      "Gloria Chen",
      "208-A",
      "AL",
      "Deceased",
      "Resident passed away peacefully with family present after comfort-care transition.",
      "Feb 22, 2026",
      "Aug 2, 2024",
      "Jennifer Adams RN",
      "Chart closed",
      "Private Pay",
      5000,
      569,
      "Death certificate packet confirmed; account closure and room turnover are complete.",
      "Comfort-care measures were already in place, and the family requested immediate closure with memorial information attached to the archived chart.",
      ["Closed account", "Memorial packet"],
      [
        archiveDocument("archive-005-doc-1", "Final nursing summary", "Complete", "Feb 22, 2026"),
        archiveDocument("archive-005-doc-2", "Death certificate packet", "Sent", "Feb 24, 2026"),
        archiveDocument("archive-005-doc-3", "Family memorial preference note", "Complete", "Feb 23, 2026"),
      ],
      [
        archiveTimelineEntry("archive-005-tl-1", "Feb 18, 2026", "Comfort-care status documented", "Family and physician finalized comfort measures and memorial preferences."),
        archiveTimelineEntry("archive-005-tl-2", "Feb 22, 2026", "Resident death recorded", "Time of death, family notifications, and physician note were all closed the same morning."),
        archiveTimelineEntry("archive-005-tl-3", "Feb 24, 2026", "Archive packet completed", "Clinical closure, certificate packet, and account closeout were transmitted to the family representative."),
      ],
    ),
  ]

  return {
    summary: {
      archivedCount: items.length,
      recentDischarges: items.filter((item) => archiveDateValue(item.archiveDate) >= archiveDateValue("Feb 16, 2026")).length,
      hospitalHoldCount: items.filter((item) => item.archiveStatus === "Hospital Hold").length,
      deceasedCount: items.filter((item) => item.archiveStatus === "Deceased").length,
      documentCount: items.reduce((sum, item) => sum + item.documents.length, 0),
    },
    aiSignals: [
      "Archive access is strongest when discharge packets, billing closure, and family-facing records all close on the same day.",
      "Peter Romano is the only open hospital-hold archive and should stay visible until return planning is resolved.",
      "Most recent archive exits were operationally clean, which helps the demo feel like the product supports the full resident lifecycle instead of only the active census.",
    ],
    items,
  }
}

export function buildOxnardReportsData(): ReportingData {
  const clinical = buildOxnardClinicalDashboardData()
  const incidentCenter = buildOxnardIncidentCenterData()
  const careTracker = buildOxnardCareTrackerData()
  const careLevelWatch = buildOxnardCareLevelWatchData()
  const billing = buildOxnardBillingData()
  const operations = buildOxnardOperationsData()
  const transitions = buildOxnardTransitionsData()
  const residents = oxnardSnapshot.residents
  const staffingReportRows = [
    { id: "staff-r1", area: "Memory Care", role: "CNA", coverage: "6/8", status: "unresolved", openSince: "Open 3h" },
    { id: "staff-r2", area: "Memory Care", role: "CNA (Agency)", coverage: "0/2", status: "pending-agency", openSince: "Agency pending 2h" },
    { id: "staff-r3", area: "AL Wing", role: "RN", coverage: "1/2", status: "unresolved", openSince: "Open 5h" },
    { id: "staff-r4", area: "Facility", role: "Maintenance Tech", coverage: "1/2", status: "unresolved", openSince: "Review this afternoon" },
  ]
  const staffingOpenShifts = 3
  const staffingOvertimeRiskPct = 8

  const bathingServices = careTracker.residents
    .flatMap((resident) => resident.services)
    .filter((service) => /bath|shower/i.test(service.serviceName))

  const laundryServices = careTracker.residents
    .flatMap((resident) => resident.services)
    .filter((service) => service.category === "laundry")

  const specialCareResidents = residents.filter(
    (resident) =>
      resident.acuityLevel === "High" ||
      resident.dietaryRestrictions.length > 1 ||
      resident.fallRisk === "High",
  )

  const careLevelUnitCounts = {
    IL: oxnardSnapshot.units.filter((unit) => unit.careLevel === "IL").length,
    AL: oxnardSnapshot.units.filter((unit) => unit.careLevel === "AL").length,
    MC: oxnardSnapshot.units.filter((unit) => unit.careLevel === "MC").length,
  }

  const reports: ReportDefinition[] = [
    reportDefinition(
      "report-clinical-alerts",
      "Unresolved Clinical Alerts",
      "clinical",
      "Open incident follow-up queue with owners and due windows.",
      `${incidentCenter.summary.openIncidents} open incidents`,
      `${incidentCenter.summary.followUpsDue} follow-ups due today`,
      "Updated Mar 17, 8:55 AM",
      ["PDF", "Excel", "CSV"],
      ["Resident", "Room", "Follow-up", "Owner", "Due"],
      incidentCenter.focusQueue.slice(0, 5).map((item) =>
        reportRow(item.id, [item.residentName, item.room, item.title, item.owner, item.dueLabel], item.residentId, item.residentName, item.room),
      ),
      incidentCenter.focusQueue.length,
      { label: "Incident Center", href: "/clinical/incidents" },
    ),
    reportDefinition(
      "report-overdue-assessments",
      "Overdue Assessments",
      "clinical",
      "Assessment queue with overdue, due-today, and upcoming clinical reviews.",
      `${clinical.assessmentsDue.totalOverdue} overdue`,
      `${clinical.assessmentsDue.dueToday} due today`,
      "Updated Mar 17, 8:40 AM",
      ["PDF", "Excel"],
      ["Resident", "Room", "Assessment", "Status", "Due"],
      clinical.assessmentsDue.items.slice(0, 5).map((item) =>
        reportRow(item.id, [item.residentName, item.room, item.assessmentType, item.status, item.dueDate], item.residentId, item.residentName, item.room),
      ),
      clinical.assessmentsDue.items.length,
      { label: "Assessments", href: "/clinical/assessments" },
    ),
    reportDefinition(
      "report-care-plan-queue",
      "Care Plan Review Queue",
      "clinical",
      "Overdue and pending care-plan updates that still require chart closure.",
      `${clinical.carePlans.overdueReviews} overdue reviews`,
      `${clinical.carePlans.pendingUpdates} pending updates`,
      "Updated Mar 17, 8:30 AM",
      ["PDF", "Excel"],
      ["Resident", "Room", "Reason", "Status", "Due"],
      clinical.carePlans.items.slice(0, 5).map((item) =>
        reportRow(item.id, [item.residentName, item.room, item.reason, item.status ?? "pending", item.dueDate], item.residentId, item.residentName, item.room),
      ),
      clinical.carePlans.items.length,
      { label: "Care Plans", href: "/clinical/care-plans" },
    ),
    reportDefinition(
      "report-special-care-needs",
      "Special Care Needs",
      "clinical",
      "Residents with higher-acuity support needs, diet precautions, or elevated fall risk.",
      `${specialCareResidents.length} elevated-need residents`,
      `${specialCareResidents.filter((resident) => resident.shortCareLevel === "MC").length} in Memory Care`,
      "Updated Mar 17, 7:50 AM",
      ["PDF", "CSV"],
      ["Resident", "Room", "Care level", "Need", "Precaution"],
      specialCareResidents.slice(0, 5).map((resident) =>
        reportRow(
          `special-${resident.id}`,
          [
            resident.fullName,
            resident.unitNumber,
            resident.shortCareLevel,
            resident.diagnoses[0] ?? resident.acuityLevel,
            resident.dietaryRestrictions[0] ?? `${resident.fallRisk} fall risk`,
          ],
          resident.id,
          resident.fullName,
          resident.unitNumber,
        ),
      ),
      specialCareResidents.length,
      { label: "Residents", href: "/residents" },
    ),
    reportDefinition(
      "report-incident-trend",
      "Incident Trend",
      "clinical",
      "Seven-day view of incidents opened versus resolved across the building.",
      `${incidentCenter.summary.resolvedLast7Days} resolved in 7d`,
      `${incidentCenter.summary.pendingNotifications} notifications still pending`,
      "Updated Mar 17, 9:05 AM",
      ["PDF", "CSV"],
      ["Day", "Opened", "Resolved"],
      incidentCenter.trend.map((point) => reportRow(point.label, [point.label, `${point.open}`, `${point.resolved}`])),
      incidentCenter.trend.length,
      { label: "Incident Center", href: "/clinical/incidents" },
    ),
    reportDefinition(
      "report-census-occupancy",
      "Census And Occupancy",
      "operations",
      "Daily occupancy and census distribution by care level.",
      `${oxnardSnapshot.census.total}/${oxnardSnapshot.totalUnits} occupied`,
      `${oxnardSnapshot.totalUnits - oxnardSnapshot.census.total} units open`,
      "Updated Mar 17, 6:15 AM",
      ["PDF", "Excel", "CSV"],
      ["Level", "Occupied", "Capacity", "Occupancy"],
      [
        reportRow("census-il", ["IL", `${oxnardSnapshot.census.IL}`, `${careLevelUnitCounts.IL}`, `${percentage(oxnardSnapshot.census.IL, careLevelUnitCounts.IL)}%`]),
        reportRow("census-al", ["AL", `${oxnardSnapshot.census.AL}`, `${careLevelUnitCounts.AL}`, `${percentage(oxnardSnapshot.census.AL, careLevelUnitCounts.AL)}%`]),
        reportRow("census-mc", ["MC", `${oxnardSnapshot.census.MC}`, `${careLevelUnitCounts.MC}`, `${percentage(oxnardSnapshot.census.MC, careLevelUnitCounts.MC)}%`]),
      ],
      3,
      { label: "Residents", href: "/residents" },
    ),
    reportDefinition(
      "report-loa-transitions",
      "LOA And Transition Watch",
      "operations",
      "Residents on leave and active cross-functional transition workflows.",
      `${residents.filter((resident) => resident.status === "LOA").length} residents on LOA`,
      `${transitions.summary.activeTransitions} active transitions`,
      "Updated Mar 17, 7:20 AM",
      ["PDF", "Excel"],
      ["Resident", "Unit", "Type", "Status", "Date"],
      transitions.activeTransitions.slice(0, 5).map((transition) =>
        reportRow(
          transition.id,
          [transition.resident, transition.unit, transition.type, transition.status, transition.date],
          undefined,
          transition.resident,
          transition.unit,
        ),
      ),
      transitions.activeTransitions.length,
      { label: "Transitions", href: "/transitions" },
    ),
    reportDefinition(
      "report-resident-contacts",
      "Resident Contacts Directory",
      "operations",
      "Primary family and emergency contacts across the active Oxnard census.",
      `${residents.reduce((sum, resident) => sum + resident.emergencyContacts.length, 0)} contacts on file`,
      `${residents.length} active resident records linked`,
      "Updated Mar 17, 6:45 AM",
      ["PDF", "CSV"],
      ["Resident", "Room", "Primary Contact", "Relation", "Phone"],
      residents
        .filter((resident) => resident.emergencyContacts.length > 0)
        .slice(0, 5)
        .map((resident) =>
          reportRow(
            `contact-${resident.id}`,
            [
              resident.fullName,
              resident.unitNumber,
              resident.emergencyContacts[0].name,
              resident.emergencyContacts[0].relation,
              resident.emergencyContacts[0].phone,
            ],
            resident.id,
            resident.fullName,
            resident.unitNumber,
          ),
        ),
      residents.length,
      { label: "Family Profiles", href: "/residents" },
    ),
    reportDefinition(
      "report-bathing-schedule",
      "Bathing Schedule",
      "operations",
      "Scheduled bathing and shower assists with exception visibility for the current day.",
      `${bathingServices.length} bathing services`,
      `${bathingServices.filter((service) => service.status !== "completed").length} still incomplete`,
      "Updated Mar 17, 11:10 AM",
      ["PDF", "CSV"],
      ["Resident", "Room", "Service", "Window", "Status"],
      bathingServices.slice(0, 5).map((service) =>
        reportRow(service.id, [service.residentName, service.room, service.serviceName, service.windowLabel, service.status], service.residentId, service.residentName, service.room),
      ),
      bathingServices.length,
      { label: "Care Tracker", href: "/clinical/care-tracker" },
    ),
    reportDefinition(
      "report-laundry-schedule",
      "Laundry Schedule",
      "operations",
      "Laundry rounds, pickup exceptions, and unscheduled service capture.",
      `${laundryServices.length} laundry services`,
      `${laundryServices.filter((service) => service.isUnscheduled).length} unscheduled pickups`,
      "Updated Mar 17, 11:15 AM",
      ["PDF", "CSV"],
      ["Resident", "Room", "Window", "Status", "Billing"],
      laundryServices.slice(0, 5).map((service) =>
        reportRow(
          service.id,
          [
            service.residentName,
            service.room,
            service.windowLabel,
            service.status,
            service.billableAmount ? `$${service.billableAmount}` : "Routine",
          ],
          service.residentId,
          service.residentName,
          service.room,
        ),
      ),
      laundryServices.length,
      { label: "Care Tracker", href: "/clinical/care-tracker" },
    ),
    reportDefinition(
      "report-staffing-estimate",
      "Staffing Estimate / FTE Watch",
      "operations",
      "Coverage gaps, open shifts, and acuity-driven staffing pressure.",
      `${staffingOpenShifts} open shifts`,
      `${staffingOvertimeRiskPct}% OT risk`,
      "Updated Mar 17, 11:05 AM",
      ["PDF", "Excel"],
      ["Area", "Role", "Coverage", "Status", "Open Since"],
      staffingReportRows.map((gap) =>
        reportRow(gap.id, [gap.area, gap.role, gap.coverage, gap.status, gap.openSince]),
      ),
      staffingReportRows.length,
      { label: "Staffing", href: "/staff" },
    ),
    reportDefinition(
      "report-payer-mix",
      "Payer Mix",
      "financial",
      "Recurring monthly revenue by payer source across the occupied census.",
      `$${billing.summary.monthlyRevenue.toLocaleString()} MRR`,
      `${billing.payerMix.length} payer sources`,
      "Updated Mar 17, 7:30 AM",
      ["PDF", "Excel", "CSV"],
      ["Payer", "Residents", "Revenue", "Mix"],
      billing.payerMix.map((entry) =>
        reportRow(`payer-${entry.name}`, [entry.name, `${entry.count}`, `$${entry.monthlyRevenue.toLocaleString()}`, `${entry.pct}%`]),
      ),
      billing.payerMix.length,
      { label: "Billing", href: "/billing" },
    ),
    reportDefinition(
      "report-ar-aging",
      "AR Aging",
      "financial",
      "Receivables aging buckets and collections visibility.",
      `$${billing.summary.outstandingAR.toLocaleString()} outstanding AR`,
      `${billing.summary.collectionsRate}% collections rate`,
      "Updated Mar 17, 7:35 AM",
      ["PDF", "Excel"],
      ["Bucket", "Amount", "Accounts"],
      billing.arAging.map((bucket) =>
        reportRow(`ar-${bucket.label}`, [bucket.label, `$${bucket.amount.toLocaleString()}`, `${bucket.count}`]),
      ),
      billing.arAging.length,
      { label: "Billing", href: "/billing/accounts-receivable" },
    ),
    reportDefinition(
      "report-care-level-watch",
      "Care Level Change Watch",
      "financial",
      "Residents under reassessment review with likely billing or staffing impact.",
      `${careLevelWatch.summary.activeReviews} residents under review`,
      `$${careLevelWatch.summary.monthlyRevenueOpportunity.toLocaleString()}/mo possible uplift`,
      "Updated Mar 17, 8:20 AM",
      ["PDF", "Excel"],
      ["Resident", "Room", "Current", "Recommendation", "Impact"],
      careLevelWatch.items.map((item) =>
        reportRow(
          `clw-${item.id}`,
          [
            item.residentName,
            item.room,
            item.currentCareLevel,
            item.recommendedCareLevel,
            `+$${item.monthlyRevenueDelta}/mo · ${item.staffingImpactLabel}`,
          ],
          item.residentId,
          item.residentName,
          item.room,
        ),
      ),
      careLevelWatch.items.length,
      { label: "Clinical Assessments", href: "/clinical/assessments" },
    ),
    reportDefinition(
      "report-revenue-risk",
      "Revenue At Risk",
      "financial",
      "Move-in blockers, payer exposure, and service revenue still awaiting action.",
      `$${(billing.summary.revenueAtRisk + careTracker.summary.revenuePendingReview).toLocaleString()} at risk`,
      `$${operations.summary.revenueAtRisk.toLocaleString()} from blocked occupancy`,
      "Updated Mar 17, 11:20 AM",
      ["PDF", "Excel", "CSV"],
      ["Source", "Resident", "Unit", "Exposure", "Next step"],
      [
        reportRow("risk-1", ["Blocked move-in", "George Sullivan", "204-B", "$5,400/mo", "Close HVAC blocker"], undefined, "George Sullivan", "204-B"),
        reportRow("risk-2", ["Medicaid reauth", "Donald Washington", "306-A", "$6,200/mo", "Submit renewal before Apr 1"], undefined, "Donald Washington", "306-A"),
        reportRow("risk-3", ["Pending service review", "Dorothy Campbell", "MC-08", "$35", "Approve unscheduled laundry charge"], "r-007", "Dorothy Campbell", "MC-08"),
      ],
      3,
      { label: "Billing", href: "/billing" },
    ),
    reportDefinition(
      "report-captured-service-revenue",
      "Captured Service Revenue",
      "financial",
      "Unscheduled services already documented as billable support.",
      `$${careTracker.summary.revenueCaptured.toLocaleString()} captured`,
      `$${careTracker.summary.revenuePendingReview.toLocaleString()} pending review`,
      "Updated Mar 17, 11:25 AM",
      ["PDF", "CSV"],
      ["Resident", "Room", "Service", "Amount", "Status"],
      careTracker.revenueSignals.map((signal) =>
        reportRow(signal.id, [signal.residentName, signal.room, signal.title, `$${signal.amount}`, signal.status], signal.residentId, signal.residentName, signal.room),
      ),
      careTracker.revenueSignals.length,
      { label: "Care Tracker", href: "/clinical/care-tracker" },
    ),
  ]

  const categoryCounts = reports.reduce<Record<ReportCategory, number>>(
    (acc, report) => {
      acc[report.category] += 1
      return acc
    },
    { clinical: 0, operations: 0, financial: 0 },
  )

  const categories = [
    {
      id: "clinical" as const,
      label: "Clinical",
      description: "Alerts, incidents, assessments, and higher-acuity care monitoring.",
      reportCount: categoryCounts.clinical,
      href: "/reports/clinical",
      highlightMetric: `${incidentCenter.summary.followUpsDue} clinical follow-ups due today`,
    },
    {
      id: "operations" as const,
      label: "Operations",
      description: "Census, resident services, transition watch, and staffing pressure.",
      reportCount: categoryCounts.operations,
      href: "/reports/operations",
      highlightMetric: `${oxnardSnapshot.census.total}/${oxnardSnapshot.totalUnits} occupied with ${staffingOpenShifts} open shifts`,
    },
    {
      id: "financial" as const,
      label: "Financial",
      description: "Payer mix, receivables, revenue risk, and care-linked billing visibility.",
      reportCount: categoryCounts.financial,
      href: "/reports/financial",
      highlightMetric: `$${billing.summary.monthlyRevenue.toLocaleString()} MRR with $${billing.summary.outstandingAR.toLocaleString()} AR`,
    },
  ]

  const recentRuns: ReportRun[] = [
    reportRun("run-1", "report-census-occupancy", "Census And Occupancy", "operations", "Mar 17, 6:18 AM", "PDF", "Ready"),
    reportRun("run-2", "report-payer-mix", "Payer Mix", "financial", "Mar 17, 7:32 AM", "Excel", "Ready"),
    reportRun("run-3", "report-overdue-assessments", "Overdue Assessments", "clinical", "Mar 17, 8:42 AM", "PDF", "Ready"),
    reportRun("run-4", "report-staffing-estimate", "Staffing Estimate / FTE Watch", "operations", "Mar 17, 11:10 AM", "Excel", "Scheduled"),
    reportRun("run-5", "report-revenue-risk", "Revenue At Risk", "financial", "Mar 17, 11:24 AM", "CSV", "Ready"),
  ]

  return {
    operatingDate: OPERATING_DATE,
    summary: {
      totalReports: reports.length,
      recentRuns: recentRuns.length,
      scheduledExports: recentRuns.filter((run) => run.status === "Scheduled").length,
      categories: categories.length,
    },
    aiSignals: [
      "The strongest Oxnard report story today combines clinical follow-up debt, staffing pressure, and revenue protection into one shared operating picture.",
      "Care Tracker and Incident Center now feed directly into report outputs instead of living as isolated module views.",
    ],
    categorySignals: {
      clinical: [
        `${incidentCenter.summary.followUpsDue} incident follow-ups and ${clinical.assessmentsDue.totalOverdue} overdue assessments are driving the clinical reporting pack.`,
        "Margaret Thompson, Harold Mitchell, and Robert Garcia are the residents most likely to appear across multiple clinical reports today.",
      ],
      operations: [
        `${oxnardSnapshot.census.total}/${oxnardSnapshot.totalUnits} occupancy and ${staffingOpenShifts} open shifts create the main operations narrative for Oxnard.`,
        "Service execution reports are now tied to live Care Tracker events rather than static mock schedules.",
      ],
      financial: [
        `$${billing.summary.monthlyRevenue.toLocaleString()} MRR remains stable, but blocked occupancy and payer follow-up still create avoidable exposure.`,
        "Captured unscheduled services now appear in the reporting layer so billing stories stay connected to daily care execution.",
      ],
    },
    categories,
    reports,
    recentRuns,
    featuredReportIds: ["report-clinical-alerts", "report-census-occupancy", "report-revenue-risk"].map((id) =>
      reports.find((report) => report.id === id)?.id ?? id,
    ),
  }
}

export function buildOxnardDashboardData(): DashboardData {
  const billing = buildOxnardBillingData()
  const operations = buildOxnardOperationsData()
  const communications = buildOxnardCommunicationsData()

  const pendingFamilyMessages = communications.threads.filter(
    (thread) =>
      thread.category === "family" &&
      ["needs-response", "escalated", "in-progress"].includes(thread.status),
  )

  return {
    occupancy: { occupied: oxnardSnapshot.census.total, total: oxnardSnapshot.totalUnits },
    revenue: { current: billing.summary.monthlyRevenue, trend: 2.4, label: "contracted MRR vs Feb" },
    census: {
      total: oxnardSnapshot.census.total,
      il: oxnardSnapshot.census.IL,
      al: oxnardSnapshot.census.AL,
      mc: oxnardSnapshot.census.MC,
    },
    careLevels: [
      { level: "IL", count: oxnardSnapshot.census.IL },
      { level: "AL", count: oxnardSnapshot.census.AL },
      { level: "MC", count: oxnardSnapshot.census.MC },
    ],
    revenueTrend: [
      { month: "Oct", revenue: monthlyRevenue - 11600, expenses: 193500 },
      { month: "Nov", revenue: monthlyRevenue - 7900, expenses: 194800 },
      { month: "Dec", revenue: monthlyRevenue - 5600, expenses: 196100 },
      { month: "Jan", revenue: monthlyRevenue - 3200, expenses: 197600 },
      { month: "Feb", revenue: monthlyRevenue - 1800, expenses: 198300 },
      { month: "Mar", revenue: monthlyRevenue, expenses: 199100 },
    ],
    alerts: [
      { id: "a1", type: "critical", title: "Post-fall follow-up open", description: "Margaret Thompson in 214-B needs PT reassessment and care-plan update today.", time: "35 min ago" },
      { id: "a2", type: "warning", title: "204-B move-in blocker", description: "George Sullivan move-in remains blocked by pending HVAC work in 204-B.", time: "Today" },
      { id: "a3", type: "warning", title: "Medication response overdue", description: "Linda Garcia has waited 26 hours for clarification on Robert Garcia's med change.", time: "26 hours" },
    ],
    tasks: [
      { id: "t1", title: "Fill 2 open MC CNA shifts", assignee: "Sarah Chen", priority: "high", dueDate: "Today", completed: false },
      { id: "t2", title: "Escalate 204-B HVAC repair", assignee: "Mark Davis", priority: "high", dueDate: "Today", completed: false },
      { id: "t3", title: "Respond to Garcia family concern", assignee: "Jennifer Adams RN", priority: "high", dueDate: "Today", completed: false },
      { id: "t4", title: "Close Thompson post-fall workflow", assignee: "Jennifer Adams RN", priority: "medium", dueDate: "Today", completed: false },
      { id: "t5", title: "Clear overdue compliance items", assignee: "Sarah Chen", priority: "medium", dueDate: "Mar 20", completed: false },
    ],
    aiInsights: [
      { id: "ai1", title: "Move-In Risk Concentrated in One Unit", description: "A single HVAC blocker in 204-B is now the only obstacle between Oxnard Vista and 96% occupancy.", type: "warning", actionLabel: "View Operations" },
      { id: "ai2", title: "Family Satisfaction Risk Elevated", description: "Garcia and Thompson family threads both need response discipline today to prevent avoidable escalation.", type: "action", actionLabel: "Open Communications" },
      { id: "ai3", title: "Memory Care Coverage Fragile Tonight", description: "Two CNA call-outs in Memory Care expose the highest-acuity cohort to delayed response times.", type: "warning", actionLabel: "View Staffing" },
      { id: "ai4", title: "Admissions Pipeline Still Supports Month-End Growth", description: "One blocked and one ready move-in keep projected occupancy above 94% once room readiness clears.", type: "info" },
    ],
    recentAdmissions: [
      { id: "r-001", name: "Eleanor Vance", unit: "204-A", careLevel: "AL", date: "Mar 12" },
      { id: "r-002", name: "Harold Mitchell", unit: "MC-12", careLevel: "MC", date: "Mar 8" },
      { id: "r-008", name: "Thomas Keller", unit: "IL-09", careLevel: "IL", date: "Mar 3" },
    ],
    morningBriefing: {
      userName: "Sarah",
      items: [
        { id: "mb1", icon: "warning", text: "Margaret Thompson needs same-day post-fall reassessment in 214-B." },
        { id: "mb2", icon: "clipboard", text: "Garcia medication concern has been open since Mar 16 at 8:15 AM." },
        { id: "mb3", icon: "building", text: "204-B is still blocked; George Sullivan move-in remains scheduled for Mar 19." },
        { id: "mb4", icon: "chart", text: "Oxnard Vista remains at 46 of 50 occupied units with one ready move-in behind it." },
      ],
      updatedAgo: "2 minutes ago",
    },
    overdueItems: { assessments: 2, maintenanceRequests: 1, carePlanReviews: 1 },
    readmissionRisk: { total: 5, critical: 2, moderate: 3 },
    occupancyForecast: {
      data: [
        { period: "Today", occupancy: 92 },
        { period: "30d", occupancy: 94 },
        { period: "60d", occupancy: 96 },
        { period: "90d", occupancy: 96 },
      ],
      target: 95,
      moveIns: 2,
      moveOuts: 0,
    },
    revenueOpportunities: {
      totalMonthly: 9200,
      opportunities: [
        { id: "ro1", title: "Clear 204-B blocker", description: "Restores George Sullivan start date and protects one full AL monthly rate.", amount: 5400 },
        { id: "ro2", title: "Complete 310-A orientation", description: "Converts reserved Catherine Moore room into contracted revenue within the week.", amount: 3800 },
      ],
    },
    shiftHandoff: {
      shiftName: "Morning Shift",
      timeRange: "6:00 AM – 2:00 PM",
      date: "Mar 17, 2026",
      items: [
        { id: "sh1", color: "#EF4444", text: "Margaret Thompson fall at 2:30 AM with follow-up workflow still open." },
        { id: "sh2", color: "#F59E0B", text: "Garcia medication concern remains unresolved after 26 hours without family response." },
        { id: "sh3", color: "#EF4444", text: "204-B HVAC repair still unresolved and continues to block George Sullivan's Mar 19 move-in." },
        { id: "sh4", color: "#3B82F6", text: "Eleanor Vance orientation completed, with portal access and care plan work still pending." },
      ],
      preparedBy: "Jennifer Adams RN",
    },
    staffingSnapshot: {
      shiftName: "Evening Shift",
      timeRange: "2:00 PM – 10:00 PM",
      roles: [
        { id: "s1", role: "Nursing (RN/LPN)", onShift: 5, needed: 6 },
        { id: "s2", role: "CNA", onShift: 6, needed: 8 },
        { id: "s3", role: "Activities", onShift: 2, needed: 2 },
        { id: "s4", role: "Dining", onShift: 4, needed: 4 },
        { id: "s5", role: "Maintenance", onShift: 1, needed: 1 },
      ],
      shortSummary: "Short 3 staff tonight: 2 CNAs and 1 nurse support slot.",
    },
    todaySchedule: {
      events: [
        { id: "e1", time: "8:00 AM", title: "Department stand-up", completed: true },
        { id: "e2", time: "10:30 AM", title: "Garcia family follow-up deadline", completed: false, isNext: true },
        { id: "e3", time: "1:00 PM", title: "204-B contractor confirmation checkpoint", completed: false },
        { id: "e4", time: "2:00 PM", title: "Survey prep and compliance review", completed: false },
        { id: "e5", time: "4:00 PM", title: "Memory Care coverage huddle", completed: false },
      ],
    },
    familyEngagement: {
      pendingMessages: pendingFamilyMessages.length,
      visitsToday: 2,
      satisfactionScore: 4.6,
      satisfactionTrend: "flat",
      recentMessages: [
        { id: "fm1", from: "Linda Garcia", regarding: "Robert Garcia", room: "305-A", preview: "Needs clarification on Furosemide dosage change.", timeAgo: "26 hours ago" },
        { id: "fm2", from: "James Thompson", regarding: "Margaret Thompson", room: "214-B", preview: "Requested PT reassessment timing after fall.", timeAgo: "4 hours ago" },
      ],
    },
    operatingBrief: {
      items: [
        { id: "ob1", severity: "critical", title: "Memory Care is short 2 CNAs tonight", detail: "Evening coverage is still two aides short across twelve MC residents, including four high-acuity residents.", suggestedAction: "View Staffing", link: "/staff", category: "staffing" },
        { id: "ob2", severity: "critical", title: "Margaret Thompson post-fall workflow remains open", detail: "PT reassessment and care-plan update are both due today after the 2:30 AM fall in 214-B.", suggestedAction: "View Resident", link: "/residents/r-005", category: "clinical" },
        { id: "ob3", severity: "warning", title: "Robert Garcia family concern is overdue", detail: "The Furosemide clarification message sent Mar 16 at 8:15 AM is still unanswered after 26 hours.", suggestedAction: "View Communications", link: "/communications", category: "family" },
        { id: "ob4", severity: "warning", title: "204-B move-in remains blocked by HVAC repair", detail: "George Sullivan is still scheduled for Mar 19, but the room is not yet maintenance complete.", suggestedAction: "View Operations", link: "/property", category: "admissions" },
        { id: "ob5", severity: "info", title: "Three compliance items are overdue before survey prep", detail: "Fire extinguisher inspection, generator load test, and dietary sanitation audit all need closure this week.", suggestedAction: "View Compliance", link: "/compliance", category: "compliance" },
      ],
      updatedAgo: "2 minutes ago",
    },
    moveInReadiness: {
      pendingMoveIns: 2,
      blockedMoveIns: 1,
      blockedReasons: [{ id: "br-1", unit: "204-B", reason: "HVAC repair not completed", daysBlocked: 3 }],
      nextMoveIn: { name: "George Sullivan", unit: "204-B", date: "Mar 19" },
      checklist: {
        roomReady: false,
        maintenanceComplete: false,
        paperworkSigned: true,
        assessmentComplete: true,
        pharmacyReady: false,
        familyOrientation: false,
      },
    },
    laborPressure: {
      overtimeRiskPct: 9,
      agencyShifts: 1,
      uncoveredShifts: 2,
      laborTrendVsPlan: 6,
      topPressureArea: "Memory Care evening CNAs",
    },
    aiNextActions: {
      items: [
        { id: "na1", action: "Escalate 204-B HVAC repair before noon", reason: "George Sullivan's Mar 19 move-in still depends on room readiness.", impact: "Protects $5,400/mo and keeps occupancy plan intact", link: "/property" },
        { id: "na2", action: "Respond to Garcia family today", reason: "The medication concern has been open for 26 hours with no clinical reply.", impact: "Reduces avoidable satisfaction and escalation risk", link: "/communications" },
        { id: "na3", action: "Lock Memory Care coverage for tonight", reason: "Two CNA call-outs leave the highest-acuity cohort exposed.", impact: "Preserves safe staffing across 12 MC residents", link: "/staff" },
      ],
    },
    crossDeptEscalations: {
      items: [
        { id: "ce1", title: "204-B move-in blocked by maintenance", departments: ["Operations", "Admissions"], daysPending: 3, severity: "high" },
        { id: "ce2", title: "Garcia medication concern spans family, clinical, and pharmacy", departments: ["Clinical", "Family", "Pharmacy"], daysPending: 1, severity: "high" },
        { id: "ce3", title: "Betty Anderson LOA return touches nursing, pharmacy, and billing", departments: ["Clinical", "Pharmacy", "Billing"], daysPending: 0, severity: "medium" },
      ],
    },
    revenueAtRisk: {
      totalAtRisk: 10400,
      items: [
        { id: "rar-1", description: "204-B move-in delay for George Sullivan", amount: 5400, category: "move-in-delay" },
        { id: "rar-2", description: "Betty Anderson LOA billing hold through expected Mar 20 return", amount: 5000, category: "billing-gap" },
      ],
    },
    complianceRisk: {
      totalOverdue: 3,
      upcomingSurvey: { type: "Annual state survey", expectedDate: "Apr 2026" },
      riskLevel: "moderate",
      items: [
        { id: "cr-1", title: "Fire extinguisher inspection", dueDate: "Mar 10", status: "overdue" },
        { id: "cr-2", title: "Emergency generator load test", dueDate: "Mar 12", status: "overdue" },
        { id: "cr-3", title: "Dietary sanitation audit", dueDate: "Mar 14", status: "overdue" },
      ],
    },
    operationsBlockers: {
      openWorkOrders: operations.summary.openWorkOrders,
      criticalWorkOrders: operations.summary.criticalCount,
      blockedUnits: operations.summary.blockedUnits,
      avgResolutionDays: operations.summary.avgResolutionDays,
      items: [
        { id: "ops-1", unit: "204-B", issue: "HVAC compressor replacement", daysPending: 3, priority: "critical" },
        { id: "ops-2", unit: "MC Wing", issue: "Exit alarm sensor replacement", daysPending: 4, priority: "standard" },
      ],
    },
    residentEscalations: {
      items: [
        { id: "re-1", residentName: "Margaret Thompson", room: "214-B", issue: "Fall follow-up requires PT reassessment and care-plan update today", severity: "high", timeAgo: "35 min ago" },
        { id: "re-2", residentName: "Robert Garcia", room: "305-A", issue: "Medication concern from family remains unanswered after 26 hours", severity: "high", timeAgo: "26 hours ago" },
        { id: "re-3", residentName: "Harold Mitchell", room: "MC-12", issue: "Behavioral decline watch with family conference still pending", severity: "medium", timeAgo: "1 day ago" },
      ],
    },
    moveOuts: {
      items: [],
    },
  }
}

export function buildOxnardWorklistData(): WorklistData {
  const admissions = buildOxnardAdmissionsData()
  const billing = buildOxnardBillingData()
  const careTracker = buildOxnardCareTrackerData()
  const careLevelWatch = buildOxnardCareLevelWatchData()
  const operations = buildOxnardOperationsData()
  const transitions = buildOxnardTransitionsData()
  const communications = buildOxnardCommunicationsData()
  const clinical = buildOxnardClinicalDashboardData()

  const georgeProspect = admissions.prospects.find((item) => item.name === "George Sullivan")
  const catherineProspect = admissions.prospects.find((item) => item.name === "Catherine Moore")
  const margaretAssessment = clinical.assessmentsDue.items.find((item) => item.residentId === "r-005")
  const robertAssessment = clinical.assessmentsDue.items.find((item) => item.residentId === "r-004")
  const margaretCarePlan = clinical.carePlans.items.find((item) => item.residentId === "r-005")
  const margaretIncident = clinical.incidentFollowUp.items.find((item) => item.residentId === "r-005")
  const haroldIncident = clinical.incidentFollowUp.items.find((item) => item.residentId === "r-002")
  const robertOrder = clinical.physicianOrders.items.find((item) => item.residentId === "r-004")
  const garciaThread = communications.threads.find((item) => item.residentId === "r-004")
  const dorothyTransferMiss = careTracker.exceptionQueue.find(
    (item) => item.residentId === "r-007" && item.status === "missed",
  )
  const dorothyLaundryReview = careTracker.exceptionQueue.find(
    (item) => item.residentId === "r-007" && item.revenueStatus === "pending-review",
  )
  const blockedWorkOrder = operations.workOrders.find((item) => item.id === "wo-001")
  const complianceItem = operations.compliance.find((item) => item.id === "comp-001")
  const bettyTransition = transitions.activeTransitions.find((item) => item.resident === "Betty Anderson")
  const medicaidAlert = billing.alerts.find((item) => item.id === "ba-003")
  const margaretCareLevel = careLevelWatch.items.find((item) => item.residentId === "r-005")
  const haroldCareLevel = careLevelWatch.items.find((item) => item.residentId === "r-002")

  const items = ([
    {
      id: "wl-001",
      title: "Fill two Memory Care CNA gaps for tonight",
      description: "Evening coverage is still two aides short for the highest-acuity wing and needs same-day staffing action.",
      type: "staffing",
      priority: "critical",
      status: "due-today",
      department: "Staffing",
      owner: "Sarah Chen",
      dueLabel: "Today",
      link: "/staff",
      actionLabel: "Lock Coverage",
      aiHint: "Memory Care is where service slippage and incident risk will compound first tonight.",
      tags: ["2 open shifts", "Memory Care"],
      roleViews: ["executive", "clinical", "operations"],
    },
    margaretIncident
      ? {
          id: "wl-002",
          title: "Close Margaret Thompson post-fall follow-up",
          description: `${margaretIncident.incidentType} remains open and still needs PT reassessment plus workflow closure.`,
          type: "incident",
          priority: "critical",
          status: "overdue",
          department: "Clinical",
          owner: "Jennifer Adams RN",
          dueLabel: "Past due",
          link: "/clinical/incidents",
          actionLabel: "Open Incident Center",
          residentId: margaretIncident.residentId,
          residentName: margaretIncident.residentName,
          room: margaretIncident.room,
          aiHint: "This incident should drive care-plan, family communication, and staffing review from one place.",
          tags: ["Post-fall", "Family notified"],
          roleViews: ["clinical", "executive"],
        }
      : null,
    margaretAssessment
      ? {
          id: "wl-003",
          title: `Complete ${margaretAssessment.assessmentType}`,
          description: `Assessment remains ${margaretAssessment.status} after the Mar 17 incident and should be documented today.`,
          type: "assessment",
          priority: "high",
          status: "due-today",
          department: "Clinical",
          owner: margaretAssessment.assignedTo ?? "Charge Nurse",
          dueLabel: margaretAssessment.dueDate,
          link: "/clinical/assessments",
          actionLabel: "Open Assessments",
          residentId: margaretAssessment.residentId,
          residentName: margaretAssessment.residentName,
          room: margaretAssessment.room,
          tags: ["Assessment", margaretAssessment.careLevel ?? "AL"],
          roleViews: ["clinical", "executive"],
        }
      : null,
    margaretCareLevel
      ? {
          id: "wl-003b",
          title: "Post Thompson care-level addendum to billing",
          description: margaretCareLevel.nextAction,
          type: "billing",
          priority: "high",
          status: "due-today",
          department: "Billing",
          owner: margaretCareLevel.billingOwner,
          dueLabel: "Before handoff",
          link: "/billing",
          actionLabel: "Open Revenue",
          residentId: margaretCareLevel.residentId,
          residentName: margaretCareLevel.residentName,
          room: margaretCareLevel.room,
          impactText: `$${margaretCareLevel.monthlyRevenueDelta}/mo once posted`,
          aiHint: "The post-fall support change should hit billing the same day it hits the care plan.",
          tags: ["Care level", margaretCareLevel.recommendedCareLevel],
          roleViews: ["billing", "clinical", "executive"],
        }
      : null,
    robertAssessment
      ? {
          id: "wl-004",
          title: `Finish ${robertAssessment.assessmentType}`,
          description: "Robert Garcia is still on the active hospital-return clock and cannot drift off the board.",
          type: "assessment",
          priority: "medium",
          status: "due-soon",
          department: "Clinical",
          owner: robertAssessment.assignedTo ?? "Charge Nurse",
          dueLabel: robertAssessment.dueDate,
          link: "/clinical/assessments",
          actionLabel: "Review Assessment",
          residentId: robertAssessment.residentId,
          residentName: robertAssessment.residentName,
          room: robertAssessment.room,
          tags: ["Hospital return", robertAssessment.careLevel ?? "AL"],
          roleViews: ["clinical", "executive"],
        }
      : null,
    margaretCarePlan
      ? {
          id: "wl-005",
          title: "Update Thompson fall-prevention care plan",
          description: margaretCarePlan.reason,
          type: "care-plan",
          priority: "high",
          status: "overdue",
          department: "Clinical",
          owner: "Jennifer Adams RN",
          dueLabel: margaretCarePlan.dueDate,
          link: "/clinical/care-plans",
          actionLabel: "Open Care Plans",
          residentId: margaretCarePlan.residentId,
          residentName: margaretCarePlan.residentName,
          room: margaretCarePlan.room,
          aiHint: "The care plan should close the loop on the incident before the next shift handoff.",
          tags: [margaretCarePlan.carePlanType ?? "Care Plan"],
          roleViews: ["clinical", "executive"],
        }
      : null,
    robertOrder
      ? {
          id: "wl-006",
          title: "Get Garcia physician order signed",
          description: robertOrder.description,
          type: "order",
          priority: "high",
          status: "due-today",
          department: "Clinical",
          owner: "Dr. Sarah Patel",
          dueLabel: "Today",
          link: "/clinical/physician-orders",
          actionLabel: "View Orders",
          residentId: robertOrder.residentId,
          residentName: robertOrder.residentName,
          room: robertOrder.room,
          tags: ["Pending signature"],
          roleViews: ["clinical", "executive"],
        }
      : null,
    dorothyTransferMiss
      ? {
          id: "wl-006b",
          title: "Resolve Dorothy Campbell missed transfer assist",
          description: dorothyTransferMiss.note ?? "A scheduled two-person transfer assist was missed and needs same-day follow-up.",
          type: "care-service",
          priority: "high",
          status: "due-today",
          department: "Clinical",
          owner: "MC Lead CNA",
          dueLabel: "This shift",
          link: "/clinical/care-tracker",
          actionLabel: "Open Care Tracker",
          residentId: dorothyTransferMiss.residentId,
          residentName: dorothyTransferMiss.residentName,
          room: dorothyTransferMiss.room,
          aiHint: "A missed transfer in Memory Care is a stronger risk signal than a normal documentation miss.",
          tags: ["Missed service", "2-person assist"],
          roleViews: ["clinical", "executive"],
        }
      : null,
    garciaThread
      ? {
          id: "wl-007",
          title: "Respond to Garcia family medication concern",
          description: garciaThread.lastMessagePreview,
          type: "family",
          priority: "high",
          status: "awaiting-response",
          department: "Communications",
          owner: garciaThread.owner,
          dueLabel: garciaThread.lastMessageTime,
          link: "/communications",
          actionLabel: "Open Thread",
          residentId: garciaThread.residentId,
          residentName: garciaThread.residentName,
          room: garciaThread.room,
          aiHint: "A response drafted today reduces both satisfaction risk and clinical escalation noise.",
          tags: ["Family", garciaThread.channel],
          roleViews: ["executive", "clinical"],
        }
      : null,
    dorothyLaundryReview
      ? {
          id: "wl-007b",
          title: "Review Dorothy Campbell unscheduled laundry charge",
          description: dorothyLaundryReview.note ?? "An unscheduled service needs billing review before it can be posted.",
          type: "care-service",
          priority: "medium",
          status: "due-today",
          department: "Billing",
          owner: "Billing Lead",
          dueLabel: "Today",
          link: "/clinical/care-tracker",
          actionLabel: "Review Service",
          residentId: dorothyLaundryReview.residentId,
          residentName: dorothyLaundryReview.residentName,
          room: dorothyLaundryReview.room,
          impactText: `$${dorothyLaundryReview.billableAmount ?? 0} pending review`,
          tags: ["Unscheduled", "Laundry"],
          roleViews: ["billing", "clinical", "executive"],
        }
      : null,
    blockedWorkOrder
      ? {
          id: "wl-008",
          title: "Escalate 204-B HVAC blocker",
          description: blockedWorkOrder.nextAction,
          type: "work-order",
          priority: "critical",
          status: "blocked",
          department: "Operations",
          owner: blockedWorkOrder.assignee,
          dueLabel: "Before noon",
          link: "/property/maintenance",
          actionLabel: "View Work Orders",
          residentName: blockedWorkOrder.moveInResident,
          room: blockedWorkOrder.unit,
          aiHint: "This is the single clearest occupancy unlock in the building right now.",
          impactText: "$5,400/mo at risk",
          tags: [blockedWorkOrder.category, "Move-in blocker"],
          roleViews: ["operations", "admissions", "executive"],
        }
      : null,
    georgeProspect
      ? {
          id: "wl-009",
          title: "Protect George Sullivan move-in date",
          description: georgeProspect.nextAction,
          type: "move-in",
          priority: "high",
          status: "blocked",
          department: "Admissions",
          owner: georgeProspect.owner,
          dueLabel: georgeProspect.moveInDate ?? "Mar 19",
          link: "/referrals",
          actionLabel: "Open Admissions",
          residentName: georgeProspect.name,
          room: georgeProspect.unit ?? undefined,
          impactText: "$5,400/mo protected",
          tags: ["Blocked move-in", georgeProspect.source],
          roleViews: ["admissions", "operations", "executive"],
        }
      : null,
    catherineProspect
      ? {
          id: "wl-010",
          title: "Complete Catherine Moore family orientation",
          description: catherineProspect.nextAction,
          type: "move-in",
          priority: "medium",
          status: "scheduled",
          department: "Admissions",
          owner: catherineProspect.owner,
          dueLabel: catherineProspect.moveInDate ?? "Mar 22",
          link: "/referrals",
          actionLabel: "Review Move-In",
          residentName: catherineProspect.name,
          room: catherineProspect.unit ?? undefined,
          tags: ["Scheduled move-in", catherineProspect.careLevel],
          roleViews: ["admissions", "executive"],
        }
      : null,
    complianceItem
      ? {
          id: "wl-011",
          title: `Close ${complianceItem.title}`,
          description: complianceItem.nextAction,
          type: "compliance",
          priority: "high",
          status: "overdue",
          department: "Compliance",
          owner: "Sarah Chen",
          dueLabel: `${complianceItem.daysOverdue}d overdue`,
          link: "/compliance",
          actionLabel: "Open Compliance",
          aiHint: "This item is easy to explain in a survey review and painful to explain if it slips again.",
          tags: [complianceItem.category, complianceItem.area],
          roleViews: ["executive", "operations"],
        }
      : null,
    medicaidAlert
      ? {
          id: "wl-012",
          title: "Submit Washington Medicaid reauthorization",
          description: medicaidAlert.text,
          type: "billing",
          priority: "medium",
          status: "due-soon",
          department: "Billing",
          owner: "Billing Lead",
          dueLabel: "Before Apr 1",
          link: "/billing",
          actionLabel: "Open Billing",
          residentName: medicaidAlert.resident,
          room: medicaidAlert.unit,
          impactText: "$6,200/mo exposure",
          tags: ["Reauthorization"],
          roleViews: ["billing", "executive"],
        }
      : null,
    haroldCareLevel
      ? {
          id: "wl-012b",
          title: "Lock Harold Mitchell behavior-support staffing plan",
          description: haroldCareLevel.nextAction,
          type: "staffing",
          priority: "high",
          status: "due-soon",
          department: "Staffing",
          owner: haroldCareLevel.staffingOwner,
          dueLabel: haroldCareLevel.dueDate,
          link: "/staff",
          actionLabel: "Open Staffing",
          residentId: haroldCareLevel.residentId,
          residentName: haroldCareLevel.residentName,
          room: haroldCareLevel.room,
          impactText: haroldCareLevel.staffingImpactLabel,
          aiHint: "Memory Care coverage should be adjusted before the family-approved addendum reaches billing.",
          tags: ["Behavior support", haroldCareLevel.recommendedCareLevel],
          roleViews: ["operations", "clinical", "billing", "executive"],
        }
      : null,
    bettyTransition
      ? {
          id: "wl-013",
          title: "Prep Betty Anderson LOA return",
          description: bettyTransition.nextAction,
          type: "transition",
          priority: "medium",
          status: "in-progress",
          department: "Clinical",
          owner: bettyTransition.owner,
          dueLabel: bettyTransition.date,
          link: "/transitions",
          actionLabel: "View Transition",
          residentName: bettyTransition.resident,
          room: bettyTransition.unit,
          impactText: "$5,000 hold clears on return",
          tags: ["LOA return", "Medication reconciliation"],
          roleViews: ["clinical", "billing", "executive"],
        }
      : null,
    haroldIncident
      ? {
          id: "wl-014",
          title: "Schedule Harold Mitchell family conference",
          description: `${haroldIncident.incidentType} remains open and still needs the requested care conference.`,
          type: "incident",
          priority: "medium",
          status: "due-today",
          department: "Clinical",
          owner: "Jennifer Adams RN",
          dueLabel: "Today",
          link: "/clinical/incidents",
          actionLabel: "Open Incident Center",
          residentId: haroldIncident.residentId,
          residentName: haroldIncident.residentName,
          room: haroldIncident.room,
          tags: ["Memory Care", "Family conference"],
          roleViews: ["clinical", "executive"],
        }
      : null,
  ] as Array<WorkItem | null>).filter((item): item is WorkItem => item !== null)

  return {
    summary: {
      openCount: items.length,
      criticalCount: items.filter((item) => item.priority === "critical").length,
      overdueCount: items.filter((item) => item.status === "overdue").length,
      dueTodayCount: items.filter((item) => item.status === "due-today").length,
      blockedCount: items.filter((item) => item.status === "blocked").length,
      awaitingResponseCount: items.filter((item) => item.status === "awaiting-response").length,
    },
    aiSignals: [
      "The queue clusters around three themes today: Thompson post-fall follow-up, the 204-B occupancy blocker, and Garcia family response discipline.",
      "If the team closes the top five items, Oxnard reduces immediate care risk while protecting both occupancy and reimbursement.",
    ],
    items,
  }
}

export function buildOxnardDemoStorylinesData(): DemoStorylinesData {
  const admissions = buildOxnardAdmissionsData()
  const careTracker = buildOxnardCareTrackerData()
  const careLevelWatch = buildOxnardCareLevelWatchData()
  const incidentCenter = buildOxnardIncidentCenterData()
  const operations = buildOxnardOperationsData()

  const margaretIncident = incidentCenter.incidents.find((item) => item.residentId === "r-005")
  const margaretCareLevel = careLevelWatch.items.find((item) => item.residentId === "r-005")
  const dorothyTransferMiss = careTracker.exceptionQueue.find(
    (item) => item.residentId === "r-007" && item.status === "missed",
  )
  const dorothyLaundryReview = careTracker.exceptionQueue.find(
    (item) => item.residentId === "r-007" && item.revenueStatus === "pending-review",
  )
  const georgeProspect = admissions.prospects.find((item) => item.name === "George Sullivan")
  const georgeWorkOrder = operations.workOrders.find((item) => item.id === "wo-001")

  return {
    summary:
      "Use these paths when you want the demo to feel like one connected operating system instead of a page tour.",
    storylines: [
      {
        id: "storyline-thompson-fall-loop",
        title: "Close the Thompson post-fall loop",
        summary:
          "Start with the post-fall signal in 214-B, show the clinical follow-up, then finish the billing addendum that proves Vaolithic connects care and revenue.",
        category: "Clinical Rescue",
        tone: "red",
        focusLabel: "Margaret Thompson · 214-B",
        impactLabel: `$${(margaretCareLevel?.monthlyRevenueDelta ?? 180).toLocaleString()}/mo add-on`,
        outcomeLabel: "Closes incident, charting, and billing from one resident story",
        href: "/clinical/incidents",
        actionLabel: "Start In Incident Center",
        tags: ["Post-fall", "Charting", "Care level"],
        steps: [
          {
            id: "storyline-thompson-step-1",
            title: "Frame the risk on the dashboard",
            description: "Open the control center and show the live signal that the Mar 17 fall workflow is still open.",
            href: "/dashboard",
          },
          {
            id: "storyline-thompson-step-2",
            title: "Drive follow-up in Incidents",
            description: margaretIncident
              ? `Review ${margaretIncident.incidentType.toLowerCase()}, notifications, and same-day follow-ups for ${margaretIncident.residentName}.`
              : "Review the incident, notification status, and same-day follow-up tasks.",
            href: "/clinical/incidents",
          },
          {
            id: "storyline-thompson-step-3",
            title: "Show the legal record in Charting",
            description: "Use the resident timeline to show the note, family contact, and handoff details in one place.",
            href: "/residents/r-005/charting",
          },
          {
            id: "storyline-thompson-step-4",
            title: "Finish with the revenue capture",
            description:
              "Show that the added support level can reach billing the same day instead of waiting for a separate back-office cleanup.",
            href: "/billing",
          },
        ],
      },
      {
        id: "storyline-dorothy-revenue-recovery",
        title: "Recover revenue from care execution",
        summary:
          "Use Dorothy Campbell's missed transfer assist and unscheduled laundry service to show how point-of-care documentation becomes concrete financial recovery.",
        category: "Revenue Recovery",
        tone: "blue",
        focusLabel: "Dorothy Campbell · MC-08",
        impactLabel: `$${(dorothyLaundryReview?.billableAmount ?? 35).toLocaleString()} pending review`,
        outcomeLabel: "Turns service exceptions into captured revenue instead of leakage",
        href: "/clinical/care-tracker",
        actionLabel: "Start In Care Tracker",
        tags: ["Missed service", "Unscheduled care", "Revenue"],
        steps: [
          {
            id: "storyline-dorothy-step-1",
            title: "Open the AI-triaged worklist",
            description: "Start from the queue so the missed service feels like an operational priority, not a buried charting detail.",
            href: "/worklist",
          },
          {
            id: "storyline-dorothy-step-2",
            title: "Show the missed and unscheduled care",
            description: dorothyTransferMiss
              ? dorothyTransferMiss.note ?? "Use Care Tracker to show the missed transfer assist and the shift-level exception context."
              : "Use Care Tracker to show missed and unscheduled services with real staff-facing exception notes.",
            href: "/clinical/care-tracker",
          },
          {
            id: "storyline-dorothy-step-3",
            title: "Review the billing consequence",
            description:
              "Move from the service exception into billing so the audience sees how Vaolithic prevents silent revenue leakage.",
            href: "/billing",
          },
          {
            id: "storyline-dorothy-step-4",
            title: "Close on the financial proof",
            description: "Finish on financial reporting to show captured service revenue as an operator-ready metric, not a concept slide.",
            href: "/reports/financial",
          },
        ],
      },
      {
        id: "storyline-george-occupancy-protection",
        title: "Protect the George Sullivan move-in",
        summary:
          "Use the 204-B HVAC blocker to show how Vaolithic connects maintenance readiness, admissions coordination, and monthly occupancy protection.",
        category: "Occupancy Protection",
        tone: "amber",
        focusLabel: "George Sullivan · 204-B",
        impactLabel: `$${(georgeProspect?.revenue ?? 5400).toLocaleString()}/mo protected`,
        outcomeLabel: "Links maintenance execution to move-in readiness and revenue",
        href: "/property/maintenance",
        actionLabel: "Start In Maintenance",
        tags: ["Blocked move-in", "HVAC", "Occupancy"],
        steps: [
          {
            id: "storyline-george-step-1",
            title: "Start with the blocked occupancy signal",
            description:
              "Use the dashboard and worklist to show that George Sullivan's Mar 19 move-in is still blocked by 204-B room readiness.",
            href: "/dashboard",
          },
          {
            id: "storyline-george-step-2",
            title: "Open the maintenance blocker",
            description: georgeWorkOrder?.nextAction
              ? georgeWorkOrder.nextAction
              : "Show the 204-B HVAC work order and why it is the highest-priority same-day operational blocker.",
            href: "/property/maintenance",
          },
          {
            id: "storyline-george-step-3",
            title: "Confirm the admissions side is ready",
            description: georgeProspect
              ? `${georgeProspect.name} remains ready for a Mar 19 move-in once the room is released.`
              : "Use referrals to show that move-in readiness is already staged once the room is released.",
            href: "/referrals",
          },
          {
            id: "storyline-george-step-4",
            title: "End on protected revenue",
            description:
              "Finish in financial reporting to show that resolving one operational blocker restores occupancy and protects recurring monthly revenue.",
            href: "/reports/financial",
          },
        ],
      },
    ],
  }
}

export function assertOxnardConsistency(): void {
  const admissions = buildOxnardAdmissionsData()
  const archives = buildOxnardArchivesData()
  const billing = buildOxnardBillingData()
  const careTracker = buildOxnardCareTrackerData()
  const careLevelWatch = buildOxnardCareLevelWatchData()
  const incidentCenter = buildOxnardIncidentCenterData()
  const operations = buildOxnardOperationsData()
  const transitions = buildOxnardTransitionsData()
  const communications = buildOxnardCommunicationsData()
  const clinical = buildOxnardClinicalDashboardData()
  const dashboard = buildOxnardDashboardData()
  const demoStorylines = buildOxnardDemoStorylinesData()
  const reports = buildOxnardReportsData()
  const worklist = buildOxnardWorklistData()

  assert(oxnardSnapshot.residents.length === 46, "Oxnard should have 46 occupied residents.")
  assert(oxnardSnapshot.units.length === 50, "Oxnard should have 50 total units.")
  assert(oxnardSnapshot.units.filter((unit) => unit.status === "Occupied").length === 46, "Occupied unit count must match occupied resident count.")
  assert(oxnardSnapshot.census.IL === 10, "IL census must stay at 10.")
  assert(oxnardSnapshot.census.AL === 24, "AL census must stay at 24.")
  assert(oxnardSnapshot.census.MC === 12, "MC census must stay at 12.")
  assertUnique(oxnardSnapshot.residents.map((resident) => resident.unitNumber), "Resident unit assignments must be unique.")

  const residentIds = new Set(oxnardSnapshot.residents.map((resident) => resident.id))
  const residentNames = new Set(oxnardSnapshot.residents.map((resident) => resident.fullName))
  const prospectNames = new Set(oxnardSnapshot.prospects.map((prospect) => prospect.name))
  const units = new Set(oxnardSnapshot.units.map((unit) => unit.unit))

  const knownPerson = (name: string) => residentNames.has(name) || prospectNames.has(name)

  const clinicalResidentIds = [
    ...clinical.highRiskResidents.items.map((item) => item.residentId),
    ...clinical.assessmentsDue.items.flatMap((item) => (item.residentId ? [item.residentId] : [])),
    ...clinical.documentationRisk.items.flatMap((item) => (item.residentId ? [item.residentId] : [])),
    ...clinical.incidentFollowUp.items.flatMap((item) => (item.residentId ? [item.residentId] : [])),
    ...clinical.physicianOrders.items.flatMap((item) => (item.residentId ? [item.residentId] : [])),
    ...clinical.familyClinicalFollowUp.items.flatMap((item) => (item.residentId ? [item.residentId] : [])),
    ...clinical.carePlans.items.flatMap((item) => (item.residentId ? [item.residentId] : [])),
    ...clinical.declineWatch.items.flatMap((item) => (item.residentId ? [item.residentId] : [])),
    ...clinical.progressNotes?.items.map((item) => item.residentId) ?? [],
    ...clinical.conditionWatch?.items.map((item) => item.residentId) ?? [],
    ...clinical.hospitalReturns?.items.map((item) => item.residentId) ?? [],
    ...clinical.labsWatch?.items.map((item) => item.residentId) ?? [],
  ]

  clinicalResidentIds.forEach((residentId) =>
    assert(residentIds.has(residentId), `Unknown resident id referenced in clinical data: ${residentId}`),
  )

  careLevelWatch.items.forEach((item) => {
    assert(residentIds.has(item.residentId), `Unknown resident id referenced in care-level watch: ${item.residentId}`)
    assert(units.has(item.room), `Unknown room referenced in care-level watch: ${item.room}`)
  })
  assert(
    careLevelWatch.summary.activeReviews === careLevelWatch.items.length,
    "Care-level watch active review count must match item count.",
  )
  assert(
    careLevelWatch.summary.urgentReviews === careLevelWatch.items.filter((item) => item.status === "urgent").length,
    "Care-level watch urgent count must match urgent items.",
  )
  assert(
    careLevelWatch.summary.pendingBillingUpdates ===
      careLevelWatch.items.filter((item) => item.billingState === "pending-update" || item.billingState === "queued").length,
    "Care-level watch pending billing count must match billing-state items.",
  )
  assert(
    careLevelWatch.summary.monthlyRevenueOpportunity ===
      careLevelWatch.items.reduce((sum, item) => sum + item.monthlyRevenueDelta, 0),
    "Care-level watch revenue opportunity must match item deltas.",
  )
  assert(
    careLevelWatch.summary.monthlyRevenuePendingBilling ===
      careLevelWatch.items.reduce(
        (sum, item) =>
          sum + (item.billingState === "pending-update" || item.billingState === "queued" ? item.monthlyRevenueDelta : 0),
        0,
      ),
    "Care-level watch pending billing revenue must match billing-state item deltas.",
  )
  assert(
    careLevelWatch.summary.staffingHoursDeltaWeekly ===
      careLevelWatch.items.reduce((sum, item) => sum + item.staffingHoursDeltaWeekly, 0),
    "Care-level watch staffing hours must match item deltas.",
  )
  assert(
    careLevelWatch.items.some((item) => item.residentName === "Margaret Thompson" && item.monthlyRevenueDelta === 180),
    "Margaret Thompson must remain on the care-level watch with a $180/mo uplift.",
  )
  assert(
    careLevelWatch.items.some((item) => item.residentName === "Harold Mitchell" && item.billingState === "awaiting-approval"),
    "Harold Mitchell must remain gated on approval before billing posts.",
  )
  assert(
    careLevelWatch.items.some((item) => item.residentName === "Eleanor Vance" && item.billingState === "pending-update"),
    "Eleanor Vance must remain pending final care-plan posting.",
  )

  archives.items.forEach((item) => {
    assert(units.has(item.room), `Unknown room referenced in archive record: ${item.room}`)
    assert(item.documents.length > 0, `Archive record ${item.id} must keep at least one document.`)
    assert(item.timeline.length > 0, `Archive record ${item.id} must keep at least one timeline event.`)
  })
  assert(
    archives.summary.archivedCount === archives.items.length,
    "Archive summary count must match archive item count.",
  )
  assert(
    archives.summary.documentCount === archives.items.reduce((sum, item) => sum + item.documents.length, 0),
    "Archive document summary must match archived document count.",
  )
  assert(
    archives.summary.hospitalHoldCount === archives.items.filter((item) => item.archiveStatus === "Hospital Hold").length,
    "Archive hospital-hold summary must match item count.",
  )
  assert(
    archives.summary.deceasedCount === archives.items.filter((item) => item.archiveStatus === "Deceased").length,
    "Archive deceased summary must match item count.",
  )
  assert(
    archives.items.some((item) => item.residentName === "Peter Romano" && item.archiveStatus === "Hospital Hold"),
    "Peter Romano must remain the open hospital-hold archive record.",
  )

  incidentCenter.incidents.forEach((incident) => {
    assert(residentIds.has(incident.residentId), `Unknown resident id referenced in incident center: ${incident.residentId}`)
    assert(units.has(incident.room), `Unknown room referenced in incident center: ${incident.room}`)
  })
  assert(
    incidentCenter.summary.openIncidents === incidentCenter.incidents.length,
    "Incident center open count must equal incident count.",
  )
  assert(
    incidentCenter.summary.criticalIncidents === incidentCenter.incidents.filter((incident) => incident.severity === "critical").length,
    "Incident center critical count must match critical incidents.",
  )
  assert(
    incidentCenter.summary.pendingNotifications === incidentCenter.incidents.flatMap((incident) => incident.notifications).filter((note) => note.status === "pending").length,
    "Incident center pending notifications must match pending notification items.",
  )
  assert(
    incidentCenter.summary.followUpsDue === incidentCenter.focusQueue.filter((item) => item.status !== "pending").length,
    "Incident center due follow-up count must match focus queue.",
  )
  assert(
    clinical.incidentFollowUp.openIncidents === incidentCenter.summary.openIncidents,
    "Clinical incident count must stay aligned with incident center.",
  )

  oxnardSnapshot.residents.forEach((resident) => {
    const charting = buildOxnardResidentChartingData(resident.id)
    const faceSheet = buildOxnardResidentFaceSheetData(resident.id)
    assert(charting.residentId === resident.id, `Charting resident id mismatch for ${resident.id}`)
    assert(faceSheet.residentId === resident.id, `Face sheet resident id mismatch for ${resident.id}`)
    assert(charting.summary.notesLast7Days === charting.notes.length, `Charting summary note count mismatch for ${resident.id}`)
    charting.notes.forEach((note) => {
      assert(note.residentId === resident.id, `Chart note resident mismatch for ${resident.id}`)
      assert(units.has(note.room), `Unknown room referenced in chart note: ${note.room}`)
    })
    assert(faceSheet.room === resident.unitNumber, `Face sheet room mismatch for ${resident.id}`)
    assert(faceSheet.emergencyContacts.length > 0, `Face sheet should keep at least one contact for ${resident.id}`)
  })

  assert(reports.summary.totalReports === reports.reports.length, "Reporting summary total must equal report count.")
  assert(reports.summary.categories === reports.categories.length, "Reporting category summary count must match categories.")
  reports.reports.forEach((report) => {
    report.previewRows.forEach((row) => {
      if (row.residentId) {
        assert(residentIds.has(row.residentId), `Unknown resident id referenced in report row: ${row.residentId}`)
      }
      if (row.residentName) {
        assert(knownPerson(row.residentName), `Unknown resident/prospect referenced in report row: ${row.residentName}`)
      }
      if (row.unit) {
        assert(units.has(row.unit), `Unknown unit referenced in report row: ${row.unit}`)
      }
    })
  })

  assert(demoStorylines.storylines.length === 3, "Demo storylines should keep three hero paths.")
  demoStorylines.storylines.forEach((storyline) => {
    assert(storyline.steps.length >= 3, `Demo storyline ${storyline.id} must have at least three steps.`)
    assert(storyline.href.startsWith("/"), `Demo storyline ${storyline.id} must link to an app route.`)
    storyline.steps.forEach((step) => {
      assert(step.href.startsWith("/"), `Demo storyline step ${step.id} must link to an app route.`)
    })
  })
  assert(
    demoStorylines.storylines.some(
      (storyline) => storyline.id === "storyline-thompson-fall-loop" && storyline.focusLabel.includes("Margaret Thompson"),
    ),
    "Demo storylines must keep the Margaret Thompson fall loop.",
  )
  assert(
    demoStorylines.storylines.some(
      (storyline) => storyline.id === "storyline-dorothy-revenue-recovery" && storyline.focusLabel.includes("Dorothy Campbell"),
    ),
    "Demo storylines must keep the Dorothy Campbell revenue path.",
  )
  assert(
    demoStorylines.storylines.some(
      (storyline) =>
        storyline.id === "storyline-george-occupancy-protection" && storyline.impactLabel.includes("5,400"),
    ),
    "Demo storylines must keep the George Sullivan occupancy protection path at $5,400/mo.",
  )
  reports.recentRuns.forEach((run) => {
    assert(reports.reports.some((report) => report.id === run.reportId), `Unknown report referenced in recent run: ${run.reportId}`)
  })

  communications.threads.forEach((thread) => {
    if (thread.residentId) {
      assert(residentIds.has(thread.residentId), `Unknown resident id referenced in communications: ${thread.residentId}`)
    }
    if (thread.residentName) {
      assert(knownPerson(thread.residentName), `Unknown resident/prospect referenced in communications: ${thread.residentName}`)
    }
    if (thread.room) {
      assert(units.has(thread.room), `Unknown unit referenced in communications: ${thread.room}`)
    }
  })

  transitions.activeTransitions.forEach((transition) => {
    assert(knownPerson(transition.resident), `Unknown transition person: ${transition.resident}`)
    assert(units.has(transition.unit), `Unknown transition unit: ${transition.unit}`)
  })
  transitions.recentCompletions.forEach((transition) => {
    assert(knownPerson(transition.resident), `Unknown transition person: ${transition.resident}`)
    assert(units.has(transition.unit), `Unknown transition unit: ${transition.unit}`)
  })

  billing.alerts.forEach((alert) => {
    if (alert.resident) {
      assert(knownPerson(alert.resident), `Unknown resident/prospect referenced in billing alert: ${alert.resident}`)
    }
    if (alert.unit) {
      assert(units.has(alert.unit), `Unknown billing alert unit: ${alert.unit}`)
    }
  })
  billing.outstandingAccounts.forEach((account) => {
    assert(residentNames.has(account.resident), `Unknown resident in outstanding AR: ${account.resident}`)
    assert(units.has(account.unit), `Unknown unit in outstanding AR: ${account.unit}`)
  })

  dashboard.recentAdmissions.forEach((entry) => {
    assert(knownPerson(entry.name), `Unknown resident in dashboard recent admissions: ${entry.name}`)
    assert(units.has(entry.unit), `Unknown unit in dashboard recent admissions: ${entry.unit}`)
  })
  dashboard.residentEscalations?.items.forEach((item) => {
    assert(knownPerson(item.residentName), `Unknown resident in dashboard escalations: ${item.residentName}`)
    assert(units.has(item.room), `Unknown room in dashboard escalations: ${item.room}`)
  })

  careTracker.residents.forEach((resident) => {
    assert(residentIds.has(resident.residentId), `Unknown resident id referenced in care tracker: ${resident.residentId}`)
    assert(units.has(resident.room), `Unknown room in care tracker resident card: ${resident.room}`)
    resident.services.forEach((service) => {
      assert(residentIds.has(service.residentId), `Unknown resident id referenced in care service: ${service.residentId}`)
      assert(units.has(service.room), `Unknown room referenced in care service: ${service.room}`)
    })
  })

  worklist.items.forEach((item) => {
    if (item.residentId) {
      assert(residentIds.has(item.residentId), `Unknown resident id referenced in worklist: ${item.residentId}`)
    }
    if (item.residentName) {
      assert(knownPerson(item.residentName), `Unknown resident/prospect referenced in worklist: ${item.residentName}`)
    }
    if (item.room) {
      assert(units.has(item.room), `Unknown room/unit referenced in worklist: ${item.room}`)
    }
  })
  assert(worklist.summary.openCount === worklist.items.length, "Worklist open count must equal item count.")
  assert(
    worklist.summary.overdueCount === worklist.items.filter((item) => item.status === "overdue").length,
    "Worklist overdue count must match overdue items.",
  )
  assert(
    worklist.summary.blockedCount === worklist.items.filter((item) => item.status === "blocked").length,
    "Worklist blocked count must match blocked items.",
  )

  const payerRevenue = billing.payerMix.reduce((sum, item) => sum + item.monthlyRevenue, 0)
  assert(payerRevenue === billing.summary.monthlyRevenue, "Payer mix revenue must equal monthly revenue.")

  const careServices = careTracker.residents.flatMap((resident) => resident.services)
  const scheduledCareServices = careServices.filter((item) => !item.isUnscheduled)
  assert(
    careTracker.summary.scheduledServices === scheduledCareServices.length,
    "Care tracker scheduled services count must match service records.",
  )
  assert(
    careTracker.summary.completedServices === careServices.filter((item) => item.status === "completed").length,
    "Care tracker completed services count must match service records.",
  )
  assert(
    careTracker.summary.lateServices === careServices.filter((item) => item.status === "late").length,
    "Care tracker late services count must match service records.",
  )
  assert(
    careTracker.summary.missedServices === careServices.filter((item) => item.status === "missed").length,
    "Care tracker missed services count must match service records.",
  )
  assert(
    careTracker.summary.partialServices === careServices.filter((item) => item.status === "partial").length,
    "Care tracker partial services count must match service records.",
  )
  assert(
    careTracker.summary.unscheduledServices === careServices.filter((item) => item.isUnscheduled).length,
    "Care tracker unscheduled count must match service records.",
  )
  assert(
    careTracker.summary.revenueCaptured ===
      careServices.reduce((sum, item) => sum + (item.revenueStatus === "captured" ? item.billableAmount ?? 0 : 0), 0),
    "Care tracker captured revenue must match service records.",
  )
  assert(
    careTracker.summary.revenuePendingReview ===
      careServices.reduce((sum, item) => sum + (item.revenueStatus === "pending-review" ? item.billableAmount ?? 0 : 0), 0),
    "Care tracker pending revenue must match service records.",
  )

  const arAgingTotal = billing.arAging.reduce((sum, bucket) => sum + bucket.amount, 0)
  assert(arAgingTotal === billing.summary.outstandingAR, "AR aging must equal outstanding AR.")

  const dashboardRisk = dashboard.revenueAtRisk?.items.reduce((sum, item) => sum + item.amount, 0) ?? 0
  assert(dashboardRisk === dashboard.revenueAtRisk?.totalAtRisk, "Dashboard revenue at risk items must sum to total.")
  assert(dashboardRisk === billing.summary.revenueAtRisk, "Billing and dashboard revenue-at-risk totals must match.")

  const georgeUnit = oxnardSnapshot.unitByNumber.get("204-B")
  assert(georgeUnit?.status === "Maintenance", "204-B must remain a maintenance-blocked unit.")
  assert(georgeUnit?.monthlyRate === 5400, "204-B must remain valued at $5,400/mo.")
  assert(admissions.summary.revenueAtRisk === 5400, "Admissions revenue at risk must stay at $5,400.")

  const betty = oxnardSnapshot.residentByName.get("Betty Anderson")
  assert(betty?.status === "LOA", "Betty Anderson must remain on LOA.")
  assert(betty?.unitNumber === "208-A", "Betty Anderson must remain in 208-A.")

  const catherineUnit = oxnardSnapshot.unitByNumber.get("310-A")
  assert(catherineUnit?.status === "Reserved", "310-A must remain reserved for Catherine Moore.")

  const robert = oxnardSnapshot.residentByName.get("Robert Garcia")
  assert(robert?.unitNumber === "305-A", "Robert Garcia must remain in 305-A.")
  assert(
    robert?.aiInsights.some((insight) => insight.includes("Mar 2")) === true,
    "Robert Garcia hospital-return narrative must stay anchored to Mar 2.",
  )
  assert(
    transitions.activeTransitions.some(
      (item) => item.resident === "Robert Garcia" && item.date === "Mar 31",
    ),
    "Robert Garcia transition must remain due Mar 31.",
  )
  assert(
    communications.threads.some(
      (item) => item.id === "comm-e3" && item.lastMessagePreview.includes("26 hours"),
    ),
    "Garcia communication escalation must keep the 26-hour delay narrative.",
  )

  const operationsBlockedRevenue = operations.workOrders
    .filter((item) => item.blocksMoveIn)
    .reduce((sum, item) => sum + (item.revenueImpact ?? 0), 0)
  assert(operationsBlockedRevenue === operations.summary.revenueAtRisk, "Operations blocked revenue must match summary.")
}

function buildResident(seed: ResidentSeed): SnapshotResident {
  const shortCareLevel = seed.careLevel
  const primaryPhysician =
    seed.primaryPhysician ??
    (shortCareLevel === "MC" ? "Dr. James Nguyen" : "Dr. Sarah Patel")
  const fullName = `${seed.firstName} ${seed.lastName}`
  const floor = getFloor(seed.unit, shortCareLevel)

  return {
    id: seed.id,
    communityId: "oxnard-vista",
    firstName: seed.firstName,
    lastName: seed.lastName,
    preferredName: seed.preferredName,
    dateOfBirth: seed.dateOfBirth,
    age: calculateAge(seed.dateOfBirth),
    gender: seed.gender,
    photo: "",
    unitNumber: seed.unit,
    floor,
    wing: getWing(seed.unit, shortCareLevel),
    careLevel: careLevelLabel(shortCareLevel),
    moveInDate: seed.moveInDate,
    status: seed.status ?? "Active",
    primaryPhysician,
    emergencyContacts: seed.emergencyContacts ?? [defaultContact(seed.firstName, seed.lastName)],
    diagnoses: seed.diagnoses ?? defaultDiagnoses(shortCareLevel),
    allergies: seed.allergies ?? [],
    dietaryRestrictions: seed.dietaryRestrictions ?? defaultDiet(shortCareLevel),
    adlScore: seed.adlScore ?? defaultAdl(shortCareLevel),
    fallRisk: seed.fallRisk ?? defaultFallRisk(shortCareLevel),
    acuityLevel: seed.acuityLevel ?? defaultAcuity(shortCareLevel),
    medications: seed.medications ?? defaultMedications(shortCareLevel, primaryPhysician),
    recentVitals: buildVitals(shortCareLevel, seed.recentVitals),
    insurancePrimary: seed.insurancePrimary ?? defaultInsurancePrimary(seed.payerType),
    insuranceSecondary: seed.insuranceSecondary ?? defaultInsuranceSecondary(seed.payerType),
    monthlyRate: seed.monthlyRate,
    payerType: seed.payerType,
    aiInsights: seed.aiInsights ?? defaultInsights(fullName, shortCareLevel),
    shortCareLevel,
    fullName,
  }
}

function buildPayerMix(residents: SnapshotResident[]): PayerMixEntry[] {
  const totalRevenue = residents.reduce((sum, resident) => sum + resident.monthlyRate, 0)
  const byPayer = new Map<Resident["payerType"], { count: number; revenue: number }>()

  residents.forEach((resident) => {
    const current = byPayer.get(resident.payerType) ?? { count: 0, revenue: 0 }
    current.count += 1
    current.revenue += resident.monthlyRate
    byPayer.set(resident.payerType, current)
  })

  return ["Private Pay", "LTC Insurance", "Medicare", "Medicaid"].map((payer) => {
    const current = byPayer.get(payer as Resident["payerType"]) ?? { count: 0, revenue: 0 }
    return {
      name: payer,
      count: current.count,
      monthlyRevenue: current.revenue,
      pct: percentage(current.revenue, totalRevenue),
    }
  })
}

function buildCensus(residents: SnapshotResident[]) {
  return {
    total: residents.length,
    IL: residents.filter((resident) => resident.shortCareLevel === "IL").length,
    AL: residents.filter((resident) => resident.shortCareLevel === "AL").length,
    MC: residents.filter((resident) => resident.shortCareLevel === "MC").length,
  }
}

function buildRecentAdmission(
  id: string,
  residentId: string,
  carePlanDue: string,
  cognitiveScreeningDue: string | null,
  portalAccessStatus: string,
): AdmissionProspect {
  const resident = requireResident(residentId)
  return {
    id,
    name: resident.fullName,
    careLevel: resident.shortCareLevel,
    stage: "moved-in",
    unit: resident.unitNumber,
    moveInDate: formatMoveInDate(resident.moveInDate),
    source: resident.shortCareLevel === "MC" ? "hospital" : "family",
    referralDate: "Feb 15",
    owner: OXNARD_OWNER,
    nextAction: `Finalize follow-up workflow by ${carePlanDue}`,
    urgency: "medium",
    blockers: [],
    blocked: false,
    readiness: {
      roomReady: true,
      maintenanceComplete: true,
      paperworkSigned: true,
      clinicalAssessment: true,
      physicianForms: true,
      familyOrientation: true,
      pharmacySetup: true,
    },
    revenue: resident.monthlyRate,
    postAdmission: {
      carePlanDue,
      cognitiveScreeningDue,
      portalAccessStatus,
      orientationComplete: true,
    },
  }
}

function toAdmissionProspect(prospect: ProspectSeed): AdmissionProspect {
  return {
    id: prospect.id,
    name: prospect.name,
    careLevel: prospect.careLevel,
    stage: prospect.stage,
    unit: prospect.unit,
    moveInDate: prospect.moveInDate,
    source: prospect.source,
    referralDate: prospect.referralDate,
    owner: prospect.owner,
    nextAction: prospect.nextAction,
    urgency: prospect.urgency,
    blockers: prospect.blockers,
    blocked: prospect.blocked,
    readiness: prospect.readiness,
    aiAction: prospect.aiAction,
    revenue: prospect.revenue,
    postAdmission: prospect.postAdmission,
  }
}

function completedTransition(
  id: string,
  residentId: string,
  type: Transition["type"],
  date: string,
  nextAction: string,
  crossFunctional: Transition["crossFunctional"],
): Transition {
  const resident = requireResident(residentId)
  return {
    id,
    resident: resident.fullName,
    unit: resident.unitNumber,
    careLevel: resident.shortCareLevel,
    type,
    status: "completed",
    date,
    blockers: [],
    nextAction,
    owner: OXNARD_OWNER,
    crossFunctional,
  }
}

function highRiskResident(
  residentId: string,
  name: string,
  room: string,
  riskReason: string,
  tags: string[],
  severity: "critical" | "elevated",
) {
  return { id: `hr-${residentId}`, residentId, name, room, riskReason, tags, severity }
}

function assessmentItem(
  id: string,
  residentId: string,
  residentName: string,
  room: string,
  assessmentType: string,
  dueDate: string,
  status: "overdue" | "due-today" | "due-soon",
  assignedTo: string,
  careLevel: string,
) {
  return { id, residentId, residentName, room, assessmentType, dueDate, status, assignedTo, careLevel }
}

function incidentItem(
  id: string,
  residentId: string,
  residentName: string,
  room: string,
  incidentType: string,
  status: string,
  daysOpen: number,
) {
  return { id, residentId, residentName, room, incidentType, status, daysOpen }
}

function incidentRecord(
  id: string,
  residentId: string,
  incidentType: string,
  category: IncidentCategory,
  severity: IncidentSeverity,
  status: IncidentStatus,
  statusLabel: string,
  occurredAt: string,
  daysOpen: number,
  locationLabel: string,
  summary: string,
  options: {
    witnesses: string[]
    interventions: string[]
    rootCauseTags: string[]
    notifications: IncidentNotification[]
    followUps: IncidentFollowUp[]
    sourceModule: IncidentSourceModule
    repeatResident?: boolean
  },
): IncidentRecord {
  const resident = requireResident(residentId)
  return {
    id,
    residentId,
    residentName: resident.fullName,
    room: resident.unitNumber,
    careLevel: resident.shortCareLevel === "MC" ? "MC" : "AL",
    incidentType,
    category,
    severity,
    status,
    statusLabel,
    occurredAt,
    daysOpen,
    locationLabel,
    summary,
    witnesses: options.witnesses,
    interventions: options.interventions,
    rootCauseTags: options.rootCauseTags,
    notifications: options.notifications,
    followUps: options.followUps,
    sourceModule: options.sourceModule,
    repeatResident: options.repeatResident,
  }
}

function incidentNotification(
  id: string,
  audience: string,
  status: IncidentNotification["status"],
  timeLabel: string,
): IncidentNotification {
  return { id, audience, status, timeLabel }
}

function incidentFollowUpAction(
  id: string,
  title: string,
  owner: string,
  dueLabel: string,
  status: IncidentFollowUp["status"],
): IncidentFollowUp {
  return { id, title, owner, dueLabel, status }
}

function careServiceEvent(
  id: string,
  residentId: string,
  serviceName: string,
  category: CareServiceCategory,
  windowLabel: string,
  assignedTo: string,
  status: CareServiceEvent["status"],
  options?: {
    isUnscheduled?: boolean
    note?: string
    billableAmount?: number
    revenueStatus?: CareServiceEvent["revenueStatus"]
  },
): CareServiceEvent {
  const resident = requireResident(residentId)
  return {
    id,
    residentId,
    residentName: resident.fullName,
    room: resident.unitNumber,
    careLevel: resident.shortCareLevel,
    serviceName,
    category,
    windowLabel,
    assignedTo,
    status,
    isUnscheduled: options?.isUnscheduled,
    note: options?.note,
    billableAmount: options?.billableAmount,
    revenueStatus: options?.revenueStatus,
  }
}

function careTrackerResident(
  id: string,
  residentId: string,
  riskFlags: string[],
  services: CareServiceEvent[],
): CareTrackerResident {
  const resident = requireResident(residentId)
  return {
    id,
    residentId,
    residentName: resident.fullName,
    room: resident.unitNumber,
    careLevel: resident.shortCareLevel,
    riskFlags,
    scheduledCount: services.filter((service) => !service.isUnscheduled).length,
    completedCount: services.filter((service) => ["completed", "late", "partial"].includes(service.status)).length,
    exceptionCount: services.filter(
      (service) =>
        service.status === "late" ||
        service.status === "missed" ||
        service.status === "partial" ||
        service.revenueStatus === "pending-review",
    ).length,
    services,
  }
}

function physicianOrder(
  id: string,
  residentId: string,
  residentName: string,
  room: string,
  description: string,
  urgency: "high" | "medium" | "routine",
) {
  return {
    id,
    residentId,
    description,
    residentName,
    urgency,
    orderType: "Physician Order",
    physician: residentId === "r-004" || residentId === "r-018" ? "Dr. Sarah Patel" : "Dr. James Nguyen",
    orderDate: "Mar 17, 2026",
    status: urgency === "high" ? "Awaiting Signature" : "Pending Review",
    room,
    careLevel: requireResident(residentId).shortCareLevel,
  }
}

function familyFollowUp(
  id: string,
  residentId: string,
  familyMember: string,
  residentName: string,
  room: string,
  reason: string,
  timeAgo: string,
) {
  return { id, residentId, familyMember, residentName, room, reason, timeAgo }
}

function carePlan(
  id: string,
  residentId: string,
  residentName: string,
  room: string,
  reason: string,
  dueDate: string,
  carePlanType: string,
  status: string,
  startDate: string,
  careLevel: string,
  aiSuggestions: number,
) {
  return {
    id,
    residentId,
    residentName,
    room,
    reason,
    dueDate,
    carePlanType,
    status,
    startDate,
    careLevel,
    aiSuggestions,
  }
}

function archiveRecord(
  id: string,
  residentName: string,
  room: string,
  careLevel: ArchiveRecord["careLevel"],
  archiveStatus: ArchiveRecord["archiveStatus"],
  archiveReason: string,
  archiveDate: string,
  moveInDate: string,
  archiveOwner: string,
  dischargeDestination: string,
  payerType: string,
  monthlyRate: number,
  lengthOfStayDays: number,
  followUpStatus: string,
  clinicalSummary: string,
  tags: string[],
  documents: ArchivedDocumentSummary[],
  timeline: ArchiveTimeline[],
): ArchiveRecord {
  return {
    id,
    residentName,
    room,
    careLevel,
    archiveStatus,
    archiveReason,
    archiveDate,
    moveInDate,
    archiveOwner,
    dischargeDestination,
    payerType,
    monthlyRate,
    lengthOfStayDays,
    followUpStatus,
    clinicalSummary,
    tags,
    documents,
    timeline,
  }
}

function archiveDocument(
  id: string,
  label: string,
  status: ArchivedDocumentSummary["status"],
  updatedAt: string,
): ArchivedDocumentSummary {
  return { id, label, status, updatedAt }
}

function archiveTimelineEntry(
  id: string,
  date: string,
  title: string,
  detail: string,
): ArchiveTimeline {
  return { id, date, title, detail }
}

function progressNote(
  id: string,
  residentId: string,
  residentName: string,
  room: string,
  noteType: string,
  author: string,
  timestamp: string,
  snippet: string,
  flagged = false,
) {
  return { id, residentId, residentName, room, noteType, author, timestamp, snippet, flagged }
}

function createConditionWatch(
  id: string,
  residentId: string,
  residentName: string,
  room: string,
  indicator: string,
  trend: "worsening" | "stable" | "improving",
  lastChecked: string,
  aiAlert?: string,
) {
  return { id, residentId, residentName, room, indicator, trend, lastChecked, aiAlert }
}

function residentChartNote(
  id: string,
  residentId: string,
  noteType: ResidentChartNote["noteType"],
  author: string,
  timestamp: string,
  summary: string,
  body: string,
  options?: {
    flagged?: boolean
    linkedModule?: ResidentChartNote["linkedModule"]
    lateEntry?: ResidentChartNote["lateEntry"]
    tags?: string[]
  },
): ResidentChartNote {
  const resident = requireResident(residentId)
  return {
    id,
    residentId,
    residentName: resident.fullName,
    room: resident.unitNumber,
    noteType,
    author,
    timestamp,
    summary,
    body,
    flagged: options?.flagged,
    linkedModule: options?.linkedModule,
    lateEntry: options?.lateEntry,
    tags: options?.tags ?? [],
  }
}

function normalizeChartNoteType(noteType: string): ResidentChartNote["noteType"] {
  switch (noteType) {
    case "Incident Note":
    case "Clinical Note":
    case "Behavior Note":
    case "Family Follow-Up":
    case "Provider Note":
    case "Care Tracker":
    case "Admission Follow-Up":
    case "Late Entry":
      return noteType
    default:
      return "Clinical Note"
  }
}

function chartTimestampValue(timestamp: string): number {
  const normalized = `${timestamp.replace(",", "")} 2026`
  const parsed = new Date(normalized)
  return Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime()
}

function archiveDateValue(value: string): number {
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime()
}

function familyFollowUpTimestamp(residentId: string, index: number): string {
  if (residentId === "r-004") return index === 0 ? "Mar 17, 8:10 AM" : "Mar 16, 4:20 PM"
  if (residentId === "r-005") return "Mar 17, 7:45 AM"
  if (residentId === "r-002") return "Mar 17, 8:35 AM"
  return "Mar 17, 9:00 AM"
}

function providerNoteTimestamp(residentId: string): string {
  if (residentId === "r-004") return "Mar 17, 8:45 AM"
  if (residentId === "r-005") return "Mar 17, 8:20 AM"
  return "Mar 17, 9:20 AM"
}

function careServiceTimestamp(windowLabel: string): string {
  return `Mar 17, ${windowLabel}`
}

function insightTimestamp(index: number): string {
  return index === 0 ? "Mar 16, 4:15 PM" : "Mar 15, 11:10 AM"
}

function dedupeChartNotes(notes: ResidentChartNote[]): ResidentChartNote[] {
  const seen = new Set<string>()
  return notes.filter((note) => {
    const key = `${note.noteType}-${note.timestamp}-${note.summary}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function residentFaceSheetOverrides(residentId: string): {
  pharmacy: string
  codeStatus: string
  currentInstructions: string[]
  equipment: string[]
  clinicalSummary?: string
} {
  switch (residentId) {
    case "r-001":
      return {
        pharmacy: "Omnicare of Oxnard",
        codeStatus: "Full Code",
        currentInstructions: [
          "Monitor blood pressure trend against move-in baseline.",
          "Complete portal onboarding and orient family to updates workflow.",
          "Finalize initial care plan before Mar 26.",
        ],
        equipment: ["Front-wheeled walker"],
        clinicalSummary:
          "New assisted living admission with active blood-pressure watch and orientation tasks still closing during the first week in community.",
      }
    case "r-002":
      return {
        pharmacy: "PharMerica Ventura",
        codeStatus: "DNR - selective treatment",
        currentInstructions: [
          "Use calm redirection before medication escalation during sundowning.",
          "Keep low-stimulation environment ready for evening reset.",
          "Confirm family care conference timing before next evening shift.",
        ],
        equipment: ["Wander guard", "Low bed", "Hip protector briefs"],
        clinicalSummary:
          "Memory care resident with active behavioral escalation workflow and late-entry charting discipline important for same-day incident closure.",
      }
    case "r-004":
      return {
        pharmacy: "Omnicare of Oxnard",
        codeStatus: "DNR - selective treatment",
        currentInstructions: [
          "Maintain low-sodium and fluid-restriction education during med pass.",
          "Escalate dyspnea, edema, or oxygen decline the same shift.",
          "Close family medication explanation today while post-hospital watch remains active.",
        ],
        equipment: ["Pulse oximeter", "Daily weight log"],
        clinicalSummary:
          "Post-hospital CHF and pneumonia return remains active through Mar 31, with medication clarification and family communication still tied to the chart.",
      }
    case "r-005":
      return {
        pharmacy: "Omnicare of Oxnard",
        codeStatus: "DNR - comfort focused",
        currentInstructions: [
          "Continue neuro checks and pain reassessment after Mar 17 fall.",
          "Use two-person transfer assist until PT re-evaluation closes.",
          "Update fall prevention interventions before evening handoff.",
        ],
        equipment: ["Rollator walker", "Bedside fall mat"],
        clinicalSummary:
          "High-visibility post-fall resident with PT reassessment, physician co-sign, and care-plan update all still active on Mar 17.",
      }
    case "r-007":
      return {
        pharmacy: "PharMerica Ventura",
        codeStatus: "Full Code",
        currentInstructions: [
          "Honor two-person transfer assist on every mobility handoff.",
          "Maintain thickened liquids and meal setup support for dysphagia precautions.",
          "Review missed transfer variance during the current shift huddle.",
        ],
        equipment: ["Tilt wheelchair", "Transfer belt", "Thickened-liquid cart"],
        clinicalSummary:
          "Transfer reliability is the main safety issue today after a missed two-person assist created a near-miss care variance.",
      }
    case "r-009":
      return {
        pharmacy: "Omnicare of Oxnard",
        codeStatus: "DNR - selective treatment",
        currentInstructions: [
          "Prepare room and medication reconciliation before planned LOA return.",
          "Keep billing hold aligned until resident is back in community.",
          "Confirm return-readiness inspection before Mar 20.",
        ],
        equipment: ["Scale for CHF weight monitoring"],
        clinicalSummary:
          "Resident remains on approved LOA with room occupancy preserved and return workflow targeted for Mar 20.",
      }
    default:
      return {
        pharmacy: residentId.startsWith("r-0") ? "Omnicare of Oxnard" : "Community Pharmacy",
        codeStatus: "Full Code",
        currentInstructions: [
          "Review current support plan at shift start.",
          "Escalate any change from resident baseline through the clinical queue.",
        ],
        equipment: [],
      }
  }
}

function reportRow(
  id: string,
  cells: string[],
  residentId?: string,
  residentName?: string,
  unit?: string,
): ReportPreviewRow {
  return { id, cells, residentId, residentName, unit }
}

function reportDefinition(
  id: string,
  title: string,
  category: ReportCategory,
  description: string,
  primaryMetric: string,
  metricDetail: string,
  cadenceLabel: string,
  exportFormats: ReportDefinition["exportFormats"],
  previewColumns: string[],
  previewRows: ReportPreviewRow[],
  totalRows: number,
  linkedModule?: ReportDefinition["linkedModule"],
): ReportDefinition {
  return {
    id,
    title,
    category,
    description,
    primaryMetric,
    metricDetail,
    cadenceLabel,
    exportFormats,
    previewColumns,
    previewRows,
    totalRows,
    linkedModule,
  }
}

function reportRun(
  id: string,
  reportId: string,
  name: string,
  category: ReportCategory,
  generatedAt: string,
  format: ReportRun["format"],
  status: ReportRun["status"],
): ReportRun {
  return { id, reportId, name, category, generatedAt, format, status }
}

function transaction(
  id: string,
  resident: string,
  unit: string,
  amount: number,
  type: string,
  date: string,
  status: RecentTransaction["status"],
): RecentTransaction {
  return { id, resident, unit, amount, type, date, status }
}

function createMedication(
  id: string,
  name: string,
  dosage: string,
  frequency: string,
  timeSlots: string | string[],
  prescriber: string,
  startDate: string,
  status: Medication["status"] = "Active",
  route = "Oral",
): Medication {
  return {
    id,
    name,
    dosage,
    frequency,
    route,
    timeSlots: Array.isArray(timeSlots) ? timeSlots : timeSlots ? [timeSlots] : [],
    prescriber,
    startDate,
    status,
  }
}

function buildVitals(careLevel: FacilityCareLevel, overrides?: Partial<Vitals>): Vitals {
  const defaultsByLevel: Record<FacilityCareLevel, Omit<Vitals, "recordedAt">> = {
    IL: {
      bloodPressure: "124/74",
      heartRate: 70,
      temperature: 98.3,
      weight: 148,
      painLevel: 1,
      oxygenSaturation: 97,
    },
    AL: {
      bloodPressure: "132/78",
      heartRate: 76,
      temperature: 98.4,
      weight: 156,
      painLevel: 2,
      oxygenSaturation: 96,
    },
    MC: {
      bloodPressure: "134/80",
      heartRate: 78,
      temperature: 98.1,
      weight: 154,
      painLevel: 1,
      oxygenSaturation: 95,
    },
  }

  return {
    ...defaultsByLevel[careLevel],
    ...overrides,
    recordedAt: overrides?.recordedAt ?? "2026-03-16T09:00:00",
  }
}

function defaultContact(firstName: string, lastName: string): EmergencyContact {
  const handle = `${firstName}.${lastName}`.toLowerCase().replace(/[^a-z0-9.]/g, "")
  return {
    name: `Family Contact for ${lastName}`,
    relation: "Daughter",
    phone: "(805) 555-0100",
    email: `${handle}@email.com`,
  }
}

function defaultDiagnoses(careLevel: FacilityCareLevel): string[] {
  switch (careLevel) {
    case "IL":
      return ["Hypertension"]
    case "AL":
      return ["Hypertension", "Osteoarthritis"]
    case "MC":
      return ["Dementia"]
  }
}

function defaultDiet(careLevel: FacilityCareLevel): string[] {
  switch (careLevel) {
    case "IL":
      return ["Regular"]
    case "AL":
      return ["Heart Healthy"]
    case "MC":
      return ["Regular"]
  }
}

function defaultAdl(careLevel: FacilityCareLevel): number {
  switch (careLevel) {
    case "IL":
      return 9
    case "AL":
      return 18
    case "MC":
      return 25
  }
}

function defaultFallRisk(careLevel: FacilityCareLevel): Resident["fallRisk"] {
  switch (careLevel) {
    case "IL":
      return "Low"
    case "AL":
      return "Moderate"
    case "MC":
      return "High"
  }
}

function defaultAcuity(careLevel: FacilityCareLevel): Resident["acuityLevel"] {
  switch (careLevel) {
    case "IL":
      return "Low"
    case "AL":
      return "Medium"
    case "MC":
      return "High"
  }
}

function defaultMedications(careLevel: FacilityCareLevel, prescriber: string): Medication[] {
  switch (careLevel) {
    case "IL":
      return [
        createMedication("m1", "Vitamin D3", "2000 IU", "Once daily", "08:00", prescriber, "2024-01-01"),
        createMedication("m2", "Acetaminophen", "500mg", "As needed", [], prescriber, "2024-01-01", "PRN"),
      ]
    case "AL":
      return [
        createMedication("m1", "Lisinopril", "10mg", "Once daily", "08:00", prescriber, "2024-01-01"),
        createMedication("m2", "Acetaminophen", "500mg", "As needed", [], prescriber, "2024-01-01", "PRN"),
      ]
    case "MC":
      return [
        createMedication("m1", "Memantine", "10mg", "Twice daily", ["08:00", "20:00"], prescriber, "2024-01-01"),
        createMedication("m2", "Melatonin", "3mg", "At bedtime", "21:00", prescriber, "2024-01-01"),
      ]
  }
}

function defaultInsurancePrimary(payerType: Resident["payerType"]): string {
  switch (payerType) {
    case "Private Pay":
      return "Blue Shield PPO"
    case "LTC Insurance":
      return "Medicare Part A & B"
    case "Medicare":
      return "Medicare Part A & B"
    case "Medicaid":
      return "California Medicaid"
  }
}

function defaultInsuranceSecondary(payerType: Resident["payerType"]): string | undefined {
  switch (payerType) {
    case "Private Pay":
      return undefined
    case "LTC Insurance":
      return "Long-Term Care Policy"
    case "Medicare":
      return "Medigap Plan F"
    case "Medicaid":
      return "Medicare Part A & B"
  }
}

function defaultInsights(fullName: string, careLevel: FacilityCareLevel): string[] {
  if (careLevel === "IL") {
    return [`${fullName} remains stable in independent living with no open care escalations.`]
  }
  if (careLevel === "AL") {
    return [`${fullName} remains appropriate for assisted living with routine service reminders in place.`]
  }
  return [`${fullName} remains on a structured memory care support plan with no acute overnight changes.`]
}

function requireResident(residentId: string): SnapshotResident {
  const resident = oxnardSnapshot.residentById.get(residentId)
  if (!resident) {
    throw new Error(`Missing Oxnard resident ${residentId}`)
  }
  return resident
}

function getUnitType(careLevel: FacilityCareLevel): string {
  return careLevel === "MC" ? "Studio" : "1BR"
}

function getBuildingForCareLevel(careLevel: FacilityCareLevel): string {
  switch (careLevel) {
    case "IL":
      return "IL Building"
    case "AL":
      return "AL Wing"
    case "MC":
      return "Memory Care"
  }
}

function getFloor(unit: string, careLevel: FacilityCareLevel): number {
  if (careLevel === "MC") return 1
  if (careLevel === "IL") return 1
  if (unit.startsWith("3")) return 3
  return 2
}

function getWing(unit: string, careLevel: FacilityCareLevel): string {
  if (careLevel === "MC") return "Memory Care"
  if (careLevel === "IL") return "Independent Living"
  if (unit.endsWith("B")) return "West"
  return "East"
}

function careLevelLabel(careLevel: FacilityCareLevel): Resident["careLevel"] {
  switch (careLevel) {
    case "IL":
      return "Independent Living"
    case "AL":
      return "Assisted Living"
    case "MC":
      return "Memory Care"
  }
}

function calculateAge(dateOfBirth: string): number {
  const [birthYear, birthMonth, birthDay] = dateOfBirth.split("-").map(Number)
  const [currentYear, currentMonth, currentDay] = OPERATING_DATE.split("-").map(Number)
  let age = currentYear - birthYear
  if (currentMonth < birthMonth || (currentMonth === birthMonth && currentDay < birthDay)) {
    age -= 1
  }
  return age
}

function percentage(value: number, total: number): number {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

function toInventoryStatus(state: FacilityUnitState): UnitInventoryStatus {
  switch (state) {
    case "occupied":
      return "Occupied"
    case "blocked":
      return "Maintenance"
    case "reserved":
      return "Reserved"
    case "vacant-ready":
      return "Vacant"
  }
}

function formatMoveInDate(moveInDate: string): string {
  const [, month, day] = moveInDate.split("-").map(Number)
  const monthLabel = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][month - 1]
  return `${monthLabel} ${day}`
}

function assertSnapshotInvariants(snapshot: FacilitySnapshot): void {
  assert(snapshot.residents.length === 46, "Expected 46 occupied Oxnard residents.")
  assert(snapshot.units.length === 50, "Expected 50 Oxnard units.")
  assert(snapshot.units.filter((unit) => unit.status === "Occupied").length === snapshot.residents.length, "Occupied unit count must equal occupied residents.")
  assert(snapshot.census.IL === 10, "Expected 10 IL residents.")
  assert(snapshot.census.AL === 24, "Expected 24 AL residents.")
  assert(snapshot.census.MC === 12, "Expected 12 MC residents.")
  assert(snapshot.units.filter((unit) => unit.careLevel === "IL").length === 10, "Expected 10 IL units.")
  assert(snapshot.units.filter((unit) => unit.careLevel === "AL").length === 26, "Expected 26 AL units.")
  assert(snapshot.units.filter((unit) => unit.careLevel === "MC").length === 14, "Expected 14 MC units.")
  assert(snapshot.unitByNumber.get("204-B")?.status === "Maintenance", "204-B must stay in maintenance status.")
  assert(snapshot.unitByNumber.get("310-A")?.status === "Reserved", "310-A must stay reserved.")
  assert(snapshot.unitByNumber.get("MC-18")?.status === "Vacant", "MC-18 must stay vacant-ready.")
  assert(snapshot.unitByNumber.get("MC-21")?.status === "Vacant", "MC-21 must stay vacant-ready.")
  assert(snapshot.residentByName.get("Betty Anderson")?.status === "LOA", "Betty Anderson must remain on LOA.")
}

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(message)
  }
}

function assertUnique(values: string[], message: string): void {
  const seen = new Set<string>()
  values.forEach((value) => {
    assert(!seen.has(value), `${message} Duplicate value: ${value}`)
    seen.add(value)
  })
}
