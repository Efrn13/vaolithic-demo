export interface Resident {
  id: string
  communityId: string
  firstName: string
  lastName: string
  preferredName?: string
  dateOfBirth: string
  age: number
  gender: string
  photo: string
  unitNumber: string
  floor: number
  wing: string
  careLevel: 'Independent Living' | 'Assisted Living' | 'Memory Care' | 'Skilled Nursing'
  moveInDate: string
  status: 'Active' | 'LOA' | 'Hospital' | 'Discharged'
  primaryPhysician: string
  emergencyContacts: EmergencyContact[]
  diagnoses: string[]
  allergies: string[]
  dietaryRestrictions: string[]
  adlScore: number
  fallRisk: 'Low' | 'Moderate' | 'High'
  acuityLevel: 'Low' | 'Medium' | 'High'
  medications: Medication[]
  recentVitals: Vitals
  insurancePrimary: string
  insuranceSecondary?: string
  monthlyRate: number
  payerType: 'Private Pay' | 'Medicare' | 'Medicaid' | 'LTC Insurance'
  aiInsights: string[]
}

export interface EmergencyContact {
  name: string
  relation: string
  phone: string
  email: string
}

export interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  route: string
  timeSlots: string[]
  prescriber: string
  startDate: string
  status: 'Active' | 'Discontinued' | 'PRN'
}

export interface Vitals {
  bloodPressure: string
  heartRate: number
  temperature: number
  weight: number
  painLevel: number
  oxygenSaturation: number
  recordedAt: string
}
