export interface AIAgent {
  id: string
  name: string
  description: string
  icon: string
  status: 'Active' | 'Learning' | 'Paused' | 'Error'
  category: 'Clinical' | 'Financial' | 'Operational' | 'Compliance' | 'Communication'
  actionsToday: number
  accuracy: number
  lastAction: string
  lastActionTime: string
  automationLevel: 'Suggest' | 'Assist' | 'Automate'
  metrics: { label: string; value: string }[]
}

export interface AIActivityItem {
  id: string
  agentId: string
  agentName: string
  action: string
  timestamp: string
  category: 'Clinical' | 'Financial' | 'Operational' | 'Compliance' | 'Communication'
  impact: 'High' | 'Medium' | 'Low'
  details?: string
  icon: string
}

export interface AIConversation {
  context: string
  communityId: string
  greeting: string
  suggestions: string[]
  messages: AIMessage[]
}

export interface AIMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface AIInsight {
  id: string
  communityId: string
  category: 'clinical' | 'financial' | 'operational' | 'staffing'
  type: 'warning' | 'info' | 'action' | 'positive'
  icon: string
  message: string
  actionLabel?: string
  actionRoute?: string
  priority: number
}
