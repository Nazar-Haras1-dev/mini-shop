<script setup lang="ts">
import { NAlert, NButton, NInput } from 'naive-ui'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { FormField } from '@/shared/ui'
import { checkoutSchema } from '../model/checkoutSchema'
import { usePlaceOrder } from '../model/usePlaceOrder'

const emit = defineEmits<{ placed: [orderId: string] }>()

const { pending, error, place, retry } = usePlaceOrder()

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: toTypedSchema(checkoutSchema),
  initialValues: { fullName: '', email: '', phone: '', city: '', address: '', comment: '' },
})

const [fullName] = defineField('fullName')
const [email] = defineField('email')
const [phone] = defineField('phone')
const [city] = defineField('city')
const [address] = defineField('address')
const [comment] = defineField('comment')

async function finish(order: Awaited<ReturnType<typeof place>>) {
  if (order) emit('placed', order.id)
}

const onSubmit = handleSubmit(async (values) => finish(await place(values)))
</script>

<template>
  <form class="flex flex-col gap-4" novalidate @submit.prevent="onSubmit">
    <NAlert v-if="error" type="error" title="Не вдалося оформити замовлення" closable>
      {{ error }}
      <div class="mt-2">
        <NButton size="small" :loading="pending" @click="async () => finish(await retry())">
          Спробувати ще раз
        </NButton>
      </div>
    </NAlert>

    <div class="grid gap-4 sm:grid-cols-2">
      <FormField label="ПІБ" for="co-name" :error="errors.fullName" required>
        <NInput v-model:value="fullName" :disabled="pending" :input-props="{ id: 'co-name', autocomplete: 'name' }" />
      </FormField>
      <FormField label="Email" for="co-email" :error="errors.email" required>
        <NInput v-model:value="email" :disabled="pending" :input-props="{ id: 'co-email', type: 'email', autocomplete: 'email' }" />
      </FormField>
      <FormField label="Телефон" for="co-phone" :error="errors.phone" required>
        <NInput v-model:value="phone" :disabled="pending" placeholder="+380 50 123 45 67" :input-props="{ id: 'co-phone', type: 'tel', autocomplete: 'tel' }" />
      </FormField>
      <FormField label="Місто" for="co-city" :error="errors.city" required>
        <NInput v-model:value="city" :disabled="pending" :input-props="{ id: 'co-city', autocomplete: 'address-level2' }" />
      </FormField>
    </div>

    <FormField label="Адреса доставки" for="co-address" :error="errors.address" required>
      <NInput v-model:value="address" :disabled="pending" :input-props="{ id: 'co-address', autocomplete: 'street-address' }" />
    </FormField>

    <FormField label="Коментар до замовлення" for="co-comment" :error="errors.comment">
      <NInput
        v-model:value="comment"
        type="textarea"
        :disabled="pending"
        :autosize="{ minRows: 2, maxRows: 5 }"
        :input-props="{ id: 'co-comment' }"
      />
    </FormField>

    <div>
      <NButton type="primary" size="large" attr-type="submit" :loading="pending" :disabled="pending">
        Підтвердити замовлення
      </NButton>
    </div>
  </form>
</template>
