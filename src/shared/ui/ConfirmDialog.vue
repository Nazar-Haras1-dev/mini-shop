<script setup lang="ts">
import { NButton, NModal } from 'naive-ui'

withDefaults(
  defineProps<{
    show: boolean
    title: string
    confirmText?: string
    cancelText?: string
    pending?: boolean
  }>(),
  { confirmText: 'Підтвердити', cancelText: 'Скасувати', pending: false },
)

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()
</script>

<template>
  <NModal
    :show="show"
    preset="card"
    :title="title"
    :mask-closable="!pending"
    :close-on-esc="!pending"
    style="max-width: 440px"
    @update:show="(value: boolean) => !value && emit('cancel')"
  >
    <slot />
    <template #footer>
      <div class="flex justify-end gap-2">
        <NButton :disabled="pending" @click="emit('cancel')">{{ cancelText }}</NButton>
        <NButton type="error" :loading="pending" :disabled="pending" @click="emit('confirm')">
          {{ confirmText }}
        </NButton>
      </div>
    </template>
  </NModal>
</template>
