/** Відгук, залишений користувачем у застосунку (client-owned). */
export interface UserReview {
  id: string
  productId: number
  author: string
  rating: number
  comment: string
  /** ISO-дата */
  createdAt: string
}

export type NewUserReview = Omit<UserReview, 'id' | 'createdAt'>
