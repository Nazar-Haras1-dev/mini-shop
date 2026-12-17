<script setup lang="ts">
import { ref } from 'vue'
import { NButton } from 'naive-ui'
import { ConfirmDialog } from '@/shared/ui'
import { useDeleteProduct } from '../model/useDeleteProduct'

const props = defineProps<{ productId: number; title: string }>()
const emit = defineEmits<{ deleted: [] }>()

const { pending, remove } = useDeleteProduct()
const confirmOpen = ref(false)

async function onConfirm() {
  if (await remove(props.productId)) {
    confirmOpen.value = false
    emit('deleted')
  }
}
</script>

<template>
  <NButton type="error" secondary @click="confirmOpen = true">Видалити</NButton>
  <ConfirmDialog
    :show="confirmOpen"
    title="Видалити товар?"
    confirm-text="Видалити"
    :pending="pending"
    @confirm="onConfirm"
    @cancel="confirmOpen = false"
  >
    <p>
      Товар «{{ title }}» буде видалено. Демо-API (DummyJSON) не зберігає зміни, тому на сервері дані
      залишаться незмінними.
    </p>
  </ConfirmDialog>
</template>
