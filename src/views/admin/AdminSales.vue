<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getSalesReport } from '../../services/adminService'

const salesData = ref<any>(null)
const isLoading = ref(true)

const filters = ref({
  date_from: '',
  date_to: '',
})

async function fetchReport() {
  isLoading.value = true
  try {
    const params: Record<string, any> = {}
    if (filters.value.date_from) params.date_from = filters.value.date_from
    if (filters.value.date_to) params.date_to = filters.value.date_to
    const response = await getSalesReport(params)
    salesData.value = response.data ?? response
  } catch {
    salesData.value = null
  } finally {
    isLoading.value = false
  }
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)
}

onMounted(fetchReport)
</script>

<template>
  <div>
    <h4 class="fw-bold mb-4">Laporan Penjualan</h4>

    <div class="card shadow-sm border-0 mb-4">
      <div class="card-body">
        <div class="row g-2 align-items-end">
          <div class="col-12 col-md-3">
            <label class="form-label small">Tanggal Mulai</label>
            <input v-model="filters.date_from" type="date" class="form-control" />
          </div>
          <div class="col-12 col-md-3">
            <label class="form-label small">Tanggal Akhir</label>
            <input v-model="filters.date_to" type="date" class="form-control" />
          </div>
          <div class="col-12 col-md-3">
            <button class="btn w-100 text-white fw-semibold" style="background-color: #3b71fe;" @click="fetchReport">
              <i class="bi bi-filter me-1"></i> Terapkan Filter
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="isLoading" class="text-center py-5">
      <div class="spinner-border text-warning" role="status"></div>
      <p class="text-muted mt-2">Memuat laporan...</p>
    </div>

    <div v-else-if="salesData" class="row g-4">
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-body text-center p-4">
            <i class="bi bi-currency-dollar fs-1 text-primary-custom"></i>
            <h5 class="fw-bold mt-3 mb-0" style="font-size: 1.75rem;">{{ formatPrice(salesData.summary?.total_revenue || 0) }}</h5>
            <small class="text-muted">Total Pendapatan</small>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card card-sm border-0 h-100">
          <div class="card-body text-center p-4">
            <i class="bi bi-bag-check fs-1 text-success-custom"></i>
            <h5 class="fw-bold mt-2 mb-0" style="font-size: 1.75rem;">{{ salesData.summary?.total_orders || 0 }}</h5>
            <small class="text-muted">Total Pesanan</small>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card card-sm border-0 h-100">
          <div class="card-body text-center p-4">
            <i class="bi bi-box-seam fs-1 text-warning-custom"></i>
            <h5 class="fw-bold mt-2 mb-0" style="font-size: 1.75rem;">{{ salesData.summary?.total_products_sold || 0 }}</h5>
            <small class="text-muted">Barang Terjual</small>
          </div>
        </div>
      </div>

      <div v-if="salesData.summary?.top_products && salesData.summary.top_products.length > 0" class="col-12">
        <div class="card shadow-sm border-0">
          <div class="card-body p-4">
            <h6 class="fw-bold mb-3">Produk Terlaris</h6>
            <div class="table-responsive">
              <table class="table table-hover mb-0" style="font-size: 14px;">
                <thead class="table-light">
                  <tr>
                    <th>Produk</th>
                    <th>Terjual</th>
                    <th>Pendapatan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in salesData.summary.top_products" :key="item.product_id || item.id">
                    <td class="fw-semibold">{{ item.product_name }}</td>
                    <td>{{ item.total_sold }}</td>
                    <td>{{ formatPrice(item.total_revenue) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-5">
      <p class="text-muted">Belum ada data laporan.</p>
    </div>
  </div>
</template>

<style scoped>
.text-primary-custom { color: #3b71fe; }
.text-success-custom { color: #00b96b; }
.text-warning-custom { color: #ffaa00; }
.card-sm { box-shadow: 0 2px 10px rgba(0,0,0,0.03); border: none; border-radius: 8px; }
</style>