<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { Product } from '../services/productService'
import { getProducts } from '../services/productService'
import ProductCard from '../components/ProductCard.vue'

const route = useRoute()
const products = ref<Product[]>([])
const isLoading = ref(true)

async function fetchProducts() {
  isLoading.value = true
  const keyword = (route.query.search as string) || ''
  try {
    products.value = await getProducts(keyword)
  } catch {
    products.value = []
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchProducts)
watch(() => route.query.search, fetchProducts)
</script>

<template>
  <main class="container py-5">
    <h3 class="fw-bold mb-4">Category</h3>
    <div class="row row-cols-2 row-cols-md-3 row-cols-lg-6 g-3 mb-5">
      <div class="col">
        <div class="category-card">
          <i class="bi bi-tree text-success category-icon"></i>
          <h6 class="mb-0 fw-bold fs-6">Fruits & Veges</h6>
        </div>
      </div>
      <div class="col">
        <div class="category-card">
          <i class="bi bi-basket2 text-warning category-icon"></i>
          <h6 class="mb-0 fw-bold fs-6">Breads & Sweets</h6>
        </div>
      </div>
      <div class="col">
        <div class="category-card">
          <i class="bi bi-apple text-danger category-icon"></i>
          <h6 class="mb-0 fw-bold fs-6">Fruits & Veges</h6>
        </div>
      </div>
      <div class="col">
        <div class="category-card">
          <i class="bi bi-cup-straw text-danger category-icon"></i>
          <h6 class="mb-0 fw-bold fs-6">Beverages</h6>
        </div>
      </div>
      <div class="col">
        <div class="category-card">
          <i class="bi bi-egg-fried text-theme category-icon"></i>
          <h6 class="mb-0 fw-bold fs-6">Breakfast</h6>
        </div>
      </div>
      <div class="col">
        <div class="category-card">
          <i class="bi bi-box-seam text-success category-icon"></i>
          <h6 class="mb-0 fw-bold fs-6">Groceries</h6>
        </div>
      </div>
    </div>

    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="fw-bold mb-0">Barang</h3>
      <ul class="nav product-tabs">
        <li class="nav-item"><a class="nav-link active" href="#">ALL</a></li>
        <li class="nav-item"><a class="nav-link" href="#">FRUITS & VEGES</a></li>
        <li class="nav-item"><a class="nav-link" href="#">JUICES</a></li>
      </ul>
    </div>

    <div v-if="isLoading" class="text-center py-5">
      <div class="spinner-border text-warning" role="status"></div>
      <p class="text-muted mt-2">Memuat produk...</p>
    </div>

    <div v-else class="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-4">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </main>
</template>

<style scoped>
.text-theme { color: #f6a132 !important; }
.bg-theme { background-color: #f6a132 !important; }
.category-card {
  background: #fff;
  border-radius: 12px;
  text-align: center;
  padding: 25px 10px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.03);
  border: 1px solid #f9f9f9;
  transition: transform 0.2s;
  cursor: pointer;
}
.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.08);
}
.category-icon {
  font-size: 2rem;
  margin-bottom: 10px;
}
.product-tabs .nav-link {
  color: #888;
  border: none;
  font-weight: 500;
  padding: 5px 15px;
  text-transform: uppercase;
  font-size: 14px;
}
.product-tabs .nav-link.active {
  color: #333;
  border-bottom: 2px solid #f6a132;
  background: transparent;
}
</style>