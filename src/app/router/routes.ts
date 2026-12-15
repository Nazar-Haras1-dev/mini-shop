import type { RouteRecordRaw } from 'vue-router'

/**
 * Кожен слайс шару `pages` експортує у своєму public API масив `routes`.
 * app-шар лише збирає їх разом — тому додавання сторінки не вимагає змін у роутері
 * (і мінімізує merge-конфлікти між учасниками команди).
 */
const modules = import.meta.glob<{ routes: RouteRecordRaw[] }>('@/pages/*/index.ts', {
  eager: true,
})

export const routes: RouteRecordRaw[] = Object.values(modules).flatMap((module) => module.routes)
