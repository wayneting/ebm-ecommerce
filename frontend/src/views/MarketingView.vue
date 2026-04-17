<script setup lang="ts">
/**
 * MarketingView — 未登入首頁（原 HomeView 內容）
 * AgileRIS 行銷 landing，搬自 Phase 3 Step 1 的 HomeView.vue
 */
import EbmButton from '@/components/ui/EbmButton.vue'
import EbmCard from '@/components/ui/EbmCard.vue'

interface Pillar {
  id: string
  icon: string
  iconBg: string
  iconColor: string
  title: string
  desc: string
}

const pillars: Pillar[] = [
  { id: 'time',     icon: '⏰', iconBg: '#E0F2FE', iconColor: '#00A1E0', title: '時間自由',   desc: '雲端架構不受時間限制，24 小時隨時存取報告與影像資料。' },
  { id: 'location', icon: '📍', iconBg: '#DCFCE7', iconColor: '#22C55E', title: '地點自由',   desc: '任何裝置、任何地點都能無縫接軌工作，行動辦公不中斷。' },
  { id: 'learning', icon: '🎯', iconBg: '#FFEDD5', iconColor: '#F76E11', title: '零學習曲線', desc: '直覺化介面設計，放射師即學即用，無需冗長訓練課程。' },
  { id: 'efficiency', icon: '⚡', iconBg: '#EDE9FE', iconColor: '#6B46C1', title: '效率倍增', desc: '智能工作流程自動化，報告產製速度較傳統系統提升 70%。' },
]

const certifications = ['HIPAA 合規', 'DICOM 3.0', 'ISO 27001', 'FDA Class II']
</script>

<template>
  <!-- Hero -->
  <section class="bg-ebm-gradient-hero text-white relative overflow-hidden">
    <div class="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none"
      style="background: radial-gradient(circle, rgba(0,161,224,0.15), transparent 70%);" />
    <div class="max-w-7xl mx-auto px-6 py-24 relative z-10">
      <div class="inline-block px-3 py-1 rounded-full text-xs font-medium border mb-6"
        style="background:rgba(0,161,224,0.15); border-color:rgba(0,161,224,0.3); color:#7DD3FC">
        🚀 專為現代放射科打造
      </div>
      <h1 class="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-5 max-w-3xl">
        零學習曲線的<br>雲原生放射資訊系統
      </h1>
      <p class="text-lg md:text-xl text-white/85 leading-relaxed mb-8 max-w-2xl">
        AgileRIS 讓放射師隨時隨地，無需訓練即上手。從報告產製到影像存取，一站式完成現代放射科所有工作流程。
      </p>
      <div class="flex gap-3 flex-wrap">
        <RouterLink to="/login">
          <EbmButton variant="primary">預約實機展示</EbmButton>
        </RouterLink>
        <EbmButton variant="outline-white">下載產品型錄</EbmButton>
      </div>

      <div class="mt-14 pt-8 border-t border-white/15">
        <div class="text-xs uppercase tracking-widest text-white/60 mb-3">合規認證</div>
        <div class="flex gap-3 flex-wrap">
          <div v-for="c in certifications" :key="c"
            class="px-4 py-1.5 border border-white/20 rounded-md text-sm font-semibold text-white/90">
            {{ c }}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Four Pillars -->
  <section class="max-w-7xl mx-auto px-6 py-20">
    <header class="text-center max-w-2xl mx-auto mb-14">
      <div class="text-ebm-accent text-sm font-semibold uppercase tracking-widest mb-3">核心價值</div>
      <h2 class="text-4xl font-extrabold text-ebm-primary tracking-tight mb-4">為什麼選擇 AgileRIS</h2>
      <p class="text-lg text-ebm-text-muted">四大核心優勢，重新定義現代放射科的工作方式</p>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <EbmCard v-for="p in pillars" :key="p.id" hoverable>
        <div class="h-14 w-14 rounded-xl flex items-center justify-center text-3xl mb-5"
          :style="{ background: p.iconBg, color: p.iconColor }">
          {{ p.icon }}
        </div>
        <h3 class="text-xl font-bold text-ebm-primary mb-2">{{ p.title }}</h3>
        <p class="text-sm text-ebm-text-muted leading-relaxed">{{ p.desc }}</p>
      </EbmCard>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="py-20 px-6" style="background: linear-gradient(135deg, #F8FAFC 0%, #E0F2FE 100%);">
    <div class="max-w-3xl mx-auto text-center">
      <h2 class="text-4xl font-extrabold text-ebm-primary tracking-tight mb-3">
        準備好讓放射科進入雲端時代了嗎？
      </h2>
      <p class="text-lg text-ebm-text-muted mb-8">
        加入超過 200 家醫療院所的行列，體驗零學習曲線的新一代放射資訊系統。
      </p>
      <div class="flex gap-3 justify-center flex-wrap">
        <RouterLink to="/login">
          <EbmButton variant="primary">立即登入體驗</EbmButton>
        </RouterLink>
        <EbmButton variant="secondary">聯絡業務顧問</EbmButton>
      </div>
    </div>
  </section>
</template>
