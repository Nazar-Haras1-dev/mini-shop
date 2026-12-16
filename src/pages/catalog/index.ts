import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'catalog',
    component: () => import('./ui/CatalogPage.vue'),
    meta: { title: 'Каталог' },
  },
]
