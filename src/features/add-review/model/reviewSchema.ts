import { z } from 'zod'

export const reviewSchema = z.object({
  author: z
    .string({ required_error: 'Вкажіть ім’я' })
    .trim()
    .min(2, 'Ім’я має містити щонайменше 2 символи')
    .max(40, 'Ім’я занадто довге (макс. 40 символів)'),
  rating: z
    .number({ invalid_type_error: 'Оберіть оцінку' })
    .min(1, 'Оберіть оцінку від 1 до 5')
    .max(5),
  comment: z
    .string({ required_error: 'Напишіть відгук' })
    .trim()
    .min(10, 'Відгук має містити щонайменше 10 символів')
    .max(500, 'Відгук занадто довгий (макс. 500 символів)'),
})

export type ReviewFormValues = z.infer<typeof reviewSchema>
