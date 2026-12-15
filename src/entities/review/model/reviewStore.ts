import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { NewUserReview, UserReview } from './types'

/** Client/UI state: власні відгуки користувача. Зберігаються в localStorage. */
export const useReviewStore = defineStore(
  'reviews',
  () => {
    const reviews = ref<UserReview[]>([])

    const byProduct = (productId: number): UserReview[] =>
      reviews.value.filter((r) => r.productId === productId)

    function add(review: NewUserReview): UserReview {
      const created: UserReview = {
        ...review,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }
      reviews.value.unshift(created)
      return created
    }

    function remove(id: string) {
      reviews.value = reviews.value.filter((r) => r.id !== id)
    }

    return { reviews, byProduct, add, remove }
  },
  { persist: true },
)
