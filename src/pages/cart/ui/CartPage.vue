<script setup lang="ts">
import { NButton, NResult } from 'naive-ui'
import { useCartStore } from '@/entities/cart'
import { CartList } from '@/widgets/cart-list'

const cart = useCartStore()
</script>

<template>
  <div class="flex flex-col gap-6">
    <h1 class="text-2xl font-bold">Кошик</h1>

    <CartList v-if="cart.items.length > 0" />

    <NResult v-else status="info" title="Кошик порожній" description="Додайте товари з каталогу, щоб оформити замовлення.">
      <template #footer>
        <RouterLink to="/"><NButton type="primary">Перейти до каталогу</NButton></RouterLink>
      </template>
    </NResult>
  </div>
</template>
