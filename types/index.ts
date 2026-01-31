// Database Types from Supabase

export interface Project {
  id: string
  title: string
  slug: string
  description: string | null
  challenge: string | null
  solution: string | null
  outcome: string | null
  client: string | null
  location: string | null
  categories: string[]
  images: string[]
  featured: boolean
  created_at: string
  updated_at: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  content: string | null
  excerpt: string | null
  featured_image: string | null
  author: string | null
  categories: string[]
  published: boolean
  published_at: string | null
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  name: string
  email: string
  phone: string | null
  company: string | null
  project_type: string | null
  message: string | null
  source_page: string | null
  created_at: string
}

// Service Types
export interface Service {
  id: string
  slug: string
  title: string
  shortTitle: string
  description: string
  icon: string
  features: string[]
  benefits: string[]
  deliverables: string[]
  faqs: FAQ[]
}

export interface FAQ {
  question: string
  answer: string
}

// Location Types
export interface Location {
  id: string
  slug: string
  name: string
  city: string
  state: string
  stateCode: string
  description: string
  address?: string
  phone: string
  coordinates: {
    latitude: number
    longitude: number
  }
  serviceAreas: string[]
}

// Testimonial Types
export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  quote: string
  image: string
  companyLogo?: string
}

// Stats Types
export interface Stat {
  value: string
  label: string
  description?: string
}

// Team Member Types
export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
  linkedin?: string
  email?: string
}

// Industry Types
export interface Industry {
  id: string
  name: string
  slug: string
  icon: string
  description: string
}

// Client Types
export interface Client {
  id: string
  name: string
  logo: string
  website?: string
}

// Technology Partner Types
export interface TechPartner {
  id: string
  name: string
  logo: string
  website?: string
}

// Process Step Types
export interface ProcessStep {
  step: string
  title: string
  description: string
  icon: string
}

// Guarantee Types
export interface Guarantee {
  title: string
  description: string
  icon: string
}

// Navigation Types
export interface NavItem {
  name: string
  href: string
  description?: string
}

export interface NavDropdown {
  name: string
  items: NavItem[]
}
