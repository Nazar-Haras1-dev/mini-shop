/** Формати відповідей DummyJSON. Не експортуються за межі entity. */
export interface ReviewDto {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail?: string
}

export interface ProductDto {
  id: number
  title: string
  description?: string
  category?: string
  brand?: string
  price: number
  discountPercentage?: number
  rating?: number
  stock?: number
  tags?: string[]
  thumbnail?: string
  images?: string[]
  reviews?: ReviewDto[]
  shippingInformation?: string
  warrantyInformation?: string
  returnPolicy?: string
}

export interface ProductsResponseDto {
  products: ProductDto[]
  total: number
  skip: number
  limit: number
}

/** Тіло POST/PUT запитів */
export interface ProductMutationDto {
  title: string
  description: string
  category: string
  brand: string
  price: number
  stock: number
}
