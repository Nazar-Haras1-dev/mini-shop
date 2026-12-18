import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/cart',
    name: 'cart',
    component: () => import('./ui/CartPage.vue'),
    meta: { title: 'Кошик' },
  },
]
