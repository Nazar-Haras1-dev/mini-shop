import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/products/:id(\\d+)',
    name: 'product-details',
    component: () => import('./ui/ProductDetailsPage.vue'),
    meta: { title: 'Товар' },
  },
]
