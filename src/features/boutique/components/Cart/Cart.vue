<template>
  <div class="cart-container">
    <Transition mode="out-in">
      <div v-if="!state.open" @click="state.open = !state.open" class="btn-cart">
        <span class="icon cart"></span>
        <span class="counter">{{ cart.length }}</span>
      </div>
      <div v-else class="p-20 d-flex flex-column card ml-20 cart">
        <h2 class="mb-10">Cart</h2>
        <CartProductList
          class="flex-fill"
          :cart="cart"
          @remove-product-from-cart="emit('removeProductFromCart', $event)"
        />
        <button class="btn btn-success">Order - {{ totalPrice }}€</button>
        <Teleport to="body">
          <div v-if="state.open" @click="state.open = false" class="calc"></div>
        </Teleport>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import type { ProductCartInterface } from '@/interfaces'
import CartProductList from './CartProductList.vue'
import { computed, reactive } from 'vue'

const state = reactive<{
  open: boolean
}>({
  open: false,
})

const props = defineProps<{
  cart: ProductCartInterface[]
}>()

const emit = defineEmits<{
  (e: 'removeProductFromCart', productId: string): void
}>()

const totalPrice = computed(() => {
  return props.cart.reduce((accumulator, product) => {
    return accumulator + product.price * product.quantity
  }, 0)
})
</script>

<style lang="scss" scoped>
.btn-success {
  margin-top: 20px;
}

.cart-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1;
}

.btn-cart {
  $icon-size: 25px;
  display: flex;
  border-radius: 100%;
  align-items: center;
  justify-content: center;
  background-color: var(--primary-1);
  width: calc($icon-size + 12px);
  height: calc($icon-size + 12px);
  cursor: pointer;
  transition: background-color 0.3s ease;
  &:hover {
    background-color: var(--primary-2);
  }
  .cart {
    &:before {
      width: $icon-size;
      height: $icon-size;
      mask-size: $icon-size;
      -webkit-mask-size: $icon-size;
      mask-image: url('../../../../assets/svg/cart.svg');
      -webkit-mask-image: url('../../../../assets/svg/cart.svg');
      background-color: white;
    }
  }
}

.counter {
  background-color: var(--danger-1);
  color: #fff;
  border-radius: 100%;
  width: 15px;
  height: 15px;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 0;
  top: -4px;
}

.cart {
  max-height: 80vh;
}

// Animation:
.v-leave-to,
.v-enter-from {
  transform: translateY(10px);
  opacity: 0;
}
.v-leave-active,
.v-enter-active {
  transition: all 0.2s;
}
</style>
