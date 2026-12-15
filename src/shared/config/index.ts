export const APP_TITLE = 'Mini Shop'

/** Базовий URL API. Можна перевизначити через VITE_API_URL. */
export const API_BASE_URL: string = import.meta.env.VITE_API_URL ?? 'https://dummyjson.com'

/** Кількість товарів на сторінці каталогу. */
export const PAGE_SIZE = 12

/** Затримка debounce для пошуку, мс. */
export const SEARCH_DEBOUNCE_MS = 400

/** Час життя prefetch-кешу, мс. */
export const PREFETCH_TTL_MS = 30_000
