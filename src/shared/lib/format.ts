const priceFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})
const dateTimeFormatter = new Intl.DateTimeFormat('uk-UA', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

export const formatPrice = (value: number): string => priceFormatter.format(value)
export const formatDate = (iso: string): string => dateFormatter.format(new Date(iso))
export const formatDateTime = (iso: string): string => dateTimeFormatter.format(new Date(iso))

export const roundMoney = (value: number): number => Math.round(value * 100) / 100

/** "home-decoration" → "Home decoration" */
export function humanizeSlug(slug: string): string {
  const text = slug.replace(/-/g, ' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}
