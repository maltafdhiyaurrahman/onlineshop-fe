<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login, getProfile } from '../../services/authService'

const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function handleSubmit() {
  loading.value = true
  error.value = ''

  try {
    await login({ email: email.value, password: password.value })
    const user = await getProfile()
    if (user.role === 'admin') {
      router.push('/admin')
    } else {
      router.push('/')
    }
  } catch (err: any) {
    error.value = err?.response?.data?.message || 'Login gagal. Periksa email dan password Anda.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-vh-100 d-flex align-items-center justify-content-center bg-light px-3">
    <div class="card shadow-sm" style="max-width: 420px; width: 100%;">
      <div class="card-body p-4 p-md-5">
        <div class="text-center mb-4">
          <h1 class="display-6" style="font-family: cursive; color: #f6a132;">Altaf Store</h1>
          <p class="text-muted">Sign in to your account</p>
        </div>

        <div v-if="error" class="alert alert-danger py-2 small" role="alert">
          {{ error }}
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input
              id="email"
              v-model="email"
              type="email"
              class="form-control"
              placeholder="name@example.com"
              required
              autocomplete="email"
            />
          </div>

          <div class="mb-4">
            <label for="password" class="form-label">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              class="form-control"
              placeholder="Enter your password"
              required
              autocomplete="current-password"
            />
          </div>

          <button
            type="submit"
            class="btn w-100 py-2"
            style="background-color: #ffca40; color: #fff; font-weight: bold; border: none;"
            :disabled="loading"
          >
            <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status"></span>
            {{ loading ? 'Loading...' : 'Sign In' }}
          </button>
        </form>

        <p class="text-center text-muted mt-4 mb-0 small">
          Don't have an account?
          <router-link to="/register" class="text-decoration-none" style="color: #f6a132;">Register</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.btn:active {
  background-color: #e5b438 !important;
}
</style>