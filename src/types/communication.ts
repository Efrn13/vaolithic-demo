export interface Message {
  id: string
  communityId: string
  type: 'internal' | 'family' | 'physician'
  from: string
  fromRole: string
  to: string
  toRole: string
  subject: string
  content: string
  timestamp: string
  read: boolean
  thread: string[]
  relatedResidentId?: string
  relatedResidentName?: string
  priority: 'Normal' | 'Urgent'
  aiDrafted?: boolean
}

export interface Announcement {
  id: string
  communityId: string
  title: string
  content: string
  author: string
  date: string
  category: 'General' | 'Policy' | 'Event' | 'Emergency' | 'Maintenance'
  pinned: boolean
}
