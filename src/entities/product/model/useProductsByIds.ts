import { computed } from 'vue'
import { useAsyncState } from '@/shared/lib'
import { productRepository } from '../api/productRepository'

/** Server state: набір товарів за списком id (для «Обраного»). */
export function useProductsByIds() {
  const state = useAsyncState(async (signal, ids: number[]) => {
    const results = await Promise.allSettled(ids.map((id) => productRepository.getById(id, signal)))
    const failed = results.filter((r) => r.status === 'rejected')
    // Якщо жоден товар не завантажився — вважаємо запит невдалим, щоб можна було повторити
    if (ids.length > 0 && failed.length === results.length) {
      throw new Error('Не вдалося завантажити товари')
    }
    return results.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []))
  })

  const products = computed(() => state.data.value ?? [])

  return {
    products,
    status: state.status,
    error: state.error,
    load: state.execute,
    retry: state.retry,
  }
}
