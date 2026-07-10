<script setup lang="ts">
import { ref } from 'vue'
import { useCartStore } from '../stores/cartStore'
import { useRouter } from 'vue-router'

const cartStore = useCartStore()
const router = useRouter()

const searchQuery = ref('')

function goToCheckout() {
  router.push('/checkout')
}

function handleSearch() {
  router.push({ path: '/', query: { search: searchQuery.value } })
}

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
  <header class="py-3 bg-white sticky-top shadow-sm">
    <div class="container d-flex align-items-center justify-content-between gap-3">
      <router-link to="/" class="text-decoration-none">
        <h2 class="text-theme fw-bold mb-0" style="font-family: cursive;">Altaf Store</h2>
        <small class="text-muted" style="font-size: 10px;">Belanja Mudah & Aman</small>
      </router-link>

      <div class="input-group search-bar-group flex-grow-1 d-none d-lg-flex" style="max-width: 600px;">
        <select class="form-select">
          <option>All Categories</option>
          <option>Fruits & Veges</option>
          <option>Juices</option>
        </select>
        <input
          v-model="searchQuery"
          type="text"
          class="form-control"
          placeholder="Search for more than 20,000 products"
          @keyup.enter="handleSearch"
        />
        <button class="btn px-3 text-muted" @click="handleSearch"><i class="bi bi-search"></i></button>
      </div>

      <div class="d-flex align-items-center gap-4">
        <div class="d-none d-md-block text-end">
          <small class="text-muted d-block lh-1">For Support?</small>
          <strong class="text-dark">+980-34984089</strong>
        </div>
        <div class="dropdown">
          <a href="#" class="text-dark fs-5" data-bs-toggle="dropdown" aria-expanded="false">
            <i class="bi bi-person"></i>
          </a>
          <ul class="dropdown-menu dropdown-menu-end">
            <li><router-link to="/orders" class="dropdown-item"><i class="bi bi-receipt me-2"></i>Riwayat Pesanan</router-link></li>
          </ul>
        </div>

        <div class="text-end" style="cursor: pointer;" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas">
          <small class="text-muted d-block lh-1">Your Cart <i class="bi bi-caret-down-fill" style="font-size:10px;"></i></small>
          <strong class="text-dark">{{ formatPrice(cartStore.cartTotal) }}</strong>
          <span v-if="cartStore.cartCount > 0" class="badge bg-warning rounded-pill ms-1">{{ cartStore.cartCount }}</span>
        </div>
      </div>
    </div>
  </header>

  <div class="offcanvas offcanvas-end" tabindex="-1" id="cartOffcanvas" aria-labelledby="cartOffcanvasLabel">
    <div class="offcanvas-header border-bottom">
      <h5 class="offcanvas-title fw-bold text-theme d-flex align-items-center gap-2" id="cartOffcanvasLabel">
        Your cart
        <span v-if="cartStore.cartCount > 0" class="badge bg-warning rounded-circle">{{ cartStore.cartCount }}</span>
      </h5>
      <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body d-flex flex-column">
      <div v-if="cartStore.items.length === 0" class="text-center text-muted py-5">
        <p>Your cart is empty</p>
      </div>

      <div v-else class="flex-grow-1 overflow-auto pe-2">
        <div
          v-for="item in cartStore.items"
          :key="item.id"
          class="cart-item d-flex justify-content-between align-items-center"
        >
          <div class="d-flex align-items-center gap-2">
            <div>
              <h6 class="mb-0 fw-bold fs-6">{{ item.name }}</h6>
              <small class="text-muted">Qty: {{ item.quantity }} x {{ formatPrice(item.price) }}</small>
            </div>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span class="text-muted">{{ formatPrice(item.price * item.quantity) }}</span>
            <button
              class="btn btn-sm btn-outline-danger border-0 p-0"
              style="font-size: 14px; line-height: 1;"
              @click="cartStore.removeFromCart(item.id)"
            >
              <i class="bi bi-x"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="pt-3 border-top mt-auto">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <span class="text-muted fw-bold">Total (Rp)</span>
          <strong class="fs-5">{{ formatPrice(cartStore.cartTotal) }}</strong>
        </div>
        <button
          type="button"
          class="btn btn-theme w-100 py-2 rounded-pill shadow-sm"
          data-bs-dismiss="offcanvas"
          @click="goToCheckout"
        >
          Continue to checkout
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.text-theme { color: #f6a132 !important; }
.btn-theme {
  background-color: #ffca40;
  color: #fff;
  font-weight: bold;
  border: none;
}
.btn-theme:hover {
  background-color: #f6a132;
  color: #fff;
}
.search-bar-group {
  background-color: #f5f5f5;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #eaeaea;
}
.search-bar-group select, .search-bar-group input, .search-bar-group button {
  border: none;
  background: transparent;
  box-shadow: none !important;
}
.search-bar-group select {
  border-right: 1px solid #ddd;
  color: #666;
  max-width: 150px;
}
.cart-item {
  border-bottom: 1px dashed #eee;
  padding-bottom: 15px;
  margin-bottom: 15px;
}
.cart-item:last-child { border-bottom: none; }
</style>