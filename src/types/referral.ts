export interface Referral {
  id: string
  communityId: string
  patientName: string
  age: number
  gender: string
  referralSource: string
  referralDate: string
  diagnoses: string[]
  careLevel: string
  insuranceType: string
  stage: 'New Referral' | 'Under Review' | 'Tour Scheduled' | 'Assessment' | 'Decision' | 'Admitted' | 'Declined'
  aiMatchScore: number
  aiRecommendation: string
  estimatedDailyRate: number
  estimatedStayDays?: number
  contactPerson: string
  contactPhone: string
  notes: string[]
  documentCount: number
  extractedSummary?: ReferralSummary
}

export interface ReferralSummary {
  primaryDiagnosis: string
  secondaryDiagnoses: string[]
  functionalStatus: string
  cognitiveStatus: string
  medicationCount: number
  specialNeeds: string[]
  insuranceVerified: boolean
  priorAuthStatus: string
  recommendedCareLevel: string
  aiConfidence: number
}
