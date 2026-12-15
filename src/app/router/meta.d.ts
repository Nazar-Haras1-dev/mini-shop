import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    /** Заголовок вкладки браузера */
    title?: string
    /** Маршрут доступний лише коли в кошику є товари */
    requiresCart?: boolean
  }
}
