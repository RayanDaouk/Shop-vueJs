<template>
  <div class="d-flex flex-column p-20 products-list scrollableDiv" ref="scrollableDiv">
    <div class="grid mb-20">
      <ShopProduct
        v-for="product in products"
        :product="product"
        :key="product._id"
        @add-product-to-cart="emit('addProductToCart', $event)"
      />
    </div>
    <div
      v-if="moreResults && products.length > 0"
      class="d-flex align-items justify-content-center"
    >
      <button @click="emit('incPage')" class="btn btn-primary">See more product</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProductInterface } from '@/interfaces'
import ShopProduct from './ShopProduct.vue'
import { onUpdated, ref } from 'vue'

const props = defineProps<{
  products: ProductInterface[]
  moreResults: Boolean
  page: number
}>()

const scrollableDiv = ref<HTMLDivElement | null>(null)

onUpdated(() => {
  if (props.page === 1) {
    scrollableDiv.value?.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }
})

const emit = defineEmits<{
  (e: 'addProductToCart', productId: string): void
  (e: 'incPage'): void
}>()
</script>

<style lang="scss" scoped>
@use '@/assets/scss/mixin.scss' as *;
.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  @include breakpoint(large) {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    grid-auto-rows: 300px;
    gap: 20px;
  }
}
.products-list {
  overflow-y: scroll;
  max-height: calc(100vh - (48px * 2));
}
</style>
