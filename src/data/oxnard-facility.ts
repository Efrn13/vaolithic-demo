import type { Resident, EmergencyContact, Medication, Vitals } from "../types/resident"
import type { AdmissionsData, AdmissionProspect, ReadinessChecklist } from "./admissions"
import type { BillingData, OutstandingAccount, PayerMixEntry, RecentTransaction } from "./billing"
import type { ClinicalDashboardData } from "./clinical-dashboard"
import type { CommunicationsData, CommunicationsThread } from "./communications"
import type { DashboardData } from "./dashboard"
import type { OperationsData, ComplianceItem, UnitReadiness, WorkOrder } from "./operations"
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

export function buildOxnardClinicalDashboardData(): ClinicalDashboardData {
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

  const incidentItems = [
    incidentItem("inc-1", "r-005", "Margaret Thompson", "214-B", "Fall with no injury", "PT reassessment pending", 0),
    incidentItem("inc-2", "r-002", "Harold Mitchell", "MC-12", "Agitation escalation", "Care conference requested", 1),
  ]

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

export function assertOxnardConsistency(): void {
  const admissions = buildOxnardAdmissionsData()
  const billing = buildOxnardBillingData()
  const operations = buildOxnardOperationsData()
  const transitions = buildOxnardTransitionsData()
  const communications = buildOxnardCommunicationsData()
  const clinical = buildOxnardClinicalDashboardData()
  const dashboard = buildOxnardDashboardData()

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

  const payerRevenue = billing.payerMix.reduce((sum, item) => sum + item.monthlyRevenue, 0)
  assert(payerRevenue === billing.summary.monthlyRevenue, "Payer mix revenue must equal monthly revenue.")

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
