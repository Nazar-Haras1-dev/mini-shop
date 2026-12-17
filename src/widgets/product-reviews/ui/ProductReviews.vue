<script setup lang="ts">
import { computed } from 'vue'
import { NEmpty } from 'naive-ui'
import type { ProductReview } from '@/entities/product'
import { ReviewItem, useReviewStore } from '@/entities/review'
import { ReviewForm } from '@/features/add-review'

const props = defineProps<{
  productId: number
  /** Відгуки з сервера (server state, вже в моделі UI) */
  serverReviews: ProductReview[]
}>()

const reviewStore = useReviewStore()

interface ReviewRow {
  key: string
  author: string
  rating: number
  comment: string
  date: string
  ownId?: string
}

// Один список: власні відгуки (client state) + відгуки з API (server state)
const rows = computed<ReviewRow[]>(() => {
  const own = reviewStore.byProduct(props.productId).map((r) => ({
    key: `own-${r.id}`,
    author: r.author,
    rating: r.rating,
    comment: r.comment,
    date: r.createdAt,
    ownId: r.id,
  }))
  const server = props.serverReviews.map((r, i) => ({
    key: `srv-${i}-${r.date}`,
    author: r.reviewerName,
    rating: r.rating,
    comment: r.comment,
    date: r.date,
  }))
  return [...own, ...server].sort((a, b) => b.date.localeCompare(a.date))
})
</script>

<template>
  <section class="grid gap-8 lg:grid-cols-[1fr_380px]" aria-labelledby="reviews-title">
    <div>
      <h2 id="reviews-title" class="mb-4 text-xl font-semibold">Відгуки ({{ rows.length }})</h2>
      <NEmpty v-if="rows.length === 0" description="Відгуків поки немає — будьте першим!" />
      <TransitionGroup v-else name="list" tag="ul" class="relative flex flex-col gap-3">
        <li v-for="row in rows" :key="row.key">
          <ReviewItem
            :author="row.author"
            :rating="row.rating"
            :comment="row.comment"
            :date="row.date"
            :own="row.ownId !== undefined"
            @remove="row.ownId && reviewStore.remove(row.ownId)"
          />
        </li>
      </TransitionGroup>
    </div>
    <div class="h-fit rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <ReviewForm :product-id="productId" />
    </div>
  </section>
</template>
