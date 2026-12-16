import { z } from 'zod'

export const productSchema = z.object({
  title: z
    .string({ required_error: 'Вкажіть назву' })
    .trim()
    .min(3, 'Назва має містити щонайменше 3 символи')
    .max(100, 'Назва занадто довга (макс. 100 символів)'),
  description: z
    .string({ required_error: 'Вкажіть опис' })
    .trim()
    .min(10, 'Опис має містити щонайменше 10 символів')
    .max(1000, 'Опис занадто довгий (макс. 1000 символів)'),
  category: z.string({ required_error: 'Оберіть категорію' }).min(1, 'Оберіть категорію'),
  brand: z.string().trim().max(60, 'Занадто довга назва бренду'),
  price: z
    .number({ invalid_type_error: 'Вкажіть ціну', required_error: 'Вкажіть ціну' })
    .gt(0, 'Ціна має бути більшою за 0')
    .max(1_000_000, 'Занадто велика ціна'),
  stock: z
    .number({ invalid_type_error: 'Вкажіть кількість', required_error: 'Вкажіть кількість' })
    .int('Кількість має бути цілим числом')
    .min(0, 'Кількість не може бути відʼємною')
    .max(100_000, 'Занадто велика кількість'),
})
