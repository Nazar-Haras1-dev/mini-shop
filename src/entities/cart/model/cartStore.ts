import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { roundMoney } from '@/shared/lib'
import type { CartItem, CartItemInput } from './types'

/** Client/UI state: кошик. Зберігається в localStorage. */
export const useCartStore = defineStore(
  'cart',
  () => {
    const items = ref<CartItem[]>([])

    const totalCount = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
    const subtotal = computed(() =>
      roundMoney(items.value.reduce((sum, i) => sum + i.price * i.quantity, 0)),
    )

    const quantityOf = (productId: number): number =>
      items.value.find((i) => i.productId === productId)?.quantity ?? 0

    /** Додає товар; не перевищує залишок на складі. Повертає true, якщо щось додано. */
    function add(item: CartItemInput, quantity = 1): boolean {
      const existing = items.value.find((i) => i.productId === item.productId)
      if (existing) {
        const next = Math.min(existing.quantity + quantity, item.stock)
        if (next === existing.quantity) return false
        existing.quantity = next
        existing.stock = item.stock
        existing.price = item.price
        return true
      }
      if (item.stock < 1) return false
      items.value.push({ ...item, quantity: Math.min(quantity, item.stock) })
      return true
    }

    function setQuantity(productId: number, quantity: number) {
      const item = items.value.find((i) => i.productId === productId)
      if (!item) return
      item.quantity = Math.max(1, Math.min(quantity, item.stock))
    }

    function remove(productId: number) {
      items.value = items.value.filter((i) => i.productId !== productId)
    }

    function clear() {
      items.value = []
    }

    return { items, totalCount, subtotal, quantityOf, add, setQuantity, remove, clear }
  },
  { persist: true },
)
