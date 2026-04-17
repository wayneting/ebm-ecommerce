import { apiClient } from '../client'
import type { LoginRequest } from '@/types/api'

/**
 * Auth endpoints — 對應 api.json 的 Auth tag
 *
 * POST /api/auth/login
 * POST /api/auth/logout
 * POST /api/auth/me
 * POST /api/auth/forgot-password
 */
export const authApi = {
  login: (body: LoginRequest) =>
    apiClient.post<{ success: boolean }>('/api/auth/login', body),

  logout: () =>
    apiClient.post<void>('/api/auth/logout', {}),

  me: () =>
    apiClient.post<{ UserID: string; Name: string }>('/api/auth/me', {}),

  forgotPassword: (body: { UserID: string }) =>
    apiClient.post<void>('/api/auth/forgot-password', body),
}
