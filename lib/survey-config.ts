// Types for dynamic survey configuration
export interface SurveyQuestion {
  id: string
  question: string
  type?: "text" | "textarea" | "select" | "multiselect"
  options?: string[]
  required?: boolean
}

export interface SurveySection {
  id: string
  title: string
  icon: string // Icon name (e.g., "ShoppingCart", "Clock", "Users")
  questions: SurveyQuestion[]
}

export interface SurveyConfig {
  id: string
  slug: string // URL slug (e.g., "yummy", "firma-abc")
  companyName: string
  logoUrl?: string
  primaryColor?: string // Hex color
  secondaryColor?: string
  active: boolean
  sections: SurveySection[]
  createdAt: Date
  updatedAt: Date
}

export interface SurveyResponse {
  id: string
  surveySlug: string
  companyName: string
  answers: Record<string, string>
  submittedAt: Date
  userInfo?: {
    name?: string
    email?: string
    phone?: string
  }
}
