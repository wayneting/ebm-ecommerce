import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockUser } from '@/mocks/user'
import type { User } from '@/types/models'

/**
 * Auth Store — 目前 mock，未來換 real API 只改 action 實作
 */
export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const loading = ref(false)

  const isLoggedIn = computed(() => user.value !== null)

  async function login(userId: string, password: string) {
    loading.value = true
    // Mock：任何帳密都成功（真實環境會打 /api/auth/login）
    await new Promise((r) => setTimeout(r, 400))
    if (!userId || !password) {
      loading.value = false
      throw new Error('帳號或密碼不能為空')
    }
    user.value = { ...mockUser, userId }
    loading.value = false
  }

  async function logout() {
    await new Promise((r) => setTimeout(r, 100))
    user.value = null
  }

  async function refreshMe() {
    // Mock：不打 API，保持當前 user
    return user.value
  }

  // Demo 用：進入頁面時直接認 mock user，避免每次都要登入
  // 真實環境把這行拿掉
  function autoLoginForDemo() {
    if (!user.value) user.value = { ...mockUser }
  }

  return { user, loading, isLoggedIn, login, logout, refreshMe, autoLoginForDemo }
})
