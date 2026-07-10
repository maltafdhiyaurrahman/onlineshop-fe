import { createRouter, createWebHistory } from 'vue-router'
import { getProfile } from '../services/authService'

import AuthLayout from '../layouts/AuthLayout.vue'
import CustomerLayout from '../layouts/CustomerLayout.vue'
import AdminLayout from '../layouts/AdminLayout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: CustomerLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('../views/CustomerHome.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: '/checkout',
          name: 'checkout',
          component: () => import('../views/Checkout.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: '/orders',
          name: 'orders',
          component: () => import('../views/OrderHistory.vue'),
          meta: { requiresAuth: true },
        },
      ],
    },
    {
      path: '/auth',
      component: AuthLayout,
      children: [
        {
          path: '/login',
          name: 'login',
          component: () => import('../views/auth/Login.vue'),
        },
        {
          path: '/register',
          name: 'register',
          component: () => import('../views/auth/Register.vue'),
        },
      ],
    },
    {
      path: '/admin',
      component: AdminLayout,
      redirect: '/admin',
      meta: { requiresAdmin: true },
      children: [
        {
          path: '',
          name: 'admin',
          component: () => import('../views/admin/AdminDashboard.vue'),
        },
        {
          path: 'products',
          name: 'admin-products',
          component: () => import('../views/admin/AdminProducts.vue'),
        },
        {
          path: 'orders',
          name: 'admin-orders',
          component: () => import('../views/admin/AdminOrders.vue'),
        },
        {
          path: 'reports/sales',
          name: 'admin-sales',
          component: () => import('../views/admin/AdminSales.vue'),
        },
      ],
    },
  ],
})

router.beforeEach(async (to, _from, next) => {
  const token = localStorage.getItem('auth_token')
  const isAuthPage = to.name === 'login' || to.name === 'register'

  if (isAuthPage && token) {
    return next('/')
  }

  if (to.meta.requiresAuth) {
    if (!token) return next('/login')
  }

  if (to.matched.some((record) => record.meta.requiresAdmin)) {
    if (!token) return next('/login')
    try {
      const user = await getProfile()
      if (user.role !== 'admin') return next('/')
    } catch {
      localStorage.removeItem('auth_token')
      return next('/login')
    }
  }

  next()
})

export default router