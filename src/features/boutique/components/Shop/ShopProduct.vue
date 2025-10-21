<template>
  <div class="product d-flex flex-column">
    <div class="product-img-container">
      <img :src="`/src/${product.img}`" :alt="`${product.title} game`" />
    </div>
    <div class="p-10 d-flex flex-column">
      <h3>{{ product.title }}</h3>
      <p class="product-descr">{{ product.descr }}</p>
    </div>
    <div class="d-flex align-items p-10">
      <span class="flex-fill">{{ product.price }}€</span>
      <button @click="emit('addProductToCart', product._id)" class="btn btn-primary">Add</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProductInterface } from '@/interfaces'

defineProps<{
  product: ProductInterface
}>()

const emit = defineEmits<{
  (e: 'addProductToCart', productId: string): void
}>()
</script>

<style lang="scss" scoped>
@use '@/assets/scss/mixin.scss' as *;

.product {
  background-color: #ffffff;
  border: var(--border);
  border-radius: var(--border-radius);
  width: 100%;
  @include breakpoint(small) {
    width: 48%;
  }
  @include breakpoint(medium) {
    width: 31%;
  }
  @include breakpoint(large) {
    width: 100%;
  }
}

.product-img-container {
  img {
    border-top-right-radius: var(--border-radius);
    border-top-left-radius: var(--border-radius);
    object-fit: cover;
    height: 104px;
    width: 100%;
  }
}

.product-descr {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
