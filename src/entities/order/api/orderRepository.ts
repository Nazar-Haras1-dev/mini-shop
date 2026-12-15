import { http } from '@/shared/api'
import type { NewOrder, Order } from '../model/types'

interface CartResponseDto {
  id: number
}

export const orderRepository = {
  /**
   * Відправляє замовлення на сервер (POST /carts/add).
   * DummyJSON не зберігає дані, але повертає id — з ним замовлення потрапляє в історію (client state).
   */
  async submit(order: NewOrder): Promise<Order> {
    const response = await http.post<CartResponseDto>('/carts/add', {
      body: {
        userId: 1,
        products: order.items.map((i) => ({ id: i.productId, quantity: i.quantity })),
      },
    })
    return {
      id: `ORD-${String(response.id).padStart(5, '0')}-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      ...order,
    }
  },
}
