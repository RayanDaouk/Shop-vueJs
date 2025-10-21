<template>
  <div class="p-20 d-flex flex-column">
    <section class="mb-20">
      <h3 class="mb-10">Search</h3>
      <input
        type="text"
        placeholder="search"
        :value="filters.search"
        @input="emit('updateFilter', { search: ($event.target as HTMLInputElement).value })"
      />
    </section>
    <section class="mb-20">
      <h3 class="mb-10">Filter by price</h3>
      <div
        class="mb-5"
        v-for="(priceRange, index) in [
          [0, 99],
          [0, 10],
          [0, 20],
          [0, 59],
        ]"
        :key="priceRange[1]"
      >
        <input
          type="radio"
          :id="`0-${priceRange[1]}`"
          name="priceRange"
          :checked="filters.priceRange[1] === priceRange[1]"
          @input="emit('updateFilter', { priceRange: priceRange as [number, number] })"
        />
        <label :for="`0-${priceRange[1]}`"
          >{{ index === 0 ? 'All prices' : `0€ - ${priceRange[1]}€` }}
        </label>
      </div>
    </section>
    <section class="mb-20 flex-fill">
      <h3 class="mb-10">Categories</h3>
      <p
        :class="{ isActive: filters.category === category }"
        class="category"
        v-for="category in ['all', 'old school', 'new', 'remastered', 'classic'] as Category[]"
        @click="emit('updateFilter', { category })"
      >
        {{ category }}
      </p>
    </section>
    <small class="mb-5"
      >Number of results: <strong>{{ nbOfProducts }}</strong></small
    >
    <button class="btn btn-danger" @click.stop="emit('updateFilter', {})">Reset all filters</button>
  </div>
</template>

<script setup lang="ts">
import type { Category, FiltersInterface, FilterUpdate } from '@/interfaces'

defineProps<{
  filters: FiltersInterface
  nbOfProducts: number
}>()

const emit = defineEmits<{
  (e: 'updateFilter', filterUpdate: FilterUpdate): void
}>()
</script>

<style lang="scss" scoped>
@use '@/assets/scss/mixin.scss' as *;
.shop-filter {
  background-color: #ffff;
  border: var(--border);
  min-height: calc(100vh - 48px);
  z-index: 1;
  @include breakpoint(medium) {
    min-height: calc(100vh - (48px * 2));
  }
}

input,
label {
  cursor: pointer;
}
.category {
  font-size: 14px;
  line-height: 18px;
  cursor: pointer;
  padding: 4px;
  transition: background-color 0.4s ease;
  border-radius: var(--border-radius);
  margin-top: 0;
  margin-bottom: 4px;
  &:not(.isActive) {
    &:hover {
      background-color: var(--primary-light);
    }
  }
}
.isActive {
  background-color: var(--primary-1);
  color: #ffff;
}
</style>
