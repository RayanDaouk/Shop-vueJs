<template>
  <div class="container card">
    <h1>Products list</h1>
    <h3 v-if="error">An error has occurred</h3>
    <h3 v-else-if="loading">Loading ...</h3>
    <ul v-else>
      <li
        class="d-flex flex-row align-items-center mb-10"
        v-for="product of products"
        :key="product._id"
      >
        <span class="flex-fill product-title">{{ product.title }}</span>
        <router-link :to="{ name: 'edit', params: { productId: product._id } }">
          <button class="mr-10 btn btn-primary">Edit</button>
        </router-link>
        <button @click="tryDeleteProduct(product._id)" class="btn btn-danger">Delete</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { deleteProduct, useFetchProduct } from '@/shared/services/product.service'
const { products, loading, error } = useFetchProduct()

async function tryDeleteProduct(productId: string) {
  await deleteProduct(productId)
  products.value = products.value!.filter((product) => product._id != productId)
}
</script>

<style lang="scss" scoped>
.container {
  width: 100%;
  overflow-y: scroll;
}
.product-title {
  display: flex;
  align-items: center;
}
ul {
  padding-left: 0;
}
li {
  border: var(--border);
  padding: 5px;
}
</style>
