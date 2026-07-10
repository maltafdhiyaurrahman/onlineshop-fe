<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { register, getProfile } from '../../services/authService'

const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const passwordConfirmation = ref('')
const loading = ref(false)
const error = ref('')

async function handleSubmit() {
  loading.value = true
  error.value = ''

  if (password.value !== passwordConfirmation.value) {
    error.value = 'Password confirmation does not match.'
    loading.value = false
    return
  }

  try {
    await register({
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirmation.value,
    })
    const user = await getProfile()
    if (user.role === 'admin') {
      router.push('/admin')
    } else {
      router.push('/')
    }
  } catch (err: any) {
    const msg = err?.response?.data?.message
    if (msg) {
      error.value = msg
    } else {
      const errors = err?.response?.data?.errors
      if (errors) {
        error.value = Object.values(errors).flat().join(', ')
      } else {
        error.value = 'Registration failed. Please try again.'
      }
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-vh-100 d-flex align-items-center justify-content-center bg-light px-3 py-4">
    <div class="card shadow-sm" style="max-width: 480px; width: 100%;">
      <div class="card-body p-4 p-md-5">
        <div class="text-center mb-4">
          <h1 class="display-6" style="font-family: cursive; color: #f6a132;">Altaf Store</h1>
          <p class="text-muted">Create your account</p>
        </div>

        <div v-if="error" class="alert alert-danger py-2 small" role="alert">
          {{ error }}
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="mb-3">
            <label for="name" class="form-label">Name</label>
            <input id="name" v-model="name" type="text" class="form-control" placeholder="Your full name" required />
          </div>

          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input id="email" v-model="email" type="email" class="form-control" placeholder="name@example.com" required />
          </div>

          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input id="password" v-model="password" type="password" class="form-control" placeholder="Min. 8 characters" required minlength="8" />
          </div>

          <div class="mb-4">
            <label for="passwordConfirmation" class="form-label">Confirm Password</label>
            <input id="passwordConfirmation" v-model="passwordConfirmation" type="password" class="form-control" placeholder="Repeat your password" required />
          </div>

          <button
            type="submit"
            class="btn w-100 py-2"
            style="background-color: #ffca40; color: #fff; font-weight: bold; border: none;"
            :disabled="loading"
          >
            <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status"></span>
            {{ loading ? 'Loading...' : 'Register' }}
          </button>
        </form>

        <p class="text-center text-muted mt-4 mb-0 small">
          Already have an account?
          <router-link to="/login" class="text-decoration-none" style="color: #f6a132;">Sign in</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.btn:disabled {
  opacity: 0.7;
}
</style>