<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { NButton, NRate, NTag } from 'naive-ui'
import { humanizeSlug } from '@/shared/lib'
import { AsyncState, PriceTag } from '@/shared/ui'
import { StockBadge, useProduct } from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'
import { DeleteProductButton } from '@/features/manage-product'
import { FavoriteButton } from '@/features/toggle-favorite'
import { ProductReviews } from '@/widgets/product-reviews'

const route = useRoute()
const router = useRouter()
const { product, status, error, load, retry } = useProduct()

const productId = computed(() => Number(route.params.id))
const activeImage = ref(0)

watch(
  productId,
  (id) => {
    activeImage.value = 0
    if (Number.isInteger(id) && id > 0) void load(id)
  },
  { immediate: true },
)

const mainImage = computed(() => product.value?.images[activeImage.value] ?? product.value?.thumbnail)

function onDeleted() {
  void router.push({ name: 'catalog' })
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <nav aria-label="Навігація" class="text-sm">
      <RouterLink to="/" class="text-indigo-600 hover:underline">← До каталогу</RouterLink>
    </nav>

    <AsyncState :status="status" :error="error" :has-data="!!product" @retry="retry">
      <article v-if="product" class="flex flex-col gap-10">
        <div class="grid gap-8 md:grid-cols-2">
          <div>
            <div class="flex aspect-square items-center justify-center rounded-2xl bg-white p-6 dark:bg-slate-900">
              <img :src="mainImage" :alt="product.title" class="max-h-full max-w-full object-contain" />
            </div>
            <ul v-if="product.images.length > 1" class="mt-3 flex gap-2 overflow-x-auto" aria-label="Галерея">
              <li v-for="(image, index) in product.images" :key="image">
                <button
                  type="button"
                  class="h-16 w-16 cursor-pointer overflow-hidden rounded-lg border-2 bg-white dark:bg-slate-900"
                  :class="index === activeImage ? 'border-indigo-500' : 'border-transparent'"
                  :aria-label="`Фото ${index + 1}`"
                  :aria-current="index === activeImage"
                  @click="activeImage = index"
                >
                  <img :src="image" alt="" class="h-full w-full object-contain" />
                </button>
              </li>
            </ul>
          </div>

          <div class="flex flex-col gap-4">
            <div>
              <RouterLink
                :to="{ name: 'catalog', query: { category: product.category } }"
                class="text-xs uppercase tracking-wide text-indigo-600 hover:underline"
              >
                {{ humanizeSlug(product.category) }}
              </RouterLink>
              <h1 class="mt-1 text-3xl font-bold">{{ product.title }}</h1>
              <p v-if="product.brand" class="text-slate-500">Бренд: {{ product.brand }}</p>
            </div>

            <div class="flex items-center gap-2">
              <NRate readonly allow-half :value="product.rating" />
              <span class="text-sm text-slate-500">{{ product.rating.toFixed(1) }} · {{ product.reviews.length }} відгуків</span>
            </div>

            <PriceTag
              size="lg"
              :price="product.finalPrice"
              :old-price="product.discountPercentage >= 1 ? product.price : undefined"
            />
            <StockBadge :availability="product.availability" :stock="product.stock" />

            <p class="text-slate-700 dark:text-slate-300">{{ product.description }}</p>

            <div v-if="product.tags.length" class="flex flex-wrap gap-2">
              <NTag v-for="tag in product.tags" :key="tag" size="small" round>{{ tag }}</NTag>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <AddToCartButton :product="product" size="large" />
              <FavoriteButton :product-id="product.id" variant="full" />
            </div>

            <dl class="grid gap-1 text-sm text-slate-600 dark:text-slate-400">
              <div v-if="product.shippingInformation"><dt class="inline font-medium">Доставка: </dt><dd class="inline">{{ product.shippingInformation }}</dd></div>
              <div v-if="product.warrantyInformation"><dt class="inline font-medium">Гарантія: </dt><dd class="inline">{{ product.warrantyInformation }}</dd></div>
              <div v-if="product.returnPolicy"><dt class="inline font-medium">Повернення: </dt><dd class="inline">{{ product.returnPolicy }}</dd></div>
            </dl>

            <div class="flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <RouterLink :to="{ name: 'product-edit', params: { id: product.id } }">
                <NButton secondary>Редагувати</NButton>
              </RouterLink>
              <DeleteProductButton :product-id="product.id" :title="product.title" @deleted="onDeleted" />
            </div>
          </div>
        </div>

        <ProductReviews :product-id="product.id" :server-reviews="product.reviews" />
      </article>
    </AsyncState>
  </div>
</template>
