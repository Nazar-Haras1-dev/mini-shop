<script setup lang="ts">
import { NInput } from 'naive-ui'

withDefaults(defineProps<{ placeholder?: string }>(), { placeholder: 'Пошук товарів…' })

const model = defineModel<string>({ default: '' })
</script>

<template>
  <div role="search" class="w-full">
    <NInput
      v-model:value="model"
      type="text"
      clearable
      :placeholder="placeholder"
      :input-props="{ 'aria-label': 'Пошук товарів', type: 'search' }"
    />
  </div>
</template>
