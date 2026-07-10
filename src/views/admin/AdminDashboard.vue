<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getSalesReport } from '../../services/adminService'

const salesData = ref<any>(null)
const isLoading = ref(true)

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)
}

onMounted(async () => {
  try {
    const response = await getSalesReport()
    salesData.value = response.data
  } catch {
    salesData.value = null
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div>
    <h4 class="fw-bold mb-4">Dashboard</h4>

    <div v-if="isLoading" class="text-center py-5">
      <div class="spinner-border text-warning" role="status"></div>
      <p class="text-muted mt-2">Memuat data...</p>
    </div>

    <div v-else class="row g-3 mb-4">
      <div class="col-12 col-md-6 col-lg-3">
        <div class="card card-stat border-bottom-warning h-100 p-3 shadow-sm border-0" style="border-bottom: 6px solid #ffaa00 !important;">
          <div class="d-flex justify-content-between align-items-center h-100">
            <div>
              <h4 class="mb-1 fw-bold text-warning">{{ formatPrice(salesData?.summary?.total_revenue || 0) }}</h4>
              <span class="text-muted" style="font-size: 14px;">Total Semua Pendapatan</span>
            </div>
            <i class="bi bi-coin fs-1 text-warning"></i>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-lg-3">
        <div class="card card-stat border-bottom-danger h-100 p-3 shadow-sm border-0" style="border-bottom: 6px solid #ff4d4f !important;">
          <div class="d-flex justify-content-between align-items-center h-100">
            <div>
              <h4 class="mb-1 fw-bold text-danger">{{ salesData?.summary?.total_products || 0 }}</h4>
              <span class="text-muted" style="font-size: 14px;">Stok Barang</span>
            </div>
            <i class="bi bi-calendar4-week fs-1 text-danger"></i>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-lg-3">
        <div class="card card-stat border-bottom-success h-100 p-3 shadow-sm border-0" style="border-bottom: 6px solid #00b96b !important;">
          <div class="d-flex justify-content-between align-items-center h-100">
            <div>
              <h4 class="mb-1 fw-bold text-success">{{ salesData?.summary?.total_orders || 0 }}</h4>
              <span class="text-muted" style="font-size: 14px;">Barang Telah Terjual</span>
            </div>
            <i class="bi bi-file-earmark-text fs-1 text-success"></i>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-lg-3">
        <div class="card card-stat border-bottom-primary h-100 p-3 shadow-sm border-0" style="border-bottom: 6px solid #3b71fe !important;">
          <div class="d-flex justify-content-between align-items-center h-100">
            <div>
              <h4 class="mb-1 fw-bold" style="color: #3b71fe;">0</h4>
              <span class="text-muted" style="font-size: 14px;">Kategori Barang</span>
            </div>
            <i class="bi bi-hand-thumbs-up fs-1" style="color: #3b71fe;"></i>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-3">
      <div class="col-12 col-lg-8">
        <div class="card shadow-sm border-0 p-4 h-100 text-center d-flex justify-content-center align-items-center">
          <h5 class="text-muted"><i class="bi bi-tools me-2"></i> Area Chart Penjualan Sedang Dalam Perbaikan</h5>
        </div>
      </div>
      <div class="col-12 col-lg-4">
        <div class="card shadow-sm border-0 p-4 h-100 text-center d-flex justify-content-center align-items-center">
          <h5 class="text-muted"><i class="bi bi-tools me-2"></i> Area Best Seller Sedang Dalam Perbaikan</h5>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-stat {
  border: none;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.03);
}
</style>