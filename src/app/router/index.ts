import { createRouter, createWebHashHistory } from 'vue-router'
import { routes } from './routes'
import { setupGuards } from './guards'

/**
 * Hash-history: прямі посилання на вкладені маршрути працюють на GitHub Pages
 * без налаштування серверних rewrites.
 */
export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: (_to, _from, savedPosition) => savedPosition ?? { top: 0 },
})

setupGuards(router)
