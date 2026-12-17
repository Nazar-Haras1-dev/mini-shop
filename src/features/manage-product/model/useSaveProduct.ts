import { ref } from 'vue'
import { notify } from '@/shared/lib'
import { productRepository, type Product, type ProductInput } from '@/entities/product'

/** Мутація «створити / оновити товар»: pending, помилка, повторна спроба. */
export function useSaveProduct() {
  const pending = ref(false)
  const error = ref<string | null>(null)
  let last: { input: ProductInput; id?: number } | null = null

  async function save(input: ProductInput, id?: number): Promise<Product | null> {
    if (pending.value) return null
    last = { input, id }
    pending.value = true
    error.value = null
    try {
      const product = id
        ? await productRepository.update(id, input)
        : await productRepository.create(input)
      notify.success(id ? 'Товар оновлено' : 'Товар створено')
      return product
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Не вдалося зберегти товар'
      return null
    } finally {
      pending.value = false
    }
  }

  function retry(): Promise<Product | null> {
    return last ? save(last.input, last.id) : Promise.resolve(null)
  }

  return { pending, error, save, retry }
}
