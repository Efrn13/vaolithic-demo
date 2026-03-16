export interface StaffMember {
  id: string
  communityId: string
  firstName: string
  lastName: string
  role: 'RN' | 'LPN' | 'CNA' | 'Administrator' | 'Activities Director' | 'Dietary' | 'Maintenance' | 'Housekeeping' | 'Social Worker' | 'Therapist'
  department: string
  status: 'Active' | 'On Leave' | 'Terminated'
  hireDate: string
  phone: string
  email: string
  photo: string
  certifications: Certification[]
  shift: 'Day' | 'Evening' | 'Night' | 'Rotating'
  assignedWing?: string
  hourlyRate: number
  overtimeHours: number
  performanceRating: number
}

export interface Certification {
  name: string
  issuedDate: string
  expiryDate: string
  status: 'Current' | 'Expiring Soon' | 'Expired'
}

export interface ScheduleEntry {
  staffId: string
  staffName: string
  role: string
  date: string
  shift: 'Day' | 'Evening' | 'Night'
  startTime: string
  endTime: string
  assignedWing: string
  status: 'Scheduled' | 'Confirmed' | 'Called Off' | 'No Show'
}

export interface TrainingModule {
  id: string
  name: string
  category: 'Clinical' | 'Safety' | 'Compliance' | 'Skills' | 'Leadership'
  required: boolean
  dueDate: string
  completedDate?: string
  status: 'Completed' | 'In Progress' | 'Not Started' | 'Overdue'
  assignedTo: string[]
  completionRate: number
}
