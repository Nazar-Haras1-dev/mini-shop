<script setup lang="ts">
import { computed } from 'vue'
import { formatPrice } from '@/shared/lib'

const props = withDefaults(
  defineProps<{
    price: number
    oldPrice?: number
    size?: 'sm' | 'lg'
  }>(),
  { oldPrice: undefined, size: 'sm' },
)

const hasDiscount = computed(() => props.oldPrice !== undefined && props.oldPrice > props.price)
</script>

<template>
  <div class="flex items-baseline gap-2">
    <span class="font-bold" :class="size === 'lg' ? 'text-3xl' : 'text-lg'">
      {{ formatPrice(price) }}
    </span>
    <span
      v-if="hasDiscount && oldPrice !== undefined"
      class="text-slate-400 line-through"
      :class="size === 'lg' ? 'text-lg' : 'text-sm'"
    >
      {{ formatPrice(oldPrice) }}
    </span>
  </div>
</template>
