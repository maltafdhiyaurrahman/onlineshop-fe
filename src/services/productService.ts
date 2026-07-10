import api from './api'

export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
  image_url: string | null
}

export interface ProductResponse {
  success: boolean
  data: Product[]
  meta: any
}

export async function getProducts(searchQuery: string = ''): Promise<Product[]> {
  const response = await api.get<ProductResponse>('/products', {
    params: { per_page: 100, search: searchQuery },
  })
  return response.data.data
}

export async function createProduct(payload: FormData) {
  const response = await api.post('/products', payload, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export async function updateProduct(id: number, payload: FormData) {
  const response = await api.post(`/products/${id}`, payload, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export async function deleteProduct(id: number) {
  const response = await api.delete(`/products/${id}`)
  return response.data
}