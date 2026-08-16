import { createBucketClient } from '@cosmicjs/sdk'
import type { MenuCategory, MenuItem, Location, Review } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function formatPrice(price: unknown): string {
  const value = getMetafieldValue(price)
  if (!value) return ''
  const trimmed = value.trim()
  if (/^[\d.,]+$/.test(trimmed)) {
    return `$${trimmed}`
  }
  return trimmed
}

function sortByDisplayOrder<T extends { metadata?: { display_order?: number } }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const orderA = a.metadata?.display_order ?? 0
    const orderB = b.metadata?.display_order ?? 0
    return orderA - orderB
  })
}

export async function getMenuCategories(): Promise<MenuCategory[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'menu-categories' })
      .props(['id', 'slug', 'title', 'metadata', 'type'])
      .depth(1)
    return sortByDisplayOrder(response.objects as MenuCategory[])
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch menu categories')
  }
}

export async function getMenuItems(): Promise<MenuItem[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'menu-items' })
      .props(['id', 'slug', 'title', 'metadata', 'type'])
      .depth(1)
    return sortByDisplayOrder(response.objects as MenuItem[])
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch menu items')
  }
}

export async function getSignatureDishes(): Promise<MenuItem[]> {
  const items = await getMenuItems()
  return items.filter((item) => item.metadata?.signature_dish === true)
}

export async function getLocations(): Promise<Location[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'locations' })
      .props(['id', 'slug', 'title', 'metadata', 'type'])
      .depth(1)
    return response.objects as Location[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch locations')
  }
}

export async function getReviews(): Promise<Review[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'reviews' })
      .props(['id', 'slug', 'title', 'metadata', 'type'])
      .depth(1)
    return (response.objects as Review[]).sort((a, b) => {
      const dateA = new Date(a.metadata?.review_date || '').getTime()
      const dateB = new Date(b.metadata?.review_date || '').getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch reviews')
  }
}