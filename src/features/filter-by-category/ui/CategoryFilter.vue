<script setup lang="ts">
import { computed } from 'vue'
import { NSelect } from 'naive-ui'
import { humanizeSlug } from '@/shared/lib'
import type { Category } from '@/entities/category'

const props = defineProps<{ categories: Category[]; loading?: boolean }>()

/** '' — «усі категорії» */
const model = defineModel<string>({ default: '' })

const options = computed(() =>
  props.categories.map((c) => ({ label: c.name || humanizeSlug(c.slug), value: c.slug })),
)

function onUpdate(value: string | null) {
  model.value = value ?? ''
}
</script>

<template>
  <NSelect
    :value="model || null"
    :options="options"
    :loading="loading"
    clearable
    filterable
    placeholder="Усі категорії"
    aria-label="Категорія"
    @update:value="onUpdate"
  />
</template>
