<script setup lang="ts">
import { computed } from 'vue'
import { NButton } from 'naive-ui'

const props = withDefaults(
  defineProps<{
    modelValue: number
    min?: number
    max?: number
    disabled?: boolean
  }>(),
  { min: 1, max: 99, disabled: false },
)

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

const canDecrease = computed(() => !props.disabled && props.modelValue > props.min)
const canIncrease = computed(() => !props.disabled && props.modelValue < props.max)

function change(delta: number) {
  const next = Math.min(props.max, Math.max(props.min, props.modelValue + delta))
  if (next !== props.modelValue) emit('update:modelValue', next)
}
</script>

<template>
  <div class="inline-flex items-center gap-2" role="group" aria-label="Кількість">
    <NButton size="small" circle :disabled="!canDecrease" aria-label="Зменшити кількість" @click="change(-1)">
      −
    </NButton>
    <span class="min-w-6 text-center font-medium tabular-nums" aria-live="polite">{{ modelValue }}</span>
    <NButton size="small" circle :disabled="!canIncrease" aria-label="Збільшити кількість" @click="change(1)">
      +
    </NButton>
  </div>
</template>
