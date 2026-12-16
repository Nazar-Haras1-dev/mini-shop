import { ref } from 'vue'
import { notify } from '@/shared/lib'
import { useCartStore } from '@/entities/cart'
import { orderRepository, useOrderStore, type Customer, type Order } from '@/entities/order'

/**
 * Мутація «оформлення замовлення»: pending-стан, помилка, повторна спроба.
 * Після успіху — замовлення потрапляє в історію, кошик очищується.
 */
export function usePlaceOrder() {
  const cart = useCartStore()
  const orders = useOrderStore()

  const pending = ref(false)
  const error = ref<string | null>(null)
  let lastCustomer: Customer | null = null

  async function place(customer: Customer): Promise<Order | null> {
    if (pending.value || cart.items.length === 0) return null
    lastCustomer = customer
    pending.value = true
    error.value = null
    try {
      const order = await orderRepository.submit({
        customer,
        total: cart.subtotal,
        items: cart.items.map((i) => ({
          productId: i.productId,
          title: i.title,
          thumbnail: i.thumbnail,
          price: i.price,
          quantity: i.quantity,
        })),
      })
      orders.add(order)
      cart.clear()
      notify.success(`Замовлення ${order.id} оформлено`)
      return order
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Не вдалося оформити замовлення'
      return null
    } finally {
      pending.value = false
    }
  }

  function retry(): Promise<Order | null> {
    return lastCustomer ? place(lastCustomer) : Promise.resolve(null)
  }

  return { pending, error, place, retry }
}
