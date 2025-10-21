<template>
  <div class="d-flex flex-column">
    <Shop
      @update-filter="updateFilter"
      :products="filteredProducts"
      class="shop"
      @add-product-to-cart="addProductToCart"
      :filters="state.filters"
      @inc-page="state.page++"
      :more-results="state.moreResults"
      :page="state.page"
    />
    <Cart v-if="!cartEmpty" :cart="state.cart" @remove-product-from-cart="removeProductFromCart" />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, watch, watchEffect } from 'vue'
import {
  type ProductInterface,
  type ProductCartInterface,
  type FiltersInterface,
  type FilterUpdate,
  defaultFilters,
} from '../../interfaces'
import Shop from './components/Shop/Shop.vue'
import Cart from './components/Cart/Cart.vue'
import { fetchProduct } from '@/shared/services/product.service'

const state = reactive<{
  products: ProductInterface[]
  cart: ProductCartInterface[]
  filters: FiltersInterface
  page: number
  isLoading: boolean
  moreResults: boolean
  lastFetchedFilters: string // ✅ IA: Compare filters
  filtersChanged: boolean // ✅ nouveau flag
}>({
  products: [],
  cart: [],
  filters: { ...defaultFilters },
  page: 1,
  isLoading: true,
  moreResults: true,
  lastFetchedFilters: '', // ✅ IA: Initial value
  filtersChanged: false, // ✅ nouveau flag
})

watch(
  // () => state.filters.category && state.filters.priceRange,
  () => [
    state.filters.category,
    state.filters.priceRange[0],
    state.filters.priceRange[1],
    state.filters.search,
  ],
  () => {
    state.page = 1
    state.products = []
    state.moreResults = true
    state.lastFetchedFilters = '' // Force refresh watchEffect
    state.filtersChanged = true // ✅
  },
)

// watchEffect(async () => {
//   state.isLoading = true
//   const products = await fetchProduct(state.filters, state.page)
//   if (Array.isArray(products)) {
//     state.products = state.page === 1 ? products : [...state.products, ...products]
//     if (products.length < 8) {
//       state.moreResults = false
//     } else if (products.length === 8) {
//       state.moreResults = true
//     }
//   } else {
//     state.products = state.page === 1 ? [products] : [...state.products, products]
//   }
//   state.isLoading = false
// })

watchEffect(async () => {
  // console.log('nb product:', state.products.length)
  // ✅ IA: create unique key for actual filters & page
  const currentKey = `${state.filters.category}-${state.filters.priceRange[0]}-${state.filters.priceRange[1]}-${state.page}`
  // ✅ IA: If these filters already fetched, do nothing
  if (currentKey === state.lastFetchedFilters && !state.filtersChanged) {
    return
  }

  state.lastFetchedFilters = currentKey
  state.isLoading = true

  const products = await fetchProduct(state.filters, state.page)

  if (Array.isArray(products)) {
    state.products = state.page === 1 ? products : [...state.products, ...products]
    state.moreResults = products.length >= 8
  } else {
    state.products = state.page === 1 ? [products] : [...state.products, products]
    state.moreResults = false
  }

  state.isLoading = false
})

const filteredProducts = computed(() => {
  return state.products.filter((product) => {
    if (product.title.toLowerCase().startsWith(state.filters.search.toLowerCase())) {
      return true
    } else {
      return false
    }
  })
})

function updateFilter(filterUpdate: FilterUpdate) {
  if (filterUpdate.search !== undefined) {
    state.filters.search = filterUpdate.search
  } else if (filterUpdate.priceRange) {
    state.filters.priceRange = filterUpdate.priceRange
  } else if (filterUpdate.category) {
    state.filters.category = filterUpdate.category
  } else {
    // Reset les filtres avec un nouvel objet de defaultFilters
    state.filters = { ...defaultFilters }
  }
}

function addProductToCart(productId: string): void {
  const product = state.products.find((product) => product._id === productId)
  if (product) {
    const productInCart = state.cart.find((product) => product._id === productId)
    productInCart ? productInCart.quantity++ : state.cart.push({ ...product, quantity: 1 })
  }
}

function removeProductFromCart(productId: string): void {
  const productFromCart = state.cart.find((product) => product._id === productId)
  if (productFromCart) {
    productFromCart.quantity === 1
      ? (state.cart = state.cart.filter((product) => product._id !== productId))
      : productFromCart.quantity--
  }
}

const cartEmpty = computed(() => state.cart.length === 0)
</script>

<style lang="scss" scoped>
// .boutique-container {
//   display: grid;
//   grid-template-columns: 75% 25%;
// }
.shop {
  height: calc(100vh - (48px * 2));
}
</style>
