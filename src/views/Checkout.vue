<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore'
import { createOrder } from '../services/orderService'
import Swal from 'sweetalert2'

const router = useRouter()
const cartStore = useCartStore()

const notes = ref('')

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

async function submitOrder() {
  Swal.fire({
    title: 'Memproses pesanan...',
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading()
    },
  })

  try {
    const payload = {
      items: cartStore.items.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
      })),
      notes: notes.value || undefined,
    }
    await createOrder(payload)
    cartStore.clearCart()
    Swal.fire({
      icon: 'success',
      title: 'Pesanan berhasil dibuat!',
      text: 'Anda akan dialihkan ke halaman utama...',
      timer: 2000,
      showConfirmButton: false,
    }).then(() => {
      router.push('/')
    })
  } catch {
    Swal.fire({
      icon: 'error',
      title: 'Pesanan gagal',
      text: 'Silakan coba lagi.',
    })
  }
}
</script>

<template>
  <div class="container py-5">
    <div v-if="cartStore.items.length === 0" class="text-center py-5">
      <div class="mb-3">
        <i class="bi bi-cart-x" style="font-size: 3rem; color: #ccc;"></i>
      </div>
      <h5 class="text-muted">Keranjang belanja Anda kosong</h5>
      <router-link to="/" class="btn btn-theme mt-3 px-4 py-2 rounded-pill">Kembali Belanja</router-link>
    </div>

    <div v-else class="row g-5">
      <div class="col-lg-7">
        <h4 class="fw-bold mb-4">Informasi Pengiriman</h4>
        <form @submit.prevent="submitOrder">
          <div class="mb-4">
            <label for="notes" class="form-label">Catatan Pesanan</label>
            <textarea
              id="notes"
              v-model="notes"
              class="form-control"
              rows="4"
              placeholder="Tulis catatan untuk pesanan Anda (opsional)"
            ></textarea>
          </div>
        </form>
      </div>

      <div class="col-lg-5">
        <div class="card shadow-sm border-0">
          <div class="card-body p-4">
            <h5 class="fw-bold mb-4">Ringkasan Pesanan</h5>

            <div v-for="item in cartStore.items" :key="item.id" class="d-flex justify-content-between align-items-center mb-3 pb-3" style="border-bottom: 1px solid #f0f0f0;">
              <div>
                <span class="fw-semibold">{{ item.name }}</span>
                <small class="d-block text-muted">{{ item.quantity }} x {{ formatPrice(item.price) }}</small>
              </div>
              <span class="fw-semibold">{{ formatPrice(item.price * item.quantity) }}</span>
            </div>

            <hr />
            <div class="d-flex justify-content-between align-items-center mb-4">
              <span class="fw-bold">Total</span>
              <span class="fw-bold fs-5" style="color: #f6a132;">{{ formatPrice(cartStore.cartTotal) }}</span>
            </div>

            <button
              class="btn py-2 w-100 rounded-pill shadow-sm"
              style="background-color: #ffca40; color: #fff; font-weight: bold; border: none;"
              @click="submitOrder"
            >
              Bayar Sekarang
            </button>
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