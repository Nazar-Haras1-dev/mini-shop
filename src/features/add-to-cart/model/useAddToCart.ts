import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { notify } from '@/shared/lib'
import { useCartStore } from '@/entities/cart'
import type { Product } from '@/entities/product'

/** Логіка додавання товару в кошик з урахуванням залишку на складі. */
export function useAddToCart(product: MaybeRefOrGetter<Product>) {
  const cart = useCartStore()

  const inCart = computed(() => cart.quantityOf(toValue(product).id))
  const outOfStock = computed(() => toValue(product).stock < 1)
  const limitReached = computed(() => !outOfStock.value && inCart.value >= toValue(product).stock)
  const canAdd = computed(() => !outOfStock.value && !limitReached.value)

  function add(quantity = 1) {
    const p = toValue(product)
    const added = cart.add(
      { productId: p.id, title: p.title, thumbnail: p.thumbnail, price: p.finalPrice, stock: p.stock },
      quantity,
    )
    if (added) notify.success(`«${p.title}» додано в кошик`)
    else notify.warning('Більше немає в наявності')
  }

  return { inCart, outOfStock, limitReached, canAdd, add }
}
