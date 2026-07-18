import type { Building, Testimonial, NewsItem } from './types'
import { fallbackBuildings, fallbackTestimonials, fallbackNews } from './data'

/**
 * Base URL of the Django API.
 * - Server components (SSR) use API_URL_INTERNAL (e.g. http://api:8000 inside Docker).
 * - The browser uses NEXT_PUBLIC_API_URL (public origin).
 */
const SERVER_BASE =
  process.env.API_URL_INTERNAL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:8000'

// Empty = same-origin: the browser calls /api/... and the Next server
// proxies it to the API (see rewrites in next.config.mjs). This avoids
// CORS and needs no extra public route for the API.
export const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL || ''

async function getJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${SERVER_BASE}${path}`, {
      next: { revalidate: 60 }, // ISR: refresh from API every 60s
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return (await res.json()) as T
  } catch (err) {
    console.warn(`[api] ${path} unavailable, using fallback:`, (err as Error).message)
    return fallback
  }
}

export const getBuildings = () =>
  getJson<Building[]>('/api/buildings/', fallbackBuildings)

export const getTestimonials = () =>
  getJson<Testimonial[]>('/api/testimonials/', fallbackTestimonials)

export const getNews = () => getJson<NewsItem[]>('/api/news/', fallbackNews)
