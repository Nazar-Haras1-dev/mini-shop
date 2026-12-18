import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/favorites',
    name: 'favorites',
    component: () => import('./ui/FavoritesPage.vue'),
    meta: { title: 'Обране' },
  },
]
