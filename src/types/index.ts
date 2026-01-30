// Article Types
export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: Category
  author: Author
  publishedAt: string
  updatedAt?: string
  readTime: string
  featuredImage?: string
  tags: string[]
  seo?: SEOData
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  articleCount?: number
  icon?: string
}

export interface Author {
  id: string
  name: string
  role?: string
  bio?: string
  avatar?: string
  socialLinks?: SocialLink[]
}

export interface SocialLink {
  platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin' | 'youtube'
  url: string
}

// SEO Types
export interface SEOData {
  title: string
  description: string
  keywords?: string[]
  ogImage?: string
  canonical?: string
  noIndex?: boolean
}

// Service Types
export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  href: string
}

// Contact Types
export interface ContactFormData {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}

export interface ContactInfo {
  phone: string
  email: string
  address: string
  workingHours: string
  socialLinks: SocialLink[]
}

// Newsletter Types
export interface NewsletterSubscription {
  email: string
  name?: string
  preferences?: string[]
}

// Site Config Types
export interface SiteConfig {
  name: string
  domain: string
  description: string
  logo: string
  favicon: string
  locale: string
  currency: string
  social: SocialLink[]
  contact: ContactInfo
  analytics?: {
    googleAnalyticsId?: string
    posthogKey?: string
  }
}

// API Response Types
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Health Tools Types
export interface IMCInput {
  weight: number // in kg
  height: number // in cm
}

export interface IMCResult {
  value: number
  classification: 'underweight' | 'normal' | 'overweight' | 'obese1' | 'obese2' | 'obese3'
  classificationLabel: string
  healthyWeightRange: {
    min: number
    max: number
  }
  recommendations: string[]
}

// Navigation Types
export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
  icon?: string
}

// Component Props Types
export interface ArticleCardProps {
  title: string
  excerpt: string
  slug: string
  category: string
  categorySlug: string
  author?: string
  date: string
  readTime?: string
  imageUrl?: string
  featured?: boolean
}

export interface ServiceCardProps {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  color?: 'primary' | 'secondary' | 'accent'
  features?: string[]
}
