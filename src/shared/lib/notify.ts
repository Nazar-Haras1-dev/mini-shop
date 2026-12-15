import { computed, ref } from 'vue'
import { createDiscreteApi, darkTheme } from 'naive-ui'

const isDark = ref(false)

const { message, dialog } = createDiscreteApi(['message', 'dialog'], {
  configProviderProps: computed(() => ({ theme: isDark.value ? darkTheme : undefined })),
})

/** Синхронізує тему toast-повідомлень із темою застосунку. */
export function setNotifyDark(value: boolean): void {
  isDark.value = value
}

/** Toast-повідомлення (замість alert). */
export const notify = {
  success: (text: string) => message.success(text, { duration: 3000 }),
  error: (text: string) => message.error(text, { duration: 5000, closable: true }),
  info: (text: string) => message.info(text, { duration: 3000 }),
  warning: (text: string) => message.warning(text, { duration: 4000 }),
}

export interface ConfirmOptions {
  title: string
  content: string
  positiveText?: string
  negativeText?: string
}

/** Діалог підтвердження, що повертає Promise<boolean>. */
export function confirmAction(options: ConfirmOptions): Promise<boolean> {
  return new Promise((resolve) => {
    dialog.warning({
      title: options.title,
      content: options.content,
      positiveText: options.positiveText ?? 'Підтвердити',
      negativeText: options.negativeText ?? 'Скасувати',
      maskClosable: false,
      closable: false,
      onPositiveClick: () => resolve(true),
      onNegativeClick: () => resolve(false),
      onClose: () => resolve(false),
    })
  })
}
