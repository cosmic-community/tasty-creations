export interface CosmicMedia {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, any>
  type: string
  created_at: string
  modified_at: string
}

export interface MenuCategory extends CosmicObject {
  type: 'menu-categories'
  metadata: {
    name?: string
    description?: string
    display_order?: number
  }
}

export interface MenuItem extends CosmicObject {
  type: 'menu-items'
  metadata: {
    dish_name?: string
    description?: string
    price?: string | number
    image?: CosmicMedia
    category?: MenuCategory
    dietary_info?: string[]
    signature_dish?: boolean
    display_order?: number
  }
}

export interface Location extends CosmicObject {
  type: 'locations'
  metadata: {
    restaurant_name?: string
    address?: string
    phone?: string
    email?: string
    michelin_stars?: number | string
    hours?: string
    reservation_url?: string
    reservation_notes?: string
    image?: CosmicMedia
  }
}

export interface Review extends CosmicObject {
  type: 'reviews'
  metadata: {
    reviewer_name?: string
    publication?: string
    quote?: string
    rating?: number | string
    review_date?: string
    review_url?: string
    location?: Location
  }
}