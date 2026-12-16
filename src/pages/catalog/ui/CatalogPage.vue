<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { NButton, NPagination } from 'naive-ui'
import { PAGE_SIZE, SEARCH_DEBOUNCE_MS } from '@/shared/config'
import { useDebouncedRef } from '@/shared/lib'
import { AsyncState } from '@/shared/ui'
import { useCategories } from '@/entities/category'
import { useProducts } from '@/entities/product'
import { sortKeyToParams } from '@/features/sort-products'
import { CatalogToolbar } from '@/widgets/catalog-toolbar'
import { ProductGrid } from '@/widgets/product-grid'
import { useCatalogQuery } from '../model/useCatalogQuery'

// Ім’я потрібне для <KeepAlive include="CatalogPage">
defineOptions({ name: 'CatalogPage' })

const route = useRoute()
const { query, update, reset, isDirty } = useCatalogQuery()
const { products, total, status, error, load, retry } = useProducts()
const { categories, status: categoriesStatus, load: loadCategories } = useCategories()

// ---- Пошук: локальне значення поля → debounce → route.query ----
const search = ref(query.value.q)
const debouncedSearch = useDebouncedRef(search, SEARCH_DEBOUNCE_MS)

watch(debouncedSearch, (value) => {
  const q = value.trim()
  if (q !== query.value.q) update({ q, page: 1 })
})
// Кнопки «Назад/Вперед» та скидання змінюють query → синхронізуємо поле
watch(
  () => query.value.q,
  (q) => {
    if (q !== search.value.trim()) search.value = q
  },
)

const category = computed({
  get: () => query.value.category,
  set: (category) => update({ category, page: 1 }),
})
const sort = computed({
  get: () => query.value.sort,
  set: (sort) => update({ sort, page: 1 }),
})

// ---- Завантаження даних при зміні query ----
let loadedKey = ''

function fetchProducts() {
  const { q, category, sort, page } = query.value
  loadedKey = JSON.stringify(query.value)
  void load({
    q: q || undefined,
    category: category || undefined,
    ...sortKeyToParams(sort),
    page,
    limit: PAGE_SIZE,
  })
}

watch(
  () => JSON.stringify(query.value),
  (key) => {
    // Сторінка в <KeepAlive>: поки відкрита інша сторінка, query каталогу не стосується нас
    if (route.name !== 'catalog' || key === loadedKey) return
    fetchProducts()
  },
)

onMounted(() => {
  fetchProducts()
  void loadCategories()
})

const pageCount = computed(() => Math.max(1, Math.ceil(total.value / PAGE_SIZE)))
</script>

<template>
  <div class="flex flex-col gap-6">
    <header>
      <h1 class="text-2xl font-bold">Каталог товарів</h1>
      <p v-if="status === 'success'" class="mt-1 text-sm text-slate-500" aria-live="polite">
        Знайдено: {{ total }}
      </p>
    </header>

    <CatalogToolbar
      v-model:search="search"
      v-model:category="category"
      v-model:sort="sort"
      :categories="categories"
      :categories-loading="categoriesStatus === 'loading'"
      :dirty="isDirty"
      @reset="reset"
    />

    <AsyncState
      :status="status"
      :error="error"
      :empty="products.length === 0"
      :has-data="products.length > 0"
      @retry="retry"
    >
      <template #empty>
        <div class="flex flex-col items-center gap-3 text-center">
          <p class="text-lg font-medium">Нічого не знайдено</p>
          <p class="text-slate-500">Спробуйте змінити пошуковий запит або фільтри.</p>
          <NButton v-if="isDirty" @click="reset">Скинути фільтри</NButton>
        </div>
      </template>

      <ProductGrid :products="products" />

      <div v-if="pageCount > 1" class="mt-8 flex justify-center">
        <NPagination
          :page="query.page"
          :page-count="pageCount"
          :page-slot="5"
          @update:page="(page: number) => update({ page })"
        />
      </div>
    </AsyncState>
  </div>
</template>
