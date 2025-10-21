import type { Category } from "./type"

export interface ProductInterface {
  _id: string
  title: string
  img: string
  price: number
  descr: string
  category: Category
}

export interface ProductFormInterface {
  title: string
  img: string
  price: number
  descr: string
  category: Category
}
