import api from './api'

export interface OrderPayload {
  items: { product_id: number; quantity: number }[]
  notes?: string
}

export interface OrderItem {
  id: number
  product_id: number
  product_name: string
  product_image: string | null
  quantity: number
  price_per_item: number
  subtotal: number
}

export interface Order {
  id: number
  status: string
  payment_method: string
  total_price: number
  notes: string | null
  created_at: string
  items: OrderItem[]
}

export async function createOrder(payload: OrderPayload) {
  const response = await api.post('/orders', payload)
  return response.data
}

export async function getOrders(): Promise<Order[]> {
  const response = await api.get('/orders')
  return response.data.data
}