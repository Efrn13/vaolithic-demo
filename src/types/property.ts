export interface Unit {
  id: string
  communityId: string
  unitNumber: string
  floor: number
  wing: string
  type: 'Independent Living' | 'Assisted Living' | 'Memory Care' | 'Skilled Nursing'
  status: 'Occupied' | 'Available' | 'Maintenance' | 'Reserved'
  squareFeet: number
  beds: number
  bathroom: 'Private' | 'Semi-Private' | 'Shared'
  monthlyRate: number
  currentResidentId?: string
  currentResidentName?: string
  amenities: string[]
  lastInspection: string
  features: string[]
}

export interface MaintenanceRequest {
  id: string
  communityId: string
  unitNumber: string
  category: 'Plumbing' | 'Electrical' | 'HVAC' | 'General' | 'Safety' | 'Appliance'
  priority: 'Urgent' | 'High' | 'Normal' | 'Low'
  status: 'Open' | 'In Progress' | 'Completed' | 'On Hold'
  description: string
  requestedBy: string
  assignedTo?: string
  createdDate: string
  dueDate: string
  completedDate?: string
  notes: string[]
  photos?: string[]
}

export interface Prospect {
  id: string
  communityId: string
  firstName: string
  lastName: string
  phone: string
  email: string
  source: 'Website' | 'Referral' | 'Walk-in' | 'Hospital' | 'A Place for Mom' | 'Caring.com'
  preferredUnitType: string
  budget: number
  moveInTimeframe: string
  stage: 'Inquiry' | 'Tour Scheduled' | 'Tour Completed' | 'Application' | 'Approved' | 'Move-in Scheduled' | 'Moved In'
  aiScore: number
  aiScoreReason: string
  notes: string[]
  tourDate?: string
  followUpDate?: string
  contactDate: string
  careNeeds: string[]
}

export interface Vendor {
  id: string
  name: string
  category: 'Plumbing' | 'Electrical' | 'HVAC' | 'Landscaping' | 'Cleaning' | 'Medical Supply' | 'Food Service' | 'IT' | 'Other'
  contactName: string
  phone: string
  email: string
  contractStatus: 'Active' | 'Expired' | 'Pending Renewal'
  contractStart: string
  contractEnd: string
  insuranceExpiry: string
  rating: number
  totalInvoices: number
  totalSpend: number
}
