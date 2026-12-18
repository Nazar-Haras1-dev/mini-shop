import type { Router } from 'vue-router'
import { APP_TITLE } from '@/shared/config'
import { notify } from '@/shared/lib'
import { useCartStore } from '@/entities/cart'

export function setupGuards(router: Router) {
  /** meta.requiresCart — на оформлення можна потрапити лише з непорожнім кошиком */
  router.beforeEach((to) => {
    if (to.meta.requiresCart && useCartStore().items.length === 0) {
      notify.info('Кошик порожній — додайте товари перед оформленням')
      return { name: 'cart' }
    }
    return true
  })

  /** meta.title — заголовок вкладки */
  router.afterEach((to) => {
    document.title = to.meta.title ? `${to.meta.title} · ${APP_TITLE}` : APP_TITLE
  })
}
