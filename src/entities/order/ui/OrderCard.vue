<script setup lang="ts">
import { NTag } from 'naive-ui'
import { formatDateTime, formatPrice } from '@/shared/lib'
import type { Order } from '../model/types'

defineProps<{ order: Order }>()
</script>

<template>
  <article
    class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
  >
    <header class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="font-semibold">{{ order.id }}</h3>
        <p class="text-sm text-slate-500">{{ formatDateTime(order.createdAt) }}</p>
      </div>
      <NTag type="success" round>Оформлено</NTag>
    </header>

    <ul class="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
      <li v-for="item in order.items" :key="item.productId" class="flex items-center gap-3 py-2">
        <img :src="item.thumbnail" :alt="item.title" class="h-12 w-12 rounded bg-slate-100 object-contain dark:bg-slate-800" />
        <span class="flex-1 text-sm">{{ item.title }}</span>
        <span class="text-sm text-slate-500">{{ item.quantity }} × {{ formatPrice(item.price) }}</span>
      </li>
    </ul>

    <footer class="mt-3 flex flex-wrap items-end justify-between gap-2 text-sm">
      <p class="text-slate-500">
        {{ order.customer.fullName }}, {{ order.customer.city }}, {{ order.customer.address }}
      </p>
      <p class="text-base font-bold">Разом: {{ formatPrice(order.total) }}</p>
    </footer>
  </article>
</template>
