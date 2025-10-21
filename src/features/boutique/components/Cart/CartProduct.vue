<template>
  <div class="mb-10 p-10 d-flex align-items product">
    <strong class="flex-fill">{{ product.title }}</strong>
    <!-- <span class="mr-10">x 1</span> -->
    <span class="mr-10 price">{{ product.price * product.quantity }}€</span>
    <span class="mr-10 quantity">x {{ product.quantity }}</span>
    <button @click="emit('removeProductFromCart', product._id)" class="btn btn-danger">
      Delete
    </button>
  </div>
</template>

<script setup lang="ts">
import type { ProductCartInterface } from '@/interfaces'

defineProps<{
  product: ProductCartInterface
}>()

const emit = defineEmits<{
  (e: 'removeProductFromCart', productId: string): void
}>()
</script>

<style lang="scss" scoped>
.product {
  border: var(--border);
  border-radius: var(--border-radius);
  background-color: var(--gray-1);
}
.quantity {
  display: flex;
  justify-content: end;
}
.price {
  margin-left: auto;
}
</style>
