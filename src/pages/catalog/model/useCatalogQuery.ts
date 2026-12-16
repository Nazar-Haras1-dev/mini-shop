import { computed } from 'vue'
import { useRoute, useRouter, type LocationQueryValue } from 'vue-router'
import { DEFAULT_SORT, isSortKey, type SortKey } from '@/features/sort-products'

export interface CatalogQuery {
  q: string
  category: string
  sort: SortKey
  page: number
}

const first = (value: LocationQueryValue | LocationQueryValue[] | undefined): string => {
  const v = Array.isArray(value) ? value[0] : value
  return v ?? ''
}

/**
 * Двостороння синхронізація стану каталогу (пошук, категорія, сортування, сторінка) з route.query.
 * URL — єдине джерело правди: посиланням можна ділитися, «Назад/Вперед» працюють коректно.
 */
export function useCatalogQuery() {
  const route = useRoute()
  const router = useRouter()

  const query = computed<CatalogQuery>(() => {
    const sort = first(route.query.sort)
    const page = Number.parseInt(first(route.query.page), 10)
    return {
      q: first(route.query.q).trim(),
      category: first(route.query.category),
      sort: isSortKey(sort) ? sort : DEFAULT_SORT,
      page: Number.isFinite(page) && page > 0 ? page : 1,
    }
  })

  function update(patch: Partial<CatalogQuery>) {
    const next = { ...query.value, ...patch }
    const record: Record<string, string> = {}
    if (next.q) record.q = next.q
    if (next.category) record.category = next.category
    if (next.sort !== DEFAULT_SORT) record.sort = next.sort
    if (next.page > 1) record.page = String(next.page)

    const current = JSON.stringify(Object.entries(query.value))
    const target = JSON.stringify(Object.entries(next))
    if (current === target) return
    void router.push({ name: 'catalog', query: record })
  }

  function reset() {
    void router.push({ name: 'catalog', query: {} })
  }

  const isDirty = computed(
    () => !!query.value.q || !!query.value.category || query.value.sort !== DEFAULT_SORT,
  )

  return { query, update, reset, isDirty }
}
