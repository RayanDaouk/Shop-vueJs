<template>
  <div class="app-container">
    <TheHeader class="header" />
    <div class="app-content">
      <router-view v-slot="{ Component }">
        <template v-if="Component">
          <Suspense>
            <Component :is="Component" />
          </Suspense>
        </template>
      </router-view>
    </div>
    <TheFooter class="footer" />
  </div>
</template>

<script setup lang="ts">
import TheHeader from '../src/components/Header.vue'
import TheFooter from '../src/components/Footer.vue'
import { seedProducts } from './data/seed'
// uncomment it for demo
// seedProducts('rayGames')

// const state = reactive<{
//   page: Page
// }>({
//   page: 'Boutique',
// })

// const pages: { [s: string]: ComponentType } = {
//   Boutique,
//   Admin,
// }

// function navigate(page: Page): void {
//   state.page = page
// }
</script>

<style lang="scss">
@use '@/assets/scss/mixin' as *;
@use '@/assets/scss/variables' as *;
@use '@/assets/scss/index' as *;

.app-container {
  height: 100vh;
  display: grid;
  grid-template-areas:
    'header'
    'app-content'
    'footer';
  grid-template-columns: 100%;
  grid-template-rows:
    48px
    auto
    48px;
}
.header {
  grid-area: header;
}
.app-content {
  grid-area: app-content;
}
.footer {
  grid-area: footer;
}
</style>
