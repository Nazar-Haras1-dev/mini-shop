import { computed } from 'vue'
import { useAsyncState } from '@/shared/lib'
import { categoryRepository } from '../api/categoryRepository'

/** Server state: категорії товарів. */
export function useCategories() {
  const state = useAsyncState((signal) => categoryRepository.list(signal))
  const categories = computed(() => state.data.value ?? [])

  return {
    categories,
    status: state.status,
    error: state.error,
    load: state.execute,
    retry: state.retry,
  }
}
