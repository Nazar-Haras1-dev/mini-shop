import { z } from 'zod'

export const checkoutSchema = z.object({
  fullName: z
    .string({ required_error: 'Вкажіть ПІБ' })
    .trim()
    .min(5, 'Вкажіть ім’я та прізвище (щонайменше 5 символів)')
    .refine((v) => v.split(/\s+/).length >= 2, 'Вкажіть ім’я та прізвище'),
  email: z
    .string({ required_error: 'Вкажіть email' })
    .trim()
    .min(1, 'Вкажіть email')
    .email('Невірний формат email'),
  phone: z
    .string({ required_error: 'Вкажіть телефон' })
    .trim()
    .regex(/^\+?[0-9\s()-]{10,18}$/, 'Невірний формат телефону, напр. +380 50 123 45 67'),
  city: z.string({ required_error: 'Вкажіть місто' }).trim().min(2, 'Вкажіть місто'),
  address: z
    .string({ required_error: 'Вкажіть адресу' })
    .trim()
    .min(5, 'Вкажіть адресу доставки (вулиця, будинок)'),
  comment: z.string().trim().max(300, 'Коментар занадто довгий (макс. 300 символів)'),
})

export type CheckoutFormValues = z.infer<typeof checkoutSchema>
