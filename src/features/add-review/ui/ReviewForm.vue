<script setup lang="ts">
import { NButton, NInput, NRate } from 'naive-ui'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { notify } from '@/shared/lib'
import { FormField } from '@/shared/ui'
import { useReviewStore } from '@/entities/review'
import { reviewSchema } from '../model/reviewSchema'

const props = defineProps<{ productId: number }>()
const emit = defineEmits<{ added: [] }>()

const reviews = useReviewStore()

const { defineField, handleSubmit, errors, resetForm, meta } = useForm({
  validationSchema: toTypedSchema(reviewSchema),
  initialValues: { author: '', rating: 0, comment: '' },
})

const [author] = defineField('author')
const [rating] = defineField('rating')
const [comment] = defineField('comment')

const onSubmit = handleSubmit((values) => {
  reviews.add({ productId: props.productId, ...values })
  notify.success('Дякуємо за відгук!')
  resetForm()
  emit('added')
})
</script>

<template>
  <form class="flex flex-col gap-4" novalidate @submit.prevent="onSubmit">
    <h3 class="text-lg font-semibold">Залишити відгук</h3>

    <FormField label="Ваше ім’я" for="review-author" :error="errors.author" required>
      <NInput v-model:value="author" :input-props="{ id: 'review-author' }" placeholder="Іван" />
    </FormField>

    <FormField label="Оцінка" :error="errors.rating" required>
      <NRate v-model:value="rating" />
    </FormField>

    <FormField label="Відгук" for="review-comment" :error="errors.comment" required>
      <NInput
        v-model:value="comment"
        type="textarea"
        :input-props="{ id: 'review-comment' }"
        :autosize="{ minRows: 3, maxRows: 6 }"
        placeholder="Поділіться враженнями про товар"
        show-count
        :maxlength="500"
      />
    </FormField>

    <div>
      <NButton type="primary" attr-type="submit" :disabled="!meta.dirty">Надіслати відгук</NButton>
    </div>
  </form>
</template>
