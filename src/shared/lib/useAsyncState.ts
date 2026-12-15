import { computed, onScopeDispose, ref, shallowRef } from 'vue'
import { isAbortError } from '@/shared/api'

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error'

/**
 * Інкапсулює стан асинхронного запиту: data / status / error,
 * скасування застарілих запитів (race condition) та повторну спробу.
 */
export function useAsyncState<TArgs extends unknown[], TData>(
  fetcher: (signal: AbortSignal, ...args: TArgs) => Promise<TData>,
) {
  const data = shallowRef<TData | null>(null)
  const status = ref<AsyncStatus>('idle')
  const error = ref<string | null>(null)

  let controller: AbortController | null = null
  let lastArgs: TArgs | null = null

  const isLoading = computed(() => status.value === 'loading')

  async function execute(...args: TArgs): Promise<TData | null> {
    controller?.abort()
    const current = new AbortController()
    controller = current
    lastArgs = args
    status.value = 'loading'
    error.value = null

    try {
      const result = await fetcher(current.signal, ...args)
      if (controller !== current) return null
      data.value = result
      status.value = 'success'
      return result
    } catch (e) {
      if (isAbortError(e) || controller !== current) return null
      error.value = e instanceof Error ? e.message : 'Сталася невідома помилка'
      status.value = 'error'
      return null
    }
  }

  /** Повторити останній запит з тими самими аргументами. */
  function retry(): Promise<TData | null> {
    return lastArgs ? execute(...lastArgs) : Promise.resolve(null)
  }

  function cancel() {
    controller?.abort()
    controller = null
  }

  onScopeDispose(cancel)

  return { data, status, error, isLoading, execute, retry, cancel }
}
