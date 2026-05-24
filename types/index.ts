export type UserRole = 'client' | 'admin'

export interface Profile {
  id: string
  email: string
  full_name: string
  company: string | null
  role: UserRole
  avatar_url: string | null
  created_at: string
}

export interface Lead {
  id: string
  name: string | null
  email: string
  company: string | null
  budget: string | null
  services: string[]
  timeline: string | null
  pain_points: string | null
  qualification_score: number
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost'
  chat_transcript: ChatMessage[]
  created_at: string
  updated_at: string
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface Project {
  id: string
  client_id: string
  title: string
  description: string | null
  status: 'planning' | 'active' | 'review' | 'completed' | 'paused'
  service_type: string
  start_date: string | null
  end_date: string | null
  progress: number
  created_at: string
}

export interface Invoice {
  id: string
  client_id: string
  stripe_invoice_id: string
  amount: number
  currency: string
  status: 'draft' | 'open' | 'paid' | 'void' | 'uncollectible'
  due_date: string | null
  paid_at: string | null
  created_at: string
}

export interface Subscription {
  id: string
  client_id: string
  stripe_subscription_id: string
  stripe_customer_id: string
  plan: 'starter' | 'growth' | 'enterprise'
  status: 'active' | 'canceled' | 'past_due' | 'trialing'
  current_period_end: string
  created_at: string
}

export interface ServicePlan {
  id: string
  name: string
  price: number
  interval: 'month' | 'year'
  stripe_price_id: string
  features: string[]
  popular?: boolean
}
