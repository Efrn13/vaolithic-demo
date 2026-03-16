export interface ComplianceScore {
  communityId: string
  overallScore: number
  categories: ComplianceCategory[]
  lastSurveyDate: string
  nextSurveyEstimate: string
  surveyHistory: { date: string; score: number; deficiencies: number }[]
}

export interface ComplianceCategory {
  name: string
  score: number
  maxScore: number
  items: ComplianceItem[]
}

export interface ComplianceItem {
  id: string
  requirement: string
  status: 'Compliant' | 'Non-Compliant' | 'Needs Review' | 'In Progress'
  lastReviewDate: string
  notes: string
  priority: 'Critical' | 'High' | 'Medium' | 'Low'
}

export interface Deficiency {
  id: string
  communityId: string
  tag: string
  scope: 'Isolated' | 'Pattern' | 'Widespread'
  severity: 'No Harm' | 'Minimal Harm' | 'Actual Harm' | 'Immediate Jeopardy'
  description: string
  surveyDate: string
  correctionDueDate: string
  correctionStatus: 'Open' | 'Plan Submitted' | 'Corrected' | 'Verified'
  planOfCorrection: string
}

export interface Policy {
  id: string
  title: string
  category: string
  version: string
  effectiveDate: string
  reviewDate: string
  status: 'Active' | 'Under Review' | 'Archived'
  lastUpdatedBy: string
}
