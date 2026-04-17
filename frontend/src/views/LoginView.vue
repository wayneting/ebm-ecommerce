<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import EbmButton from '@/components/ui/EbmButton.vue'
import EbmInput from '@/components/ui/EbmInput.vue'

const router = useRouter()
const auth = useAuthStore()

const userID = ref('')
const password = ref('')
const rememberMe = ref(false)
const errorMsg = ref('')

async function handleLogin() {
  errorMsg.value = ''
  if (!userID.value || !password.value) {
    errorMsg.value = '請輸入帳號與密碼'
    return
  }
  try {
    await auth.login(userID.value, password.value)
    await router.push('/app')
  } catch (e) {
    errorMsg.value = e instanceof Error ? e.message : '登入失敗，請稍後再試'
  }
}
</script>

<template>
  <div class="min-h-[calc(100vh-140px)] flex items-center justify-center px-6 py-12">
    <div class="bg-white rounded-xl border border-ebm-border shadow-ebm p-8 w-full max-w-md">
      <div class="text-center mb-6">
        <div class="text-2xl font-extrabold text-ebm-primary">EBM Technologies</div>
        <div class="text-sm text-ebm-text-muted mt-1">電子商務管理平台</div>
      </div>

      <form class="space-y-5" @submit.prevent="handleLogin">
        <EbmInput
          v-model="userID"
          label="使用者帳號"
          required
          placeholder="任何帳號都可以登入（mock 模式）"
          autocomplete="username"
        />

        <div>
          <div class="flex justify-between mb-1.5">
            <label class="text-sm font-semibold text-ebm-primary">密碼</label>
            <a href="#" class="text-xs text-ebm-accent hover:underline">忘記密碼？</a>
          </div>
          <EbmInput
            v-model="password"
            type="password"
            required
            placeholder="••••••••"
            autocomplete="current-password"
          />
        </div>

        <label class="flex items-center gap-2 cursor-pointer">
          <input v-model="rememberMe" type="checkbox" class="h-4 w-4 rounded accent-ebm-accent">
          <span class="text-sm text-ebm-text-muted">保持登入</span>
        </label>

        <div
          v-if="errorMsg"
          class="text-sm text-ebm-error bg-red-50 border border-red-200 rounded-lg px-3 py-2"
        >
          {{ errorMsg }}
        </div>

        <EbmButton
          type="submit"
          variant="primary"
          :loading="auth.loading"
          full-width
        >
          {{ auth.loading ? '登入中…' : '登入' }}
        </EbmButton>

        <div class="text-center text-xs text-ebm-text-muted bg-amber-50 border border-amber-200 rounded-lg p-3 mt-4">
          🧪 <strong>Mock 模式</strong> — 目前未接後端，任何帳密都能登入，資料不會持久化
        </div>
      </form>

      <div class="text-center text-xs text-ebm-text-muted mt-6 pt-6 border-t border-ebm-border">
        還沒有帳號？<a href="#" class="text-ebm-accent hover:underline">申請註冊</a>
      </div>
    </div>
  </div>
</template>
