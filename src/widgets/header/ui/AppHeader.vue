<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { NBadge } from 'naive-ui'
import { APP_TITLE } from '@/shared/config'
import { vClickOutside } from '@/shared/lib'
import { useCartStore } from '@/entities/cart'
import { useFavoritesStore } from '@/entities/favorites'
import { ThemeToggle } from '@/features/toggle-theme'

const baseUrl = import.meta.env.BASE_URL
const route = useRoute()
const cart = useCartStore()
const favorites = useFavoritesStore()

const menuOpen = ref(false)
const closeMenu = () => (menuOpen.value = false)

// Закриваємо мобільне меню після переходу
watch(() => route.fullPath, closeMenu)

const linkClass =
  'rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
</script>

<template>
  <header
    v-click-outside="closeMenu"
    class="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90"
  >
    <div class="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
      <RouterLink to="/" class="flex items-center gap-2 text-lg font-bold text-indigo-600">
        <img :src="`${baseUrl}favicon.svg`" alt="" class="h-7 w-7" />
        {{ APP_TITLE }}
      </RouterLink>

      <nav
        class="ml-4 hidden items-center gap-1 md:flex"
        aria-label="Головна навігація"
      >
        <RouterLink to="/" :class="linkClass" active-class="" exact-active-class="!bg-indigo-50 !text-indigo-700 dark:!bg-indigo-950 dark:!text-indigo-300">Каталог</RouterLink>
        <RouterLink to="/orders" :class="linkClass" active-class="!bg-indigo-50 !text-indigo-700 dark:!bg-indigo-950 dark:!text-indigo-300">Замовлення</RouterLink>
        <RouterLink to="/products/new" :class="linkClass" active-class="!bg-indigo-50 !text-indigo-700 dark:!bg-indigo-950 dark:!text-indigo-300">Додати товар</RouterLink>
      </nav>

      <div class="ml-auto flex items-center gap-2">
        <RouterLink to="/favorites" :class="linkClass" aria-label="Обране">
          <NBadge :value="favorites.count" :max="99" :show="favorites.count > 0">
            <span class="px-1">Обране</span>
          </NBadge>
        </RouterLink>
        <RouterLink to="/cart" :class="linkClass" aria-label="Кошик">
          <NBadge :value="cart.totalCount" :max="99" :show="cart.totalCount > 0">
            <span class="px-1">Кошик</span>
          </NBadge>
        </RouterLink>
        <ThemeToggle />
        <button
          type="button"
          class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-slate-200 md:hidden dark:border-slate-700"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          aria-label="Меню"
          @click="menuOpen = !menuOpen"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <Transition name="page">
      <nav
        v-if="menuOpen"
        id="mobile-menu"
        class="flex flex-col gap-1 border-t border-slate-200 px-4 py-2 md:hidden dark:border-slate-800"
        aria-label="Мобільна навігація"
      >
        <RouterLink to="/" :class="linkClass">Каталог</RouterLink>
        <RouterLink to="/orders" :class="linkClass">Замовлення</RouterLink>
        <RouterLink to="/products/new" :class="linkClass">Додати товар</RouterLink>
      </nav>
    </Transition>
  </header>
</template>
