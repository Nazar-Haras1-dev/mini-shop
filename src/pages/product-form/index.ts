import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/products/new',
    name: 'product-create',
    component: () => import('./ui/ProductFormPage.vue'),
    meta: { title: 'Новий товар' },
  },
  {
    path: '/products/:id(\\d+)/edit',
    name: 'product-edit',
    component: () => import('./ui/ProductFormPage.vue'),
    meta: { title: 'Редагування товару' },
  },
]
