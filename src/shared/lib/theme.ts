import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { setNotifyDark } from './notify'

/**
 * Client/UI state: обрана тема. Зберігається в localStorage (pinia-plugin-persistedstate).
 */
export const useThemeStore = defineStore(
  'theme',
  () => {
    const isDark = ref(
      typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches,
    )

    function toggle() {
      isDark.value = !isDark.value
    }

    watch(
      isDark,
      (value) => {
        document.documentElement.classList.toggle('dark', value)
        setNotifyDark(value)
      },
      { immediate: true },
    )

    return { isDark, toggle }
  },
  { persist: true },
)
