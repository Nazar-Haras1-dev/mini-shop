export type {
  Product,
  ProductAvailability,
  ProductInput,
  ProductListParams,
  ProductPage,
  ProductReview,
  ProductSortField,
  SortOrder,
} from './model/types'
export { productRepository } from './api/productRepository'
export { useProducts } from './model/useProducts'
export { useProduct } from './model/useProduct'
export { useProductsByIds } from './model/useProductsByIds'
export { default as ProductCard } from './ui/ProductCard.vue'
export { default as StockBadge } from './ui/StockBadge.vue'
