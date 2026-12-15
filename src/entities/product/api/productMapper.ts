import { roundMoney } from '@/shared/lib'
import type { Product, ProductAvailability, ProductInput } from '../model/types'
import type { ProductDto, ProductMutationDto, ReviewDto } from './productDto'

function toAvailability(stock: number): ProductAvailability {
  if (stock <= 0) return 'out-of-stock'
  return stock < 10 ? 'low-stock' : 'in-stock'
}

function toReview(dto: ReviewDto) {
  return {
    rating: dto.rating,
    comment: dto.comment,
    date: dto.date,
    reviewerName: dto.reviewerName,
  }
}

/** DTO → модель UI */
export function toProduct(dto: ProductDto): Product {
  const discount = dto.discountPercentage ?? 0
  const stock = dto.stock ?? 0
  const images = dto.images ?? []

  return {
    id: dto.id,
    title: dto.title,
    description: dto.description ?? '',
    category: dto.category ?? '',
    brand: dto.brand ?? null,
    price: dto.price,
    discountPercentage: discount,
    finalPrice: roundMoney(dto.price * (1 - discount / 100)),
    rating: dto.rating ?? 0,
    stock,
    availability: toAvailability(stock),
    tags: dto.tags ?? [],
    thumbnail: dto.thumbnail ?? images[0] ?? '',
    images: images.length > 0 ? images : dto.thumbnail ? [dto.thumbnail] : [],
    reviews: (dto.reviews ?? []).map(toReview),
    shippingInformation: dto.shippingInformation ?? '',
    warrantyInformation: dto.warrantyInformation ?? '',
    returnPolicy: dto.returnPolicy ?? '',
  }
}

/** Модель форми → тіло запиту */
export function toMutationDto(input: ProductInput): ProductMutationDto {
  return {
    title: input.title,
    description: input.description,
    category: input.category,
    brand: input.brand,
    price: input.price,
    stock: input.stock,
  }
}
