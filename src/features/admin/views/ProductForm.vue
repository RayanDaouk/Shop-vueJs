<template>
  <div class="card">
    <h3 class="mb-10">{{ product ? 'Edit a game' : 'Add a game' }}</h3>
    <form @submit="trySubmit">
      <div class="d-flex flex-column mb-20">
        <label class="mb-5">Title</label>
        <input ref="firstInput" v-model="titleValue" type="text" />
        <small class="form-error" v-if="titleError">{{ titleError }}</small>
      </div>
      <div class="d-flex flex-column mb-20">
        <label class="mb-5">Image</label>
        <input v-model="imageValue" type="text" />
        <small class="form-error" v-if="imageError">{{ imageError }}</small>
      </div>
      <div class="d-flex flex-column mb-20">
        <label class="mb-5">Price</label>
        <input v-model="priceValue" type="number" />
        <small class="form-error" v-if="priceError">{{ priceError }}</small>
      </div>
      <div class="d-flex flex-column mb-20">
        <label class="mb-5">Description</label>
        <textarea v-model="descrValue as string"></textarea>
        <small class="form-error" v-if="descrError">{{ descrError }}</small>
      </div>
      <div class="d-flex flex-column mb-20">
        <label class="mb-5">Category</label>
        <select v-model="categoryValue">
          <option value="">Select category</option>
          <option value="old school">Old school</option>
          <option value="new">New</option>
          <option value="remastered">Remastered</option>
          <option value="classic">Classic</option>
        </select>
        <small class="form-error" v-if="categoryError">{{ categoryError }}</small>
      </div>
      <button class="btn btn-primary" :disabled="isSubmitting">Save</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { ProductFormInterface, ProductInterface } from '@/interfaces'
import { addProduct, getProduct, updateProduct } from '@/shared/services/product.service'
import { toTypedSchema } from '@vee-validate/zod'
import { useField, useForm } from 'vee-validate'
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { z } from 'zod'

const product = ref<ProductInterface | null>(null)
const route = useRoute()

if (route.params.productId) {
  // Edit mode
  product.value = await getProduct(route.params.productId as string)
}

const validationSchema = toTypedSchema(
  z.object({
    title: z
      .string()
      .min(1, { message: 'The field is required' })
      .max(30, { message: 'The title must be less than 30 characters' }),
    img: z.string().min(1, { message: 'The field is required' }),
    price: z.coerce.number().positive({ message: 'Price must be greater than 0' }),
    descr: z.string().min(10, { message: 'The description must be more than 10 characters' }),
    category: z.string().min(1, { message: 'Select a category' }),
  }),
)

const { handleSubmit, isSubmitting } = useForm({
  validationSchema,
  initialValues: {
    title: product.value ? product.value.title : '',
    img: product.value ? product.value.img : '',
    price: product.value ? product.value.price : 0,
    descr: product.value ? product.value.descr : '',
    category: product.value ? product.value.category : 'all',
  },
})

const { value: titleValue, errorMessage: titleError } = useField('title')
const { value: imageValue, errorMessage: imageError } = useField('img')
const { value: descrValue, errorMessage: descrError } = useField('descr')
const { value: priceValue, errorMessage: priceError } = useField('price')
const { value: categoryValue, errorMessage: categoryError } = useField('category')

const firstInput = ref<HTMLInputElement | null>(null)

onMounted(() => {
  firstInput.value?.focus()
})

const API_URL = 'https://restapi.fr/api/rayGames'

const router = useRouter()
const trySubmit = handleSubmit(async (formValues, { resetForm }) => {
  try {
    if (!product.value) {
      await addProduct(formValues as ProductFormInterface)
    } else {
      // Edit mod
      await updateProduct(product.value._id, formValues as ProductFormInterface)
    }
    router.push('/admin/productList')
  } catch (error) {}
})
</script>

<style lang="scss" scoped>
@use '@/assets/scss/mixin.scss' as *;
.card {
  width: 80%;
  @include breakpoint(large) {
    width: 50%;
  }
}
</style>
