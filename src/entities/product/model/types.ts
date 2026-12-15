export type ProductAvailability = 'in-stock' | 'low-stock' | 'out-of-stock'
export type ProductSortField = 'title' | 'price' | 'rating'
export type SortOrder = 'asc' | 'desc'

export interface ProductReview {
  rating: number
  comment: string
  /** ISO-дата */
  date: string
  reviewerName: string
}

/** Модель товару, з якою працює UI (не DTO API). */
export interface Product {
  id: number
  title: string
  description: string
  category: string
  brand: string | null
  /** Ціна без знижки */
  price: number
  discountPercentage: number
  /** Ціна зі знижкою */
  finalPrice: number
  rating: number
  stock: number
  availability: ProductAvailability
  tags: string[]
  thumbnail: string
  images: string[]
  reviews: ProductReview[]
  shippingInformation: string
  warrantyInformation: string
  returnPolicy: string
}

/** Дані форми створення/редагування товару. */
export interface ProductInput {
  title: string
  description: string
  category: string
  brand: string
  price: number
  stock: number
}

export interface ProductListParams {
  q?: string
  category?: string
  sortBy?: ProductSortField
  order?: SortOrder
  page: number
  limit: number
}

export interface ProductPage {
  items: Product[]
  total: number
}
