<script setup lang="ts">
import { NButton, NResult } from 'naive-ui'
import { OrderCard, useOrderStore } from '@/entities/order'

const orderStore = useOrderStore()
</script>

<template>
  <div class="flex flex-col gap-6">
    <h1 class="text-2xl font-bold">Мої замовлення</h1>

    <TransitionGroup v-if="orderStore.orders.length > 0" name="list" tag="ul" class="relative flex flex-col gap-4">
      <li v-for="order in orderStore.orders" :key="order.id">
        <OrderCard :order="order" />
      </li>
    </TransitionGroup>

    <NResult v-else status="404" title="Замовлень ще немає" description="Після оформлення вони з’являться тут.">
      <template #footer>
        <RouterLink to="/"><NButton type="primary">До каталогу</NButton></RouterLink>
      </template>
    </NResult>
  </div>
</template>
