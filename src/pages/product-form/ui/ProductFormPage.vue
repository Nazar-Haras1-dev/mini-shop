<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import { confirmAction } from '@/shared/lib'
import { AsyncState } from '@/shared/ui'
import { useProduct, type ProductInput } from '@/entities/product'
import { ProductForm, useSaveProduct } from '@/features/manage-product'

const route = useRoute()
const router = useRouter()

const editId = computed(() => (route.params.id ? Number(route.params.id) : null))
const isEdit = computed(() => editId.value !== null)

const { product, status, error, load, retry } = useProduct()
const { pending, error: saveError, save, retry: retrySave } = useSaveProduct()

watch(
  editId,
  (id) => {
    if (id !== null) void load(id)
  },
  { immediate: true },
)

// ---- Захист від втрати незбережених даних ----
const dirty = ref(false)
const saved = ref(false)

onBeforeRouteLeave(async () => {
  if (!dirty.value || saved.value) return true
  return confirmAction({
    title: 'Незбережені зміни',
    content: 'У формі є незбережені зміни. Покинути сторінку без збереження?',
    positiveText: 'Покинути',
    negativeText: 'Залишитись',
  })
})

function onBeforeUnload(event: BeforeUnloadEvent) {
  if (dirty.value && !saved.value) event.preventDefault()
}
window.addEventListener('beforeunload', onBeforeUnload)
onUnmounted(() => window.removeEventListener('beforeunload', onBeforeUnload))

async function afterSave(result: Awaited<ReturnType<typeof save>>) {
  if (!result) return
  saved.value = true
  await router.push(isEdit.value ? { name: 'product-details', params: { id: result.id } } : { name: 'catalog' })
}

const onSubmit = async (input: ProductInput) => afterSave(await save(input, editId.value ?? undefined))
const onRetry = async () => afterSave(await retrySave())
</script>

<template>
  <div class="mx-auto flex w-full max-w-2xl flex-col gap-6">
    <h1 class="text-2xl font-bold">{{ isEdit ? 'Редагування товару' : 'Новий товар' }}</h1>
    <p class="text-sm text-slate-500">
      Демо-API (DummyJSON) приймає запити створення/редагування, але не зберігає їх на сервері.
    </p>

    <section class="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <AsyncState v-if="isEdit" :status="status" :error="error" :has-data="!!product" @retry="retry">
        <ProductForm
          v-if="product"
          :initial="product"
          :pending="pending"
          :error="saveError"
          @submit="onSubmit"
          @retry="onRetry"
          @dirty="dirty = $event"
        />
      </AsyncState>
      <ProductForm
        v-else
        :pending="pending"
        :error="saveError"
        @submit="onSubmit"
        @retry="onRetry"
        @dirty="dirty = $event"
      />
    </section>
  </div>
</template>
