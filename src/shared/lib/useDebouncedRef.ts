import { onScopeDispose, ref, watch, type Ref } from 'vue'

/** Повертає ref, який оновлюється зі значенням source із затримкою `delay` мс. */
export function useDebouncedRef<T>(source: Ref<T>, delay: number): Readonly<Ref<T>> {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })

  onScopeDispose(() => clearTimeout(timer))

  return debounced
}
