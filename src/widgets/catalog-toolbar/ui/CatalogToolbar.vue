<script setup lang="ts">
import { NButton } from 'naive-ui'
import type { Category } from '@/entities/category'
import { CategoryFilter } from '@/features/filter-by-category'
import { SearchInput } from '@/features/search-products'
import { SortSelect, type SortKey } from '@/features/sort-products'

defineProps<{
  categories: Category[]
  categoriesLoading?: boolean
  /** Є активні фільтри — показуємо кнопку скидання */
  dirty?: boolean
}>()

const emit = defineEmits<{ reset: [] }>()

const search = defineModel<string>('search', { default: '' })
const category = defineModel<string>('category', { default: '' })
const sort = defineModel<SortKey>('sort', { default: 'default' })
</script>

<template>
  <section class="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]" aria-label="Пошук та фільтри">
    <SearchInput v-model="search" />
    <CategoryFilter v-model="category" :categories="categories" :loading="categoriesLoading" />
    <SortSelect v-model="sort" />
    <NButton :disabled="!dirty" @click="emit('reset')">Скинути</NButton>
  </section>
</template>
