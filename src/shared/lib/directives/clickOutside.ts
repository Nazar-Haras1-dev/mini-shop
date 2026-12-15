import type { Directive } from 'vue'

type Handler = (event: MouseEvent | TouchEvent) => void

interface ClickOutsideEl extends HTMLElement {
  __handler?: Handler
  __listener?: (event: MouseEvent | TouchEvent) => void
}

/**
 * v-click-outside="handler" — викликає handler при кліку поза елементом.
 */
export const vClickOutside: Directive<ClickOutsideEl, Handler> = {
  mounted(el, binding) {
    el.__handler = binding.value
    el.__listener = (event) => {
      if (!el.contains(event.target as Node)) el.__handler?.(event)
    }
    document.addEventListener('click', el.__listener)
    document.addEventListener('touchstart', el.__listener)
  },
  updated(el, binding) {
    el.__handler = binding.value
  },
  unmounted(el) {
    if (el.__listener) {
      document.removeEventListener('click', el.__listener)
      document.removeEventListener('touchstart', el.__listener)
    }
    delete el.__handler
    delete el.__listener
  },
}
