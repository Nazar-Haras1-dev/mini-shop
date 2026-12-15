<script setup lang="ts">
import { NButton, NRate, NTag } from 'naive-ui'
import { formatDate } from '@/shared/lib'

defineProps<{
  author: string
  rating: number
  comment: string
  date: string
  /** Власний відгук користувача (можна видалити) */
  own?: boolean
}>()

const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <article class="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
    <header class="flex flex-wrap items-center gap-2">
      <strong>{{ author }}</strong>
      <NTag v-if="own" size="small" type="info" :bordered="false">Ваш відгук</NTag>
      <NRate readonly :value="rating" size="small" />
      <time class="ml-auto text-xs text-slate-500" :datetime="date">{{ formatDate(date) }}</time>
    </header>
    <p class="mt-2 text-sm text-slate-700 dark:text-slate-300">{{ comment }}</p>
    <NButton v-if="own" class="mt-2" size="tiny" quaternary type="error" @click="emit('remove')">
      Видалити
    </NButton>
  </article>
</template>
