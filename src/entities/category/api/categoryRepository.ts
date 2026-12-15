import { http } from '@/shared/api'
import type { Category } from '../model/types'
import type { CategoryDto } from './categoryDto'

const toCategory = (dto: CategoryDto): Category => ({ slug: dto.slug, name: dto.name })

let cache: Promise<Category[]> | null = null

export const categoryRepository = {
  /** Список категорій змінюється рідко — кешуємо на час сесії. */
  list(signal?: AbortSignal): Promise<Category[]> {
    if (!cache) {
      cache = http
        .get<CategoryDto[]>('/products/categories', { signal })
        .then((items) => items.map(toCategory))
        .catch((error: unknown) => {
          cache = null
          throw error
        })
    }
    return cache
  },
}
