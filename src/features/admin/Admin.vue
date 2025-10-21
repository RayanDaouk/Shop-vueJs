<template>
  <div class="admin-container d-flex p-20">
    <AdminNav class="admin-nav" />
    <div class="admin-main flex-fill d-flex justify-content-center align-items-center">
      <router-view v-slot="{ Component, route }">
        <component :is="Component" :key="route.fullPath" />
      </router-view>
    </div>
  </div>
</template>

<script setup lang="ts">
import AdminNav from './components/AdminNav.vue'
</script>

<style lang="scss" scoped>
.admin-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.admin-nav {
  margin-right: 20px;
  height: 100%;
  flex: 0 0 200px;
}
</style>
