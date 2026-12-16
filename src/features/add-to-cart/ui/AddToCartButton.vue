<script setup lang="ts">
import { computed } from 'vue'
import { NButton } from 'naive-ui'
import type { Product } from '@/entities/product'
import { useAddToCart } from '../model/useAddToCart'

const props = withDefaults(
  defineProps<{ product: Product; size?: 'small' | 'medium' | 'large'; block?: boolean }>(),
  { size: 'medium', block: false },
)

const { inCart, outOfStock, canAdd, add } = useAddToCart(() => props.product)

const label = computed(() => {
  if (outOfStock.value) return 'Немає в наявності'
  return inCart.value > 0 ? `У кошику (${inCart.value}) · ще +1` : 'У кошик'
})
</script>

<template>
  <NButton
    type="primary"
    :size="size"
    :block="block"
    :disabled="!canAdd"
    :secondary="inCart > 0"
    @click.prevent.stop="add()"
  >
    {{ label }}
  </NButton>
</template>
