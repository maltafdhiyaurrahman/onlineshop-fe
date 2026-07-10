<script setup lang="ts">
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import { logout } from '../services/authService'

const router = useRouter()

function handleLogout() {
  logout()
  Swal.fire({
    icon: 'success',
    title: 'Berhasil keluar dari panel Admin',
    showConfirmButton: false,
    timer: 1500,
  }).then(() => {
    router.push('/login')
  })
}
</script>

<template>
  <div class="admin-wrapper">
    <nav class="navbar navbar-expand-lg navbar-dark navbar-custom py-2">
      <div class="container-fluid px-0">
        <div class="navbar-brand-box d-flex align-items-center">
          <router-link class="navbar-brand fw-bold d-flex flex-column lh-1" to="/admin">
            <span class="fs-4"><i class="bi bi-box-fill text-success"></i> WH</span>
            <span style="font-size: 10px; font-weight: normal;">Integrate your dream</span>
          </router-link>
        </div>

        <div class="d-flex flex-grow-1 justify-content-between align-items-center px-3">
          <button class="btn btn-link text-white text-decoration-none fs-5 p-0">
            <i class="bi bi-list"></i>
          </button>

          <div class="d-flex align-items-center gap-3">
            <div class="input-group input-group-sm">
              <span class="input-group-text search-bar"><i class="bi bi-search"></i></span>
              <input type="text" class="form-control search-bar" placeholder="Search...">
            </div>
            <a href="#" class="text-white fs-5"><i class="bi bi-bell"></i></a>
            <a href="#" class="text-white fs-5" @click.prevent="handleLogout"><i class="bi bi-person-circle"></i></a>
          </div>
        </div>
      </div>
    </nav>

    <div class="d-flex">
      <div class="sidebar p-3 d-none d-lg-block">
        <div class="sidebar-heading">AWH<br>Dashboard</div>
        <ul class="nav flex-column mb-4">
          <li class="nav-item">
            <router-link class="nav-link nav-link-custom d-flex align-items-center gap-2" to="/admin">
              <i class="bi bi-house-door"></i> Dashboard
            </router-link>
          </li>
        </ul>

        <div class="sidebar-heading">PAGES<br>Prebuild Pages</div>
        <ul class="nav flex-column">
          <li class="nav-item">
            <router-link class="nav-link nav-link-custom d-flex align-items-center gap-2" to="/admin/products">
              <i class="bi bi-layout-text-window"></i> Master Barang
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link nav-link-custom d-flex align-items-center gap-2" to="/admin/orders">
              <i class="bi bi-shield-check"></i> Data Transaksi
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link nav-link-custom d-flex align-items-center gap-2" to="/admin/reports/sales">
              <i class="bi bi-bar-chart"></i> Laporan Penjualan
            </router-link>
          </li>
        </ul>
      </div>

      <div class="flex-grow-1 p-4">
        <router-view />
      </div>
    </div>
  </div>
</template>

<style scoped>
.navbar-custom {
  background-color: #3b71fe;
}
.navbar-brand-box {
  width: 250px;
  padding-left: 1rem;
}
.search-bar {
  background-color: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
}
.search-bar::placeholder {
  color: rgba(255, 255, 255, 0.7);
}
.sidebar {
  width: 250px;
  min-height: calc(100vh - 56px);
  background-color: #ffffff;
  border-right: 1px solid #eaeaea;
}
.nav-link-custom {
  color: #555;
  font-weight: 500;
  padding: 10px 15px;
  border-radius: 8px;
  margin-bottom: 5px;
}
.nav-link-custom:hover, .nav-link-custom.active {
  background-color: #eaf1ff;
  color: #0d6efd;
}
.sidebar-heading {
  font-size: 0.75rem;
  font-weight: 700;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 20px;
  margin-bottom: 10px;
}
.card-stat {
  border: none;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.03);
}
</style>