<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { NAlert, NButton, NInput, NInputNumber, NSelect } from 'naive-ui'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { humanizeSlug } from '@/shared/lib'
import { FormField } from '@/shared/ui'
import { useCategories } from '@/entities/category'
import type { Product, ProductInput } from '@/entities/product'
import { productSchema } from '../model/productSchema'

const props = defineProps<{
  /** Якщо передано — режим редагування */
  initial?: Product
  pending?: boolean
  /** Помилка останнього збереження */
  error?: string | null
}>()

const emit = defineEmits<{
  submit: [input: ProductInput]
  retry: []
  dirty: [value: boolean]
}>()

const { categories, load: loadCategories, status: categoriesStatus } = useCategories()
onMounted(() => loadCategories())

const categoryOptions = computed(() =>
  categories.value.map((c) => ({ label: c.name || humanizeSlug(c.slug), value: c.slug })),
)

const { defineField, handleSubmit, errors, meta } = useForm({
  validationSchema: toTypedSchema(productSchema),
  initialValues: {
    title: props.initial?.title ?? '',
    description: props.initial?.description ?? '',
    category: props.initial?.category ?? '',
    brand: props.initial?.brand ?? '',
    price: props.initial?.price,
    stock: props.initial?.stock,
  },
})

const [title] = defineField('title')
const [description] = defineField('description')
const [category] = defineField('category')
const [brand] = defineField('brand')
const [price] = defineField('price')
const [stock] = defineField('stock')

// NInputNumber віддає number | null; null потрапляє у zod і перетворюється на повідомлення про помилку
const setPrice = (value: number | null) => (price.value = value as number)
const setStock = (value: number | null) => (stock.value = value as number)

watch(
  () => meta.value.dirty,
  (value) => emit('dirty', value),
)

const onSubmit = handleSubmit((values) => emit('submit', values))
</script>

<template>
  <form class="flex flex-col gap-4" novalidate @submit.prevent="onSubmit">
    <NAlert v-if="error" type="error" title="Не вдалося зберегти" closable>
      {{ error }}
      <div class="mt-2">
        <NButton size="small" :loading="pending" @click="emit('retry')">Спробувати ще раз</NButton>
      </div>
    </NAlert>

    <FormField label="Назва" for="pf-title" :error="errors.title" required>
      <NInput v-model:value="title" :disabled="pending" :input-props="{ id: 'pf-title' }" />
    </FormField>

    <div class="grid gap-4 sm:grid-cols-2">
      <FormField label="Категорія" :error="errors.category" required>
        <NSelect
          v-model:value="category"
          :options="categoryOptions"
          :loading="categoriesStatus === 'loading'"
          :disabled="pending"
          filterable
          placeholder="Оберіть категорію"
        />
      </FormField>
      <FormField label="Бренд" for="pf-brand" :error="errors.brand">
        <NInput v-model:value="brand" :disabled="pending" :input-props="{ id: 'pf-brand' }" />
      </FormField>
      <FormField label="Ціна, $" for="pf-price" :error="errors.price" required>
        <NInputNumber
          :value="price ?? null"
          :disabled="pending"
          :min="0"
          :precision="2"
          :show-button="false"
          :input-props="{ id: 'pf-price' }"
          style="width: 100%"
          @update:value="setPrice"
        />
      </FormField>
      <FormField label="Кількість на складі" for="pf-stock" :error="errors.stock" required>
        <NInputNumber
          :value="stock ?? null"
          :disabled="pending"
          :min="0"
          :precision="0"
          :input-props="{ id: 'pf-stock' }"
          style="width: 100%"
          @update:value="setStock"
        />
      </FormField>
    </div>

    <FormField label="Опис" for="pf-description" :error="errors.description" required>
      <NInput
        v-model:value="description"
        type="textarea"
        :disabled="pending"
        :autosize="{ minRows: 4, maxRows: 10 }"
        :input-props="{ id: 'pf-description' }"
      />
    </FormField>

    <div class="flex gap-2">
      <NButton type="primary" attr-type="submit" :loading="pending" :disabled="pending">
        {{ initial ? 'Зберегти зміни' : 'Створити товар' }}
      </NButton>
      <slot name="actions" />
    </div>
  </form>
</template>
