export interface CarePlan {
  id: string
  residentId: string
  residentName: string
  problem: string
  goal: string
  interventions: string[]
  targetDate: string
  status: 'Active' | 'Resolved' | 'On Hold'
  responsibleStaff: string
  lastUpdated: string
  createdDate: string
}

export interface Assessment {
  id: string
  residentId: string
  residentName: string
  type: 'MDS' | 'Quarterly' | 'Annual' | 'Significant Change' | 'Admission'
  dueDate: string
  completedDate?: string
  status: 'Completed' | 'In Progress' | 'Due' | 'Overdue'
  assignedTo: string
  score?: number
}

export interface IncidentReport {
  id: string
  residentId: string
  residentName: string
  type: 'Fall' | 'Medication Error' | 'Elopement' | 'Behavioral' | 'Injury' | 'Other'
  date: string
  description: string
  severity: 'Minor' | 'Moderate' | 'Major'
  actions: string[]
  reportedBy: string
  status: 'Open' | 'Under Review' | 'Closed'
}

export interface EmarRecord {
  residentId: string
  residentName: string
  unitNumber: string
  medications: EmarMedication[]
}

export interface EmarMedication {
  medicationId: string
  medicationName: string
  dosage: string
  route: string
  timeSlots: EmarTimeSlot[]
}

export interface EmarTimeSlot {
  scheduledTime: string
  status: 'given' | 'refused' | 'held' | 'missed' | 'pending' | 'not-scheduled'
  administeredBy?: string
  administeredAt?: string
  notes?: string
}

export interface PhysicianOrder {
  id: string
  residentId: string
  residentName: string
  orderType: 'Medication' | 'Lab' | 'Diet' | 'Activity' | 'Treatment' | 'Referral'
  description: string
  physician: string
  orderDate: string
  startDate: string
  endDate?: string
  status: 'Active' | 'Completed' | 'Discontinued' | 'Pending Verification'
  priority: 'Routine' | 'Urgent' | 'STAT'
}

export interface ProgressNote {
  id: string
  residentId: string
  author: string
  authorRole: string
  date: string
  category: 'Nursing' | 'Dietary' | 'Activities' | 'Social Services' | 'Therapy' | 'Physician'
  content: string
}

export interface LabResult {
  id: string
  residentId: string
  testName: string
  result: string
  unit: string
  referenceRange: string
  status: 'Normal' | 'Abnormal' | 'Critical'
  orderedBy: string
  collectedDate: string
  resultDate: string
}

export interface QualityMeasure {
  category: string
  measure: string
  value: number
  target: number
  benchmark: number
  trend: 'improving' | 'stable' | 'declining'
}
