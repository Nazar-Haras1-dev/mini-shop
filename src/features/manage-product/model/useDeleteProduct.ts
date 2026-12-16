import { ref } from 'vue'
import { notify } from '@/shared/lib'
import { productRepository } from '@/entities/product'

/** Мутація «видалити товар». */
export function useDeleteProduct() {
  const pending = ref(false)

  async function remove(id: number): Promise<boolean> {
    if (pending.value) return false
    pending.value = true
    try {
      await productRepository.remove(id)
      notify.success('Товар видалено')
      return true
    } catch (e) {
      notify.error(e instanceof Error ? e.message : 'Не вдалося видалити товар')
      return false
    } finally {
      pending.value = false
    }
  }

  return { pending, remove }
}
