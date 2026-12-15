import { computed, ref } from 'vue'
import { defineStore } from 'pinia'


export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const ids = ref<number[]>([])

    const count = computed(() => ids.value.length)
    const has = (id: number): boolean => ids.value.includes(id)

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
