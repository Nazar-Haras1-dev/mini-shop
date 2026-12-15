import { useAsyncState } from '@/shared/lib'
import { productRepository } from '../api/productRepository'

/** Server state: один товар за id. */
export function useProduct() {
  const state = useAsyncState((signal, id: number) => productRepository.getById(id, signal))

  return {
    product: state.data,
    status: state.status,
    error: state.error,
    load: state.execute,
    retry: state.retry,
  }
}
