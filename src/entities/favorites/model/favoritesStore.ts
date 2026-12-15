import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

/**
 * Client/UI state: обрані товари.
 * Зберігаємо лише id — самі товари належать серверу (server state) і завантажуються через Repository.
 */
export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const ids = ref<number[]>([])

    const count = computed(() => ids.value.length)
    const has = (id: number): boolean => ids.value.includes(id)

    /** Повертає true, якщо товар додано в обране, false — якщо прибрано. */
    function toggle(id: number): boolean {
      if (has(id)) {
        ids.value = ids.value.filter((x) => x !== id)
        return false
      }
      ids.value.push(id)
      return true
    }

    function clear() {
      ids.value = []
    }

    return { ids, count, has, toggle, clear }
  },
  { persist: true },
)
