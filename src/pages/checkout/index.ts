import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('./ui/CheckoutPage.vue'),
    /** Guard у app/router/guards.ts не пускає сюди з порожнім кошиком */
    meta: { title: 'Оформлення', requiresCart: true },
  },
]
