<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import EbmButton from '@/components/ui/EbmButton.vue'

const auth = useAuthStore()
const cart = useCartStore()
const route = useRoute()

onMounted(() => auth.autoLoginForDemo())

const inApp = computed(() => route.path.startsWith('/app'))
const inAdmin = computed(() => route.path.startsWith('/admin'))
// Admin 頁自帶 layout，不顯示頂部 nav
const showGlobalChrome = computed(() => !inAdmin.value)
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Global Top Nav（Admin 頁面不顯示） -->
    <header v-if="showGlobalChrome" class="bg-white border-b border-ebm-border sticky top-0 z-20">
      <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <RouterLink :to="auth.isLoggedIn ? '/app' : '/'" class="text-xl font-extrabold text-ebm-primary tracking-tight">
          EBM Technologies
        </RouterLink>

        <!-- 未登入 nav -->
        <nav v-if="!auth.isLoggedIn" class="flex items-center gap-6">
          <RouterLink to="/" class="text-sm font-medium text-ebm-text-muted hover:text-ebm-primary" active-class="text-ebm-primary">首頁</RouterLink>
          <RouterLink to="/styleguide" class="text-sm font-medium text-ebm-text-muted hover:text-ebm-primary" active-class="text-ebm-primary">元件規範</RouterLink>
          <RouterLink to="/login">
            <EbmButton variant="primary" size="sm">登入</EbmButton>
          </RouterLink>
        </nav>

        <!-- 登入後 nav -->
        <nav v-else class="flex items-center gap-5">
          <RouterLink to="/app" class="text-sm font-medium text-ebm-text-muted hover:text-ebm-primary" active-class="text-ebm-primary">儀表板</RouterLink>
          <RouterLink to="/app/products" class="text-sm font-medium text-ebm-text-muted hover:text-ebm-primary" active-class="text-ebm-primary">產品</RouterLink>
          <RouterLink to="/app/dongles" class="text-sm font-medium text-ebm-text-muted hover:text-ebm-primary" active-class="text-ebm-primary">Dongle</RouterLink>
          <RouterLink to="/app/orders" class="text-sm font-medium text-ebm-text-muted hover:text-ebm-primary" active-class="text-ebm-primary">訂單</RouterLink>
          <RouterLink to="/app/cart" class="text-sm font-medium text-ebm-text-muted hover:text-ebm-primary relative" active-class="text-ebm-primary">
            購物車
            <span v-if="cart.itemCount > 0" class="absolute -top-2 -right-3 h-5 w-5 rounded-full bg-ebm-cta text-white text-xs font-bold flex items-center justify-center">
              {{ cart.itemCount }}
            </span>
          </RouterLink>
          <RouterLink to="/app/account" class="text-sm font-medium text-ebm-text-muted hover:text-ebm-primary" active-class="text-ebm-primary">帳戶</RouterLink>

          <!-- Admin 入口（只對 admin 顯示；Demo 模式隨時都顯示以方便測試） -->
          <RouterLink to="/admin" class="text-sm font-medium text-ebm-cta hover:text-ebm-cta-hover" active-class="text-ebm-cta-hover">
            🛠 後台
          </RouterLink>

          <div class="flex items-center gap-3 pl-4 border-l border-ebm-border">
            <div class="h-8 w-8 rounded-full bg-ebm-accent flex items-center justify-center text-white text-sm font-bold">
              {{ auth.user?.displayName?.[0] ?? 'U' }}
            </div>
            <button class="text-xs text-ebm-text-muted hover:text-ebm-error" @click="auth.logout()">登出</button>
          </div>
        </nav>
      </div>
    </header>

    <!-- Page content -->
    <main class="flex-1">
      <RouterView />
    </main>

    <!-- Footer（非 app / admin 頁才顯示） -->
    <footer v-if="!inApp && !inAdmin" class="bg-ebm-primary text-white/70 mt-auto">
      <div class="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center text-sm flex-wrap gap-3">
        <div>© 2026 EBM Technologies</div>
        <div class="text-xs text-white/50">Vue 3 · TypeScript · Tailwind CSS v4 · EBMECAPI v1</div>
      </div>
    </footer>
  </div>
</template>
