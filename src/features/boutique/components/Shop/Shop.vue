<template>
  <div class="d-flex flex-row filters-container">
    <Transition>
      <ShopFilters
        v-if="state.open"
        :filters="filters"
        :nb-of-products="products.length"
        @update-filter="emit('updateFilter', $event)"
        class="shop-filter"
      />
    </Transition>
    <Teleport to="body">
      <div @click="state.open = false" v-if="state.open && state.isMobile" class="calc"></div>
    </Teleport>
    <div class="d-flex flex-column">
      <div class="hide-md p-20 d-flex justify-content-center">
        <button
          @click="state.open = !state.open"
          class="btn-filter btn btn-primary d-flex justify-content align-items-center"
        >
          <span class="d-flex align-items-center mr-10">Filters</span
          ><span class="icon filter"></span>
        </button>
      </div>
      <ShopProductList
        class="flex-fill"
        :products="products"
        @add-product-to-cart="emit('addProductToCart', $event)"
        @inc-page="emit('incPage')"
        :more-results="moreResults"
        :page="page"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FiltersInterface, FilterUpdate, ProductInterface } from '@/interfaces'
import ShopProductList from './ShopProductList.vue'
import ShopFilters from './ShopFilters.vue'
import { reactive } from 'vue'

const state = reactive<{
  open: boolean
  isMobile: boolean
}>({
  open: !matchMedia('(max-width: 768px)').matches,
  isMobile: matchMedia('(max-width: 768px)').matches,
})

defineProps<{
  products: ProductInterface[]
  filters: FiltersInterface
  moreResults: Boolean
  page: number
}>()

const emit = defineEmits<{
  (e: 'addProductToCart', productId: string): void
  (e: 'updateFilter', updateFilter: FilterUpdate): void
  (e: 'incPage'): void
}>()
</script>

<style lang="scss" scoped>
@use '@/assets/scss/mixin.scss' as *;

.filters-container {
  position: relative;
}
.shop-filter {
  position: fixed;
  left: 0;
  top: 48px;
  @include breakpoint(medium) {
    top: 0;
    position: relative;
    flex: 0 0 200px;
  }
}

.filter {
  $icon-size: 18px;
  &:before {
    width: $icon-size;
    height: $icon-size;
    mask-size: $icon-size;
    -webkit-mask-size: $icon-size;
    mask-image: url('../../../../assets/svg/filter.svg');
    -webkit-mask-image: url('../../../../assets/svg/filter.svg');
    background-color: white;
  }
}

.btn-filter {
  width: 100%;
  justify-content: center;
  span:first-child {
    align-items: center;
  }
}

// Animation:
.v-leave-to,
.v-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}
.v-leave-active,
.v-enter-active {
  transition: all 0.2s;
}
</style>
