import { http } from '@/shared/api'
import { PREFETCH_TTL_MS } from '@/shared/config'
import type {
  Product,
  ProductInput,
  ProductListParams,
  ProductPage,
  ProductSortField,
  SortOrder,
} from '../model/types'
import type { ProductDto, ProductsResponseDto } from './productDto'
import { toMutationDto, toProduct } from './productMapper'

interface CacheEntry {
  promise: Promise<Product>
  createdAt: number
}

/** Короткоживучий кеш для prefetch (наведення на картку). */
const prefetchCache = new Map<number, CacheEntry>()

function sortDtos(items: ProductDto[], sortBy?: ProductSortField, order: SortOrder = 'asc') {
  if (!sortBy) return items
  const direction = order === 'asc' ? 1 : -1
  return [...items].sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title) * direction
    return ((a[sortBy] ?? 0) - (b[sortBy] ?? 0)) * direction
  })
}

/**
 * Repository: єдина точка доступу до даних товарів.
 * UI нічого не знає про HTTP, URL-и та формати DTO.
 */
export const productRepository = {
  async list(params: ProductListParams, signal?: AbortSignal): Promise<ProductPage> {
    const { q, category, sortBy, order, page, limit } = params
    const skip = (page - 1) * limit

    // API не вміє поєднувати пошук і категорію — у цьому випадку фільтруємо/сортуємо/пагінуємо на клієнті
    if (q && category) {
      const response = await http.get<ProductsResponseDto>('/products/search', {
        query: { q, limit: 0 },
        signal,
      })
      const filtered = sortDtos(
        response.products.filter((p) => p.category === category),
        sortBy,
        order,
      )
      return {
        items: filtered.slice(skip, skip + limit).map(toProduct),
        total: filtered.length,
      }
    }

    const path = q
      ? '/products/search'
      : category
        ? `/products/category/${encodeURIComponent(category)}`
        : '/products'

    const response = await http.get<ProductsResponseDto>(path, {
      query: { q, limit, skip, sortBy, order: sortBy ? order : undefined },
      signal,
    })
    return { items: response.products.map(toProduct), total: response.total }
  },

  getById(id: number, signal?: AbortSignal): Promise<Product> {
    const cached = prefetchCache.get(id)
    if (cached && Date.now() - cached.createdAt < PREFETCH_TTL_MS) return cached.promise
    prefetchCache.delete(id)
    return http.get<ProductDto>(`/products/${id}`, { signal }).then(toProduct)
  },

  /** Завантажує товар наперед (наприклад, при hover на картці). */
  prefetch(id: number): void {
    const cached = prefetchCache.get(id)
    if (cached && Date.now() - cached.createdAt < PREFETCH_TTL_MS) return
    const promise = http.get<ProductDto>(`/products/${id}`).then(toProduct)
    prefetchCache.set(id, { promise, createdAt: Date.now() })
    promise.catch(() => prefetchCache.delete(id))
  },

  invalidate(id: number): void {
    prefetchCache.delete(id)
  },

  async create(input: ProductInput): Promise<Product> {
    const dto = await http.post<ProductDto>('/products/add', { body: toMutationDto(input) })
    return toProduct({ ...dto, ...toMutationDto(input) })
  },

  async update(id: number, input: ProductInput): Promise<Product> {
    const dto = await http.put<ProductDto>(`/products/${id}`, { body: toMutationDto(input) })
    prefetchCache.delete(id)
    return toProduct({ ...dto, ...toMutationDto(input) })
  },

  async remove(id: number): Promise<void> {
    await http.delete<ProductDto>(`/products/${id}`)
    prefetchCache.delete(id)
  },
}
