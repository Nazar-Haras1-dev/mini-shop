<script setup lang="ts">
import { computed } from 'vue'
import { NTag } from 'naive-ui'
import type { ProductAvailability } from '../model/types'

const props = defineProps<{ availability: ProductAvailability; stock?: number }>()

const config = computed(() => {
  switch (props.availability) {
    case 'in-stock':
      return { type: 'success' as const, text: 'В наявності' }
    case 'low-stock':
      return {
        type: 'warning' as const,
        text: props.stock ? `Залишилось ${props.stock} шт.` : 'Закінчується',
      }
    default:
      return { type: 'error' as const, text: 'Немає в наявності' }
  }
})
</script>

<template>
  <NTag :type="config.type" size="small" round :bordered="false">{{ config.text }}</NTag>
</template>
