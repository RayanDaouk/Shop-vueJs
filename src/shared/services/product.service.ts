import type { FiltersInterface, ProductFormInterface, ProductInterface } from '@/interfaces'
import { ref, type Ref } from 'vue'

const baseUrl = 'https://restapi.fr/api/rayGames'

export async function fetchProduct(
  filter: FiltersInterface,
  page: number,
): Promise<ProductInterface[] | ProductInterface> {
  const query = new URLSearchParams()

  if (filter.category !== 'all') {
    query.append('category', filter.category.toLowerCase())
  }
  query.append('limit', 8 + '')
  // if (page !== 1) {
  //   query.append('skip', (page - 1) * 8 + '')
  // }
  if (page > 1) {
    query.append('skip', ((page - 1) * 8).toString())
  }
  const priceFilter = JSON.stringify({
    $gte: filter.priceRange[0],
    $lte: filter.priceRange[1],
  })
  query.append('price', priceFilter)

  // const url = `${baseUrl}?${query.toString()}`
  // console.log('Fetching:', url)

  const products = await (await fetch(`${baseUrl}?${query.toString()}`)).json()
  console.log('test products:', products)
  console.log('test url:', `${baseUrl}?${query.toString()}`)
  return products
}

export function useFetchProduct(): {
  products: Ref<ProductInterface[] | null>
  loading: Ref<boolean>
  error: Ref<any>
} {
  const products = ref<ProductInterface[] | null>(null)
  const loading = ref<boolean>(true)
  const error = ref<any>(null)

  ;(async () => {
    try {
      products.value = await (await fetch(baseUrl)).json()
    } catch (e) {
      error.value = e
    } finally {
      loading.value = false
    }
  })()

  return {
    products,
    loading,
    error,
  }
}

export async function deleteProduct(productId: string): Promise<string> {
  await fetch(`${baseUrl}/${productId}`, {
    method: 'DELETE',
  })
  return productId
}

export async function addProduct(product: ProductFormInterface): Promise<ProductInterface> {
  const newProduct = await (
    await fetch(baseUrl, {
      method: 'POST',
      body: JSON.stringify(product),
      headers: {
        'Content-Type': 'application/json',
      },
    })
  ).json()
  return newProduct
}

export async function getProduct(productId: string): Promise<ProductInterface> {
  const product = await (await fetch(`${baseUrl}/${productId}`)).json()
  return product
}

export async function updateProduct(
  productId: string,
  product: ProductFormInterface,
): Promise<ProductInterface> {
  const updatedProduct = await (
    await fetch(`${baseUrl}/${productId}`, {
      method: 'PATCH',
      body: JSON.stringify(product),
      headers: {
        'Content-Type': 'application/json',
      },
    })
  ).json()
  return updatedProduct
}
