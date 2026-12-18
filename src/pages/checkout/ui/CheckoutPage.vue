<script setup lang="ts">
import { useRouter } from 'vue-router'
import { formatPrice } from '@/shared/lib'
import { useCartStore } from '@/entities/cart'
import { CheckoutForm } from '@/features/place-order'

const router = useRouter()
const cart = useCartStore()

function onPlaced() {
  void router.push({ name: 'orders' })
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <h1 class="text-2xl font-bold">Оформлення замовлення</h1>
    <div class="grid gap-8 lg:grid-cols-[1fr_340px]">
      <section class="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900" aria-label="Дані для доставки">
        <CheckoutForm @placed="onPlaced" />
      </section>
      <aside class="h-fit rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900" aria-label="Ваше замовлення">
        <h2 class="font-semibold">Ваше замовлення</h2>
        <ul class="mt-3 divide-y divide-slate-100 text-sm dark:divide-slate-800">
          <li v-for="item in cart.items" :key="item.productId" class="flex justify-between gap-2 py-2">
            <span>{{ item.title }} × {{ item.quantity }}</span>
            <span class="whitespace-nowrap">{{ formatPrice(item.price * item.quantity) }}</span>
          </li>
        </ul>
        <p class="mt-3 flex justify-between border-t border-slate-200 pt-3 font-bold dark:border-slate-800">
          <span>Разом</span><span>{{ formatPrice(cart.subtotal) }}</span>
        </p>
      </aside>
    </div>
  </div>
</template>
