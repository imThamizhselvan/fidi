export interface NavLink {
  label: string
  href: string
}

export interface Service {
  icon: string
  title: string
  description: string
  features: string[]
}

export interface ProcessStep {
  step: number
  title: string
  description: string
  icon: string
}

export interface Project {
  title: string
  category: string
  description: string
  tags: string[]
}

export interface Technology {
  name: string
  category: 'frameworks' | 'platforms' | 'languages' | 'tools'
}

export interface Testimonial {
  name: string
  role: string
  company: string
  quote: string
}

export interface CompanyStat {
  value: number
  suffix: string
  label: string
}
