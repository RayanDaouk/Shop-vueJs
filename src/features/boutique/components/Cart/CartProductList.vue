<template>
  <div class="d-flex flex-column products-list">
    <CartProduct
      v-for="product in cart"
      :key="product._id"
      :product="product"
      @remove-product-from-cart="emit('removeProductFromCart', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import type { ProductCartInterface } from '@/interfaces'
import CartProduct from './CartProduct.vue'

defineProps<{
  cart: ProductCartInterface[]
}>()

const emit = defineEmits<{
  (e: 'removeProductFromCart', productId: string): void
}>()
</script>

<style lang="scss" scoped>
.products-list {
  overflow-y: scroll;
}
</style>
