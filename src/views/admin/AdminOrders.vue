<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getAdminOrders } from '../../services/adminService'

const orders = ref<any[]>([])
const isLoading = ref(true)
const selectedOrder = ref<any>(null)

const filters = ref({
  search: '',
  status: '',
  date_from: '',
  date_to: '',
})

async function fetchOrders() {
  isLoading.value = true
  try {
    const params: Record<string, any> = {}
    if (filters.value.search) params.search = filters.value.search
    if (filters.value.status) params.status = filters.value.status
    if (filters.value.date_from) params.date_from = filters.value.date_from
    if (filters.value.date_to) params.date_to = filters.value.date_to
    const response = await getAdminOrders(params)
    orders.value = response.data?.data ?? response.data ?? []
  } catch {
    orders.value = []
  } finally {
    isLoading.value = false
  }
}

function openModal(order: any) {
  selectedOrder.value = order
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

function statusBadge(status: string): string {
  const map: Record<string, string> = { pending: 'warning', success: 'success', failed: 'danger' }
  return `badge bg-${map[status] || 'secondary'}`
}

onMounted(fetchOrders)
</script>

<template>
  <div>
    <h4 class="fw-bold mb-4">Data Transaksi</h4>

    <div class="card shadow-sm border-0 mb-4">
      <div class="card-body">
        <div class="row g-2 align-items-end">
          <div class="col-12 col-md-3">
            <label class="form-label small">Pencarian</label>
            <input v-model="filters.search" type="text" class="form-control" placeholder="Cari pesanan..." />
          </div>
          <div class="col-12 col-md-2">
            <label class="form-label small">Status</label>
            <select v-model="filters.status" class="form-select">
              <option value="">Semua</option>
              <option value="pending">Pending</option>
              <option value="success">Success</option>
              <option value="failed">Failed</option>
            </select>
          </div>
          <div class="col-12 col-md-2">
            <label class="form-label small">Tanggal Mulai</label>
            <input v-model="filters.date_from" type="date" class="form-control" />
          </div>
          <div class="col-12 col-md-2">
            <label class="form-label small">Tanggal Akhir</label>
            <input v-model="filters.date_to" type="date" class="form-control" />
          </div>
          <div class="col-12 col-md-3">
            <button class="btn w-100 text-white fw-semibold" style="background-color: #3b71fe;" @click="fetchOrders">
              <i class="bi bi-filter me-1"></i> Terapkan Filter
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="isLoading" class="text-center py-5">
      <div class="spinner-border text-warning" role="status"></div>
      <p class="text-muted mt-2">Memuat data...</p>
    </div>

    <div v-else class="card shadow-sm border-0">
      <div class="table-responsive">
        <table class="table table-hover mb-0" style="font-size: 14px;">
          <thead class="table-light">
            <tr>
              <th>ID</th>
              <th>Tanggal</th>
              <th>Status</th>
              <th>Catatan</th>
              <th>Total</th>
              <th class="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id">
              <td class="fw-semibold">#{{ order.id }}</td>
              <td>{{ formatDate(order.created_at) }}</td>
              <td><span :class="statusBadge(order.status)">{{ order.status }}</span></td>
              <td>{{ order.notes || '-' }}</td>
              <td class="fw-semibold">{{ formatPrice(order.total_price) }}</td>
              <td class="text-center">
                <button
                  class="btn btn-sm btn-outline-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#orderDetailModal"
                  @click="openModal(order)"
                >
                  <i class="bi bi-eye"></i>
                </button>
              </td>
            </tr>
            <tr v-if="orders.length === 0">
              <td colspan="6" class="text-center text-muted py-4">Tidak ada data pesanan</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="modal fade" id="orderDetailModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-bold" v-if="selectedOrder">Detail Pesanan #{{ selectedOrder.id }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" v-if="selectedOrder">
            <div class="row g-3 mb-4">
              <div class="col-6">
                <small class="text-muted d-block">Status</small>
                <span :class="statusBadge(selectedOrder.status)">{{ selectedOrder.status }}</span>
              </div>
              <div class="col-6">
                <small class="text-muted d-block">Tanggal</small>
                <span>{{ formatDate(selectedOrder.created_at) }}</span>
              </div>
              <div class="col-12">
                <small class="text-muted d-block">Catatan</small>
                <span>{{ selectedOrder.notes || '-' }}</span>
              </div>
            </div>

            <h6 class="fw-bold mb-3">Item Pesanan</h6>
            <div class="table-responsive">
              <table class="table table-sm table-bordered mb-0" style="font-size: 14px;">
                <thead class="table-light">
                  <tr>
                    <th>Nama Barang</th>
                    <th class="text-center">Qty</th>
                    <th class="text-end">Harga Satuan</th>
                    <th class="text-end">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in selectedOrder.items" :key="item.id">
                    <td>{{ item.product_name }}</td>
                    <td class="text-center">{{ item.quantity }}</td>
                    <td class="text-end">{{ formatPrice(item.price_per_item) }}</td>
                    <td class="text-end fw-semibold">{{ formatPrice(item.subtotal) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Tutup</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>