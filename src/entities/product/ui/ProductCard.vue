<script setup lang="ts">
import { NRate, NTag } from 'naive-ui'
import { PriceTag } from '@/shared/ui'
import { productRepository } from '../api/productRepository'
import type { Product } from '../model/types'
import StockBadge from './StockBadge.vue'

const props = defineProps<{ product: Product }>()

// Prefetch: починаємо завантажувати деталі, поки користувач наводить курсор / фокусується на картці
function prefetch() {
  productRepository.prefetch(props.product.id)
}
</script>

<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    @mouseenter="prefetch"
    @focusin="prefetch"
  >
    <div class="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
      <RouterLink
        :to="{ name: 'product-details', params: { id: product.id } }"
        class="block h-full w-full"
        :aria-label="product.title"
        tabindex="-1"
      >
        <img
          :src="product.thumbnail"
          :alt="product.title"
          loading="lazy"
          class="h-full w-full object-contain p-4 transition group-hover:scale-105"
        />
      </RouterLink>
      <NTag
        v-if="product.discountPercentage >= 1"
        type="error"
        size="small"
        class="pointer-events-none absolute left-2 top-2"
      >
        −{{ Math.round(product.discountPercentage) }}%
      </NTag>
      <div class="absolute right-2 top-2">
        <slot name="corner" />
      </div>
    </div>

    <div class="flex flex-1 flex-col gap-2 p-4">
      <p class="text-xs uppercase tracking-wide text-slate-500">{{ product.category }}</p>
      <RouterLink
        :to="{ name: 'product-details', params: { id: product.id } }"
        class="line-clamp-2 font-semibold leading-snug hover:text-indigo-600"
      >
        {{ product.title }}
      </RouterLink>
      <div class="flex items-center gap-2">
        <NRate readonly allow-half :value="product.rating" size="small" />
        <span class="text-xs text-slate-500">{{ product.rating.toFixed(1) }}</span>
      </div>
      <StockBadge :availability="product.availability" :stock="product.stock" />
      <div class="mt-auto pt-2">
        <PriceTag
          :price="product.finalPrice"
          :old-price="product.discountPercentage >= 1 ? product.price : undefined"
        />
      </div>
      <div v-if="$slots.actions" class="mt-2 flex items-center gap-2">
        <slot name="actions" />
      </div>
    </div>
  </article>
</template>
