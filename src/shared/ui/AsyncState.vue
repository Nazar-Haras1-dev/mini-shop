<script setup lang="ts">
import { NButton, NEmpty, NResult, NSpin } from 'naive-ui'
import type { AsyncStatus } from '@/shared/lib'

withDefaults(
  defineProps<{
    status: AsyncStatus
    error?: string | null
    /** Запит успішний, але даних немає */
    empty?: boolean
    /** Є попередні дані (показуємо їх приглушеними під час перезавантаження) */
    hasData?: boolean
    emptyDescription?: string
  }>(),
  { error: null, empty: false, hasData: false, emptyDescription: 'Нічого не знайдено' },
)

const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div>
    <div v-if="status === 'error'" class="py-10" role="alert">
      <NResult status="error" title="Щось пішло не так" :description="error ?? undefined">
        <template #footer>
          <NButton type="primary" @click="emit('retry')">Спробувати ще раз</NButton>
        </template>
      </NResult>
    </div>

    <div
      v-else-if="status === 'idle' || (status === 'loading' && !hasData)"
      class="flex justify-center py-20"
      role="status"
      aria-live="polite"
    >
      <NSpin size="large" />
    </div>

    <div v-else-if="empty" class="py-16">
      <slot name="empty">
        <NEmpty :description="emptyDescription" />
      </slot>
    </div>

    <div
      v-else
      class="transition-opacity"
      :class="{ 'pointer-events-none opacity-50': status === 'loading' }"
      :aria-busy="status === 'loading'"
    >
      <slot />
    </div>
  </div>
</template>
