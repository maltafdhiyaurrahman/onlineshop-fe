import { defineStore } from 'pinia'
import type { Product } from '../services/productService'

export interface CartItem {
  id: number
  name: string
  price: number
  image_url: string | null
  quantity: number
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),

  getters: {
    cartCount(state): number {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },
    cartTotal(state): number {
      return state.items.reduce((total, item) => total + item.price * item.quantity, 0)
    },
  },

  actions: {
    addToCart(product: Product) {
      const existing = this.items.find((item) => item.id === product.id)
      if (existing) {
        existing.quantity++
      } else {
        this.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image_url: product.image_url,
          quantity: 1,
        })
      }
    },
    removeFromCart(productId: number) {
      this.items = this.items.filter((item) => item.id !== productId)
    },
    clearCart() {
      this.items = []
    },
  },
})