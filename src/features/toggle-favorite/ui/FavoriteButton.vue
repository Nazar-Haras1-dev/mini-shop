<script setup lang="ts">
import { computed } from 'vue'
import { notify } from '@/shared/lib'
import { useFavoritesStore } from '@/entities/favorites'

const props = withDefaults(
  defineProps<{ productId: number; variant?: 'icon' | 'full' }>(),
  { variant: 'icon' },
)

const favorites = useFavoritesStore()
const active = computed(() => favorites.has(props.productId))

function toggle() {
  const added = favorites.toggle(props.productId)
  notify.success(added ? 'Додано в обране' : 'Прибрано з обраного')
}
</script>

<template>
  <button
    type="button"
    class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border transition focus-visible:outline-2 focus-visible:outline-indigo-500"
    :class="[
      variant === 'icon' ? 'h-9 w-9 bg-white/90 dark:bg-slate-900/90' : 'h-10 px-4 bg-white dark:bg-slate-900',
      active
        ? 'border-rose-300 text-rose-500'
        : 'border-slate-200 text-slate-500 hover:text-rose-500 dark:border-slate-700',
    ]"
    :aria-pressed="active"
    :aria-label="active ? 'Прибрати з обраного' : 'Додати в обране'"
    @click.prevent.stop="toggle"
  >
    <svg viewBox="0 0 24 24" class="h-5 w-5" :fill="active ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21z" stroke-linejoin="round" />
    </svg>
    <span v-if="variant === 'full'" class="text-sm">{{ active ? 'В обраному' : 'В обране' }}</span>
  </button>
</template>
