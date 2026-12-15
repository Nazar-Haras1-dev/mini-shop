<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    /** id поля, до якого прив’язується label */
    for?: string
    error?: string | null
    hint?: string
    required?: boolean
  }>(),
  { for: undefined, error: null, hint: undefined, required: false },
)
</script>

<template>
  <div class="flex flex-col gap-1">
    <label :for="$props.for" class="text-sm font-medium text-slate-700 dark:text-slate-300">
      {{ label }}<span v-if="required" class="ml-0.5 text-red-500" aria-hidden="true">*</span>
    </label>
    <slot />
    <p v-if="error" class="text-sm text-red-600 dark:text-red-400" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-slate-500 dark:text-slate-400">{{ hint }}</p>
  </div>
</template>
