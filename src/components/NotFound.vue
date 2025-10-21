<template>
  <div class="container d-flex justify-content-center align-items flex-column">
    <h1 class="mb-20">This page doesn't exist</h1>
    <router-link to="/boutique" class="btn btn-primary">Back to shop</router-link>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss">
.container {
  height: calc(100vh - (48px * 2));
}
</style>
