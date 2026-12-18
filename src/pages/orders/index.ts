import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/orders',
    name: 'orders',
    component: () => import('./ui/OrdersPage.vue'),
    meta: { title: 'Замовлення' },
  },
]
