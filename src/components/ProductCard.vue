<script setup lang="ts">
import type { Product } from '../services/productService'
import { useCartStore } from '../stores/cartStore'

const props = defineProps<{
  product: Product
}>()

const cartStore = useCartStore()

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}
</script>

<template>
  <div class="col">
    <div class="card product-card h-100 p-2">
      <div class="product-img-wrap rounded">
        <img
          :src="product.image_url || 'https://placehold.co/100x100/ffedcc/f6a132?text=Product'"
          :alt="product.name"
        />
      </div>
      <div class="card-body p-2">
        <h6 class="card-title text-truncate" style="font-size: 13px;">
          {{ product.name }}
        </h6>
        <strong class="d-block mb-3">{{ formatPrice(product.price) }}</strong>
        <div class="d-flex justify-content-between align-items-center">
          <div class="d-flex align-items-center gap-2">
            <button class="qty-btn">-</button>
            <span style="font-size: 13px;">1</span>
            <button class="qty-btn">+</button>
          </div>
          <a
            href="#"
            class="text-muted text-decoration-none"
            style="font-size: 12px;"
            @click.prevent="cartStore.addToCart(product)"
          >Add to Cart</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.qty-btn {
  background: #f5f5f5;
  border: none;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}
.product-img-wrap {
  background-color: #f9f9f9;
  padding: 20px;
  text-align: center;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.product-img-wrap img {
  max-height: 100px;
  object-fit: contain;
}
.product-card {
  background: #fff;
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 15px rgba(0,0,0,0.03);
  overflow: hidden;
}
</style>