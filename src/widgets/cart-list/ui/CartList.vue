<script setup lang="ts">
import { ref } from 'vue'
import { NButton } from 'naive-ui'
import { formatPrice, notify } from '@/shared/lib'
import { ConfirmDialog, PriceTag, QuantityStepper } from '@/shared/ui'
import { useCartStore } from '@/entities/cart'

const cart = useCartStore()
const clearOpen = ref(false)

function confirmClear() {
  cart.clear()
  clearOpen.value = false
  notify.info('Кошик очищено')
}
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_320px]">
    <TransitionGroup name="list" tag="ul" class="relative flex flex-col gap-3">
      <li
        v-for="item in cart.items"
        :key="item.productId"
        class="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
      >
        <img
          :src="item.thumbnail"
          :alt="item.title"
          class="h-20 w-20 rounded-lg bg-slate-100 object-contain dark:bg-slate-800"
        />
        <div class="min-w-40 flex-1">
          <RouterLink
            :to="{ name: 'product-details', params: { id: item.productId } }"
            class="font-semibold hover:text-indigo-600"
          >
            {{ item.title }}
          </RouterLink>
          <PriceTag :price="item.price" />
        </div>
        <QuantityStepper
          :model-value="item.quantity"
          :max="item.stock"
          @update:model-value="cart.setQuantity(item.productId, $event)"
        />
        <p class="w-24 text-right font-semibold">{{ formatPrice(item.price * item.quantity) }}</p>
        <NButton quaternary type="error" size="small" @click="cart.remove(item.productId)">
          Видалити
        </NButton>
      </li>
    </TransitionGroup>

    <aside
      class="h-fit rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      aria-label="Підсумок замовлення"
    >
      <h2 class="text-lg font-semibold">Підсумок</h2>
      <dl class="mt-4 space-y-2 text-sm">
        <div class="flex justify-between">
          <dt>Товарів</dt>
          <dd>{{ cart.totalCount }}</dd>
        </div>
        <div class="flex justify-between border-t border-slate-200 pt-2 text-base font-bold dark:border-slate-800">
          <dt>Разом</dt>
          <dd>{{ formatPrice(cart.subtotal) }}</dd>
        </div>
      </dl>
      <RouterLink to="/checkout" class="mt-4 block">
        <NButton type="primary" size="large" block>Оформити замовлення</NButton>
      </RouterLink>
      <NButton class="mt-2" quaternary block @click="clearOpen = true">Очистити кошик</NButton>
    </aside>

    <ConfirmDialog
      :show="clearOpen"
      title="Очистити кошик?"
      confirm-text="Очистити"
      @confirm="confirmClear"
      @cancel="clearOpen = false"
    >
      Усі товари буде видалено з кошика.
    </ConfirmDialog>
  </div>
</template>
