/** Позиція кошика: знімок товару на момент додавання (client-owned state). */
export interface CartItem {
  productId: number
  title: string
  thumbnail: string
  price: number
  stock: number
  quantity: number
}

export type CartItemInput = Omit<CartItem, 'quantity'>
