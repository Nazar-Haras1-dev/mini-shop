import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Order } from './types'

/** Client/UI state: історія оформлених замовлень. */
export const useOrderStore = defineStore(
  'orders',
  () => {
    const orders = ref<Order[]>([])

    function add(order: Order) {
      orders.value.unshift(order)
    }

    function clear() {
      orders.value = []
    }

    return { orders, add, clear }
  },
  { persist: true },
)
