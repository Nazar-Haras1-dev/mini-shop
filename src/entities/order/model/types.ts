export interface OrderItem {
  productId: number
  title: string
  thumbnail: string
  price: number
  quantity: number
}

export interface Customer {
  fullName: string
  email: string
  phone: string
  city: string
  address: string
  comment: string
}

export interface Order {
  id: string
  /** ISO-дата створення */
  createdAt: string
  customer: Customer
  items: OrderItem[]
  total: number
}

export interface NewOrder {
  customer: Customer
  items: OrderItem[]
  total: number
}
