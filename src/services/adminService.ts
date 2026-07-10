import api from './api'

export async function getAdminOrders(params?: Record<string, any>) {
  const response = await api.get('/admin/orders', { params })
  return response.data
}

export async function getSalesReport(params?: Record<string, any>) {
  const response = await api.get('/admin/reports/sales', { params })
  return response.data
}