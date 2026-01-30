const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://painel.bvx.my.srv.br'
const SITE_ID = process.env.NEXT_PUBLIC_SITE_ID || 'final-test-1769800524'

interface FetchOptions extends RequestInit {
  params?: Record<string, string>
}

async function fetcher<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { params, ...fetchOptions } = options
  
  let url = `${API_BASE_URL}${endpoint}`
  
  if (params) {
    const searchParams = new URLSearchParams(params)
    url += `?${searchParams.toString()}`
  }

  const response = await fetch(url, {
    ...fetchOptions,
    headers: {
      'Content-Type': 'application/json',
      'X-Site-ID': SITE_ID,
      ...fetchOptions.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

// Articles API
export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: {
    id: string
    name: string
    slug: string
  }
  author: {
    name: string
    avatar?: string
  }
  publishedAt: string
  readTime: string
  featuredImage?: string
  tags: string[]
}

export interface ArticlesResponse {
  data: Article[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export async function getArticles(params?: {
  page?: number
  limit?: number
  category?: string
  tag?: string
}): Promise<ArticlesResponse> {
  const queryParams: Record<string, string> = {
    siteId: SITE_ID,
  }
  
  if (params?.page) queryParams.page = String(params.page)
  if (params?.limit) queryParams.limit = String(params.limit)
  if (params?.category) queryParams.category = params.category
  if (params?.tag) queryParams.tag = params.tag

  return fetcher<ArticlesResponse>('/api/articles', { params: queryParams })
}

export async function getArticleBySlug(category: string, slug: string): Promise<Article> {
  return fetcher<Article>(`/api/articles/${category}/${slug}`, {
    params: { siteId: SITE_ID },
  })
}

export async function getFeaturedArticles(limit = 4): Promise<Article[]> {
  const response = await fetcher<ArticlesResponse>('/api/articles/featured', {
    params: { siteId: SITE_ID, limit: String(limit) },
  })
  return response.data
}

// Categories API
export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  articleCount: number
}

export async function getCategories(): Promise<Category[]> {
  return fetcher<Category[]>('/api/categories', {
    params: { siteId: SITE_ID },
  })
}

// Newsletter API
export async function subscribeNewsletter(email: string): Promise<{ success: boolean; message: string }> {
  return fetcher('/api/newsletter/subscribe', {
    method: 'POST',
    body: JSON.stringify({ email, siteId: SITE_ID }),
  })
}

// Contact API
export interface ContactFormData {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}

export async function submitContactForm(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  return fetcher('/api/contact', {
    method: 'POST',
    body: JSON.stringify({ ...data, siteId: SITE_ID }),
  })
}

// Search API
export async function searchArticles(query: string, limit = 10): Promise<Article[]> {
  const response = await fetcher<ArticlesResponse>('/api/articles/search', {
    params: { q: query, siteId: SITE_ID, limit: String(limit) },
  })
  return response.data
}

// Health Tools API - IMC
export interface IMCResult {
  imc: number
  classification: string
  healthyWeightRange: {
    min: number
    max: number
  }
}

export async function calculateIMC(weight: number, height: number): Promise<IMCResult> {
  return fetcher('/api/tools/imc', {
    method: 'POST',
    body: JSON.stringify({ weight, height }),
  })
}

export { fetcher }
