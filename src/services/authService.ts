import api from './api'

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'customer'
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

interface AuthData {
  token: string
  user: User
}

export async function login(payload: LoginPayload): Promise<AuthData> {
  const response = await api.post<ApiResponse<AuthData>>('/auth/login', payload)
  const result = response.data.data
  localStorage.setItem('auth_token', result.token)
  return result
}

export async function register(payload: RegisterPayload): Promise<AuthData> {
  const response = await api.post<ApiResponse<AuthData>>('/auth/register', payload)
  const result = response.data.data
  localStorage.setItem('auth_token', result.token)
  return result
}

export async function getProfile(): Promise<User> {
  const response = await api.get<ApiResponse<User>>('/auth/me')
  return response.data.data
}

export function logout(): void {
  localStorage.removeItem('auth_token')
}