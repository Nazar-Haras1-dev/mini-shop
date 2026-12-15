import { computed } from 'vue'
import { useAsyncState } from '@/shared/lib'
import { productRepository } from '../api/productRepository'
import type { ProductListParams } from './types'

/** Server state: список товарів (loading / error / data + retry). */
export function useProducts() {
  const state = useAsyncState((signal, params: ProductListParams) =>
    productRepository.list(params, signal),
  )

  const products = computed(() => state.data.value?.items ?? [])
  const total = computed(() => state.data.value?.total ?? 0)

  return {
    products,
    total,
    status: state.status,
    error: state.error,
    isLoading: state.isLoading,
    load: state.execute,
    retry: state.retry,
  }
}
