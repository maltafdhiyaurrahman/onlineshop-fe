<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Swal from 'sweetalert2'
import type { Product } from '../../services/productService'
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../services/productService'

const products = ref<Product[]>([])
const isLoading = ref(true)
const isEdit = ref(false)
const editingId = ref<number | null>(null)

const imageFile = ref<File | null>(null)

const form = ref({
  name: '',
  price: 0,
  stock: 0,
  description: '',
})

function handleFileUpload(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    imageFile.value = target.files[0]
  }
}

async function fetchProducts() {
  isLoading.value = true
  try {
    products.value = await getProducts()
  } catch {
    products.value = []
  } finally {
    isLoading.value = false
  }
}

function openModal(product?: Product) {
  if (product) {
    isEdit.value = true
    editingId.value = product.id
    imageFile.value = null
    form.value = {
      name: product.name,
      price: product.price,
      stock: product.stock,
      description: product.description,
    }
  } else {
    isEdit.value = false
    imageFile.value = null
    form.value = { name: '', price: 0, stock: 0, description: '' }
  }
}

function closeModal() {
  const modal = document.getElementById('productModal')
  if (modal) {
    const bsModal = (window as any).bootstrap?.Modal.getInstance(modal)
    bsModal?.hide()
  }
}

async function submitForm() {
  const payload = new FormData()
  payload.append('name', form.value.name)
  payload.append('price', String(form.value.price))
  payload.append('stock', String(form.value.stock))
  payload.append('description', form.value.description)

  if (imageFile.value) {
    payload.append('image', imageFile.value)
  }

  Swal.fire({
    title: 'Memproses data...',
    text: 'Mohon tunggu sebentar',
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading()
    },
  })

  try {
    if (isEdit.value && editingId.value !== null) {
      await updateProduct(editingId.value, payload)
    } else {
      await createProduct(payload)
    }

    closeModal()

    Swal.fire({
      icon: 'success',
      title: 'Berhasil',
      text: isEdit.value ? 'Produk berhasil diperbarui' : 'Produk berhasil ditambahkan',
      showConfirmButton: false,
      timer: 1500,
    })

    await fetchProducts()
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Gagal',
      text: 'Terjadi kesalahan saat memproses data. Silakan coba lagi.',
    })
    console.error("Submit Error:", error)
  }
}

function confirmDelete(id: number) {
  Swal.fire({
    title: 'Hapus produk?',
    text: 'Tindakan ini tidak dapat dibatalkan.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    confirmButtonText: 'Ya, hapus!',
    cancelButtonText: 'Batal',
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await deleteProduct(id)
        Swal.fire({ icon: 'success', title: 'Dihapus!', text: 'Produk berhasil dihapus.', showConfirmButton: true, timer: 1500 })
        await fetchProducts()
      } catch {
        Swal.fire({ icon: 'error', title: 'Gagal', text: 'Gagal menghapus produk.' })
      }
    }
  })
}

onMounted(fetchProducts)
</script>

<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h4 class="fw-bold mb-0">Master Barang</h4>
      <button class="btn text-white fw-semibold px-4" style="background-color: #ffca40;" data-bs-toggle="modal" data-bs-target="#productModal" @click="openModal()">
        <i class="bi bi-plus me-1"></i> Tambah Barang
      </button>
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
              <th>Nama</th>
              <th>Harga</th>
              <th>Stok</th>
              <th class="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in products" :key="item.id">
              <td class="fw-semibold">{{ item.name }}</td>
              <td>{{ new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(item.price) }}</td>
              <td>{{ item.stock }}</td>
              <td class="text-center">
                <button class="btn btn-sm text-white me-1" style="background-color: #ffaa00;" data-bs-toggle="modal" data-bs-target="#productModal" @click="openModal(item)">
                  <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" @click="confirmDelete(item.id)">
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="modal fade" id="productModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-bold">{{ isEdit ? 'Edit Barang' : 'Tambah Barang' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitForm">
              <div class="mb-3">
                <label class="form-label">Nama Barang</label>
                <input v-model="form.name" type="text" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Harga</label>
                <input v-model="form.price" type="number" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Stok</label>
                <input v-model="form.stock" type="number" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Gambar</label>
                <input type="file" class="form-control" accept="image/*" @change="handleFileUpload" />
              </div>
              <div class="mb-3">
                <label class="form-label">Deskripsi</label>
                <textarea v-model="form.description" class="form-control" rows="3"></textarea>
              </div>
              <button type="submit" class="btn w-100 text-white fw-semibold" style="background-color: #ffca40;">
                {{ isEdit ? 'Simpan Perubahan' : 'Tambah Barang' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>