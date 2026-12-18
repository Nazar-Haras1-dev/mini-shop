<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { NButton } from 'naive-ui'
import { AsyncState } from '@/shared/ui'
import { useFavoritesStore } from '@/entities/favorites'
import { useProductsByIds } from '@/entities/product'
import { ProductGrid } from '@/widgets/product-grid'

const favorites = useFavoritesStore()
const { products, status, error, load, retry } = useProductsByIds()

onMounted(() => load([...favorites.ids]))

/** Server state (товари) фільтруємо актуальним client state (ids), тож зняття «серця» одразу прибирає картку */
const visible = computed(() => products.value.filter((p) => favorites.has(p.id)))
const isEmpty = computed(() => favorites.count === 0 || visible.value.length === 0)
</script>

<template>
  <div class="flex flex-col gap-6">
    <h1 class="text-2xl font-bold">Обране</h1>

    <AsyncState
      :status="favorites.count === 0 ? 'success' : status"
      :error="error"
      :empty="isEmpty"
      :has-data="visible.length > 0"
      @retry="retry"
    >
      <template #empty>
        <div class="flex flex-col items-center gap-3 text-center">
          <p class="text-lg font-medium">У вас ще немає обраних товарів</p>
          <RouterLink to="/"><NButton type="primary">До каталогу</NButton></RouterLink>
        </div>
      </template>
      <ProductGrid :products="visible" />
    </AsyncState>
  </div>
</template>
