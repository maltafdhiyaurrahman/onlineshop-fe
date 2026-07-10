<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getOrders } from '../services/orderService'
import type { Order } from '../services/orderService'

const orders = ref<Order[]>([])
const isLoading = ref(true)

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

onMounted(async () => {
  try {
    orders.value = await getOrders()
  } catch {
    orders.value = []
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="container py-5">
    <h3 class="fw-bold mb-4">Riwayat Pesanan</h3>

    <div v-if="isLoading" class="text-center py-5">
      <div class="spinner-border text-warning" role="status"></div>
      <p class="text-muted mt-2">Memuat pesanan...</p>
    </div>

    <div v-else-if="orders.length === 0" class="text-center py-5">
      <div class="mb-3">
        <i class="bi bi-receipt" style="font-size: 3rem; color: #ccc;"></i>
      </div>
      <h5 class="text-muted">Belum ada pesanan</h5>
      <router-link to="/" class="btn btn-theme mt-3 px-4 py-2 rounded-pill">Mulai Belanja</router-link>
    </div>

    <div v-else>
      <div v-for="order in orders" :key="order.id" class="card shadow-sm border-0 mb-3">
        <div class="card-body">
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h6 class="fw-bold mb-1">#{{ order.id }}</h6>
              <small class="text-muted">{{ formatDate(order.created_at) }}</small>
            </div>
            <div class="text-end">
              <span class="badge bg-success mb-1">{{ order.status }}</span>
              <div class="fw-bold">{{ formatPrice(order.total_price) }}</div>
            </div>
          </div>
          <button
            class="btn btn-outline-secondary btn-sm mt-3"
            data-bs-toggle="collapse"
            :data-bs-target="'#collapseOrder' + order.id"
          >
            Lihat Detail
          </button>
          <div class="collapse mt-3" :id="'collapseOrder' + order.id">
            <div v-for="item in order.items" :key="item.id" class="d-flex align-items-center gap-3 mb-3 pb-3" style="border-bottom: 1px solid #f0f0f0;">
              <img
                :src="item.product_image || 'https://placehold.co/50x50/ffedcc/f6a132?text=Img'"
                :alt="item.product_name"
                style="width: 50px; height: 50px; object-fit: cover;"
                class="rounded"
              />
              <div class="flex-grow-1">
                <h6 class="mb-0 fw-semibold">{{ item.product_name }}</h6>
                <small class="text-muted">{{ item.quantity }} x {{ formatPrice(item.price_per_item) }}</small>
              </div>
              <div class="fw-semibold">{{ formatPrice(item.subtotal) }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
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
</style>