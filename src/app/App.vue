<script setup lang="ts">
import { AppProviders } from './providers'
import { AppHeader } from '@/widgets/header'
</script>

<template>
  <AppProviders>
    <div class="flex min-h-screen flex-col">
      <AppHeader />
      <main class="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <RouterView v-slot="{ Component, route }">
          <Transition name="page" mode="out-in">
            <!-- Каталог кешується, щоб зберегти фільтри, сторінку та скрол при поверненні з деталей -->
            <KeepAlive include="CatalogPage">
              <component :is="Component" :key="route.name === 'catalog' ? 'catalog' : route.fullPath" />
            </KeepAlive>
          </Transition>
        </RouterView>
      </main>
      <footer class="border-t border-slate-200 py-4 text-center text-sm text-slate-500 dark:border-slate-800">
        Mini Shop · дані з DummyJSON
      </footer>
    </div>
  </AppProviders>
</template>
