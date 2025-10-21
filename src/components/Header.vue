<template>
  <header class="px-10 d-flex flex-row align-items-center">
    <a href="#" class="d-flex flew-row align-items-center mr-20">
      <span class="icon logo">
        <!-- <img src="" /> -->
      </span>
    </a>

    <div class="nav-container d-flex justify-content-center align-items">
      <ul class="d-flex flex-row flex-fill hide-xs">
        <li class="mr-10">
          <router-link to="/boutique">Shop</router-link>
        </li>
        <li>
          <router-link to="/admin">Admin</router-link>
        </li>
      </ul>
      <ul class="d-flex flex-row hide-xs">
        <li class="mr-10">
          <a href="#">Registration</a>
        </li>
        <li>
          <a href="#">connection</a>
        </li>
      </ul>
      <div class="menu-mobile-container">
        <span @click="state.open = !state.open" class="icon burger hide-md"></span>
        <Transition>
          <ul @click="state.open = false" v-if="state.open" class="menu-mobile">
            <li class="mr-10">
              <router-link to="/boutique">Shop</router-link>
            </li>
            <li>
              <router-link to="/admin">Admin</router-link>
            </li>
            <li class="mr-10">
              <a href="#">Registration</a>
            </li>
            <li>
              <a href="#">connection</a>
            </li>
          </ul>
        </Transition>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { Page } from '@/interfaces'
import { reactive } from 'vue'

const state = reactive<{
  open: boolean
}>({
  open: false,
})

// defineProps<{
//   page: Page
// }>()

// const emit = defineEmits<{
//   (e: 'navigate', page: Page): void
// }>()
</script>

<style lang="scss" scoped>
@use '@/assets/scss/mixin.scss' as *;
header {
  background-color: var(--primary-1);
}
a {
  color: var(--text-primary-color);
}

.logo {
  margin-right: 5px;
  &:before {
    width: 45px;
    height: 45px;
    mask-size: 45px;
    -webkit-mask-size: 45px;
    mask-image: url('../assets/svg/shopping-bag.svg');
    -webkit-mask-image: url('../assets/svg/shopping-bag.svg');
    background-color: white;
  }
}

.burger {
  $icon-size: 30px;
  &:before {
    width: $icon-size;
    height: $icon-size;
    mask-size: $icon-size;
    -webkit-mask-size: $icon-size;
    mask-image: url('../assets/svg/burger.svg');
    -webkit-mask-image: url('../assets/svg/burger.svg');
    background-color: white;
  }
}
.nav-container {
  width: 100%;
}

ul {
  padding: 0;
  @include breakpoint(medium) {
    display: flex;
  }
}

.menu-mobile-container {
  margin-left: auto;
  position: relative;
}
.menu-mobile {
  position: absolute;
  top: 39px;
  right: 0;
  background-color: white;
  border: var(--border);
  padding: 8px;
  margin: 0;
  z-index: 1;
  li {
    padding: 8px 4px;
    a {
      color: var(--primary-1);
      transition: color 0.4s ease;
      &:hover {
        color: var(--primary-2);
      }
    }
  }
}

// Animation:
.v-leave-to,
.v-enter-from {
  transform: translateY(-10px);
  opacity: 0;
}
.v-enter-active,
.v-leave-active {
  transition: all 0.2s;
}
</style>
