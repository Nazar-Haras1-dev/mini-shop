import type { Router } from 'vue-router'
import { APP_TITLE } from '@/shared/config'

export function setupGuards(router: Router) {
  // meta.title — заголовок вкладки
  router.afterEach((to) => {
    document.title = to.meta.title ? `${to.meta.title} · ${APP_TITLE}` : APP_TITLE
  })
}
