import type { ProductSortField, SortOrder } from '@/entities/product'

export type SortKey = 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'title-asc'

export const DEFAULT_SORT: SortKey = 'default'

export const SORT_OPTIONS: { label: string; value: SortKey }[] = [
  { label: 'За замовчуванням', value: 'default' },
  { label: 'Ціна: від дешевих', value: 'price-asc' },
  { label: 'Ціна: від дорогих', value: 'price-desc' },
  { label: 'Найвищий рейтинг', value: 'rating-desc' },
  { label: 'Назва: А → Я', value: 'title-asc' },
]

export function isSortKey(value: unknown): value is SortKey {
  return SORT_OPTIONS.some((o) => o.value === value)
}

/** SortKey (для URL та UI) → параметри Repository */
export function sortKeyToParams(key: SortKey): { sortBy?: ProductSortField; order?: SortOrder } {
  switch (key) {
    case 'price-asc':
      return { sortBy: 'price', order: 'asc' }
    case 'price-desc':
      return { sortBy: 'price', order: 'desc' }
    case 'rating-desc':
      return { sortBy: 'rating', order: 'desc' }
    case 'title-asc':
      return { sortBy: 'title', order: 'asc' }
    default:
      return {}
  }
}
