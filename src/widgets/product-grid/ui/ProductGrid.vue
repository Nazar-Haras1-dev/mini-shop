<script setup lang="ts">
import { ProductCard, type Product } from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'
import { FavoriteButton } from '@/features/toggle-favorite'

defineProps<{ products: Product[] }>()
</script>

<template>
  <TransitionGroup
    name="list"
    tag="ul"
    class="relative grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
  >
    <li v-for="product in products" :key="product.id">
      <ProductCard :product="product">
        <template #corner>
          <FavoriteButton :product-id="product.id" />
        </template>
        <template #actions>
          <AddToCartButton :product="product" size="small" block />
        </template>
      </ProductCard>
    </li>
  </TransitionGroup>
</template>
