# EBM Technologies · 電子商務平台前端

Vue 3 + TypeScript + Vite + Tailwind CSS v4 · 對接 EBMECAPI v1 (.NET WebAPI)

---

## 🚀 快速啟動

```bash
# 1. 安裝依賴（第一次或 package.json 改動後）
npm install

# 2. 啟動 dev server（預設 :5173）
npm run dev

# 3. build 生產版
npm run build

# 4. 型別檢查 / lint / format
npm run type-check
npm run lint
npm run format
```

後端 .NET WebAPI 預設跑在 `localhost:5000`。如果你家的埠不同，改 `vite.config.ts` 的 `server.proxy['/ECAPI'].target`。

---

## 📂 目錄結構

```
ebm-ecommerce-frontend/
├── public/                       # 靜態資源
├── src/
│   ├── assets/
│   │   └── main.css             # Tailwind v4 + EBM design tokens（@theme）
│   ├── components/
│   │   ├── ui/                  # 通用 UI 元件（Ebm 開頭）
│   │   │   ├── EbmButton.vue
│   │   │   ├── EbmCard.vue
│   │   │   └── EbmInput.vue
│   │   └── commerce/            # EBM 特有商務元件（下階段實作）
│   │       └── （Dongle / Module / Cart / Order ...）
│   ├── views/
│   │   ├── HomeView.vue         # AgileRIS Landing
│   │   ├── StyleguideView.vue   # UI Kit 展示頁
│   │   └── LoginView.vue        # 登入
│   ├── router/
│   │   └── index.ts             # Vue Router 4 設定
│   ├── types/
│   │   └── api.ts               # EBMECAPI TypeScript 型別（從 api.json 手動提取）
│   ├── api/
│   │   ├── client.ts            # fetch wrapper，base = /ECAPI
│   │   └── endpoints/
│   │       └── auth.ts          # auth 端點
│   ├── App.vue
│   ├── main.ts
│   └── env.d.ts
├── index.html
├── vite.config.ts               # Vite + Tailwind v4 plugin + proxy to .NET
├── package.json
└── tsconfig.*.json
```

---

## 🎨 設計系統

### 單一資料源

三個地方共用同一份 design tokens：

1. **`cpq-design-language` skill** — 文件規範（`references/design-tokens.md`）
2. **`../components.html`** — 互動視覺展示（Living Styleguide，11 章）
3. **`src/assets/main.css`** — Vue 專案運行時的 tokens（`@theme` block）

三者**必須保持同步**。改 tokens 時，三個地方都要改。

### Tailwind utility 使用

Tailwind v4 會自動從 `@theme` 的 CSS vars 產出 utility class：

```vue
<!-- ✅ 用 Tailwind utility -->
<div class="bg-ebm-primary text-white rounded-xl shadow-ebm">
  ...
</div>

<!-- ✅ 需要動態值時用 CSS var -->
<div :style="{ background: isHighlighted ? 'var(--color-ebm-cta)' : 'var(--color-ebm-bg)' }">
  ...
</div>
```

### 新增元件的流程

1. 先到 `components.html` 的對應章節看規範（視覺 + snippet）
2. 在 `src/components/ui/` 新增 `Ebm*.vue`（命名規約）
3. 用 `withDefaults(defineProps<Props>(), {...})` 做 props
4. 在 `src/views/StyleguideView.vue` 加一個 demo 區塊
5. 不要寫 scoped CSS — 能用 Tailwind utility 就用

---

## 🔌 與 .NET WebAPI 對接

### 基本用法

```ts
import { authApi } from '@/api/endpoints/auth'

// POST /ECAPI/api/auth/login
const result = await authApi.login({
  UserID: 'ebm_admin',
  Password: '••••••••'
})
```

### 新增端點模組

把 `api.json` 的 tags 各自拆成一個檔：

```
src/api/endpoints/
├── auth.ts              ✅ 已建
├── admin-product.ts     ⏳ TODO（16 endpoints）
├── buy-product.ts       ⏳ TODO（10 endpoints）
├── order.ts             ⏳ TODO
├── shopping-cart.ts     ⏳ TODO
├── user.ts              ⏳ TODO
├── warehouse.ts         ⏳ TODO（Dongle 管理）
├── register.ts          ⏳ TODO
├── product-set.ts       ⏳ TODO
└── report.ts            ⏳ TODO
```

### 自動產 TypeScript 型別（建議）

`src/types/api.ts` 目前只手動維護核心 schemas。正式開發時建議接入 openapi-typescript：

```bash
npm install -D openapi-typescript

# 從 api.json 產全套型別
npx openapi-typescript ../api.json -o src/types/api.generated.ts
```

然後在 `src/types/api.ts` 改成 `export * from './api.generated'`。

---

## 🚢 部署到 Google Cloud Run

完整指南：[**DEPLOY.md**](./DEPLOY.md)

快速摘要 — 第一次設定後，每次部署只要一行：

```bash
./deploy.sh
```

本目錄下已備妥：
- `Dockerfile` — multi-stage（Node 22 build + nginx serve）
- `nginx.conf` — SPA fallback + `/ECAPI/*` 反向代理 placeholder
- `.dockerignore` — 排除 node_modules / dist / secrets
- `deploy.sh` — 一鍵部署（Cloud Build + Cloud Run）
- `cloudbuild.yaml` — GitHub 自動 CI/CD（選用）

---

## 📋 下一步（Phase 3 Step 2+）

- [x] ~~建立 Vue 3 專案骨架~~（Step 1 · 完成）
- [x] ~~準備前端部署資源~~（Step 2 · 完成）
- [ ] 跑過一次 `./deploy.sh` 驗證 Cloud Run 流程
- [ ] `.NET` 後端建 repo + Dockerfile
- [ ] 接入 openapi-typescript 自動產型別
- [ ] 實作 Pinia store（auth / cart / product）
- [ ] 實作 Commerce 元件：DongleSelector / ModulePriceConfigurator / CartItem
- [ ] 實作 Admin 後台 layout（仿 components.html Ch11.5）
- [ ] 實作 Admin 產品列表（仿 components.html Ch08）
- [ ] 實作 IPQN 引導式報價流程（仿 components.html Ch06.4 Step Indicator）
- [ ] 加 i18n（中英切換）
- [ ] 加 Vitest 單元測試
- [ ] 加 Playwright E2E 測試

---

## 🧹 家務整理

**重要**：上一輪在 `EBM EBMtech 電子商務平臺/ebm-ecommerce/` 有一個 scaffold 失敗的半成品資料夾（create-vue 在 Cowork bindfs 上 unlink 受限）。這個資料夾**不是**正式專案。請本機執行：

```bash
cd "EBM EBMtech 電子商務平臺"
rm -rf ebm-ecommerce
```

正式專案目錄是 **`frontend/`**（與此 README 並排的這個目錄）。

---

## 📚 參考

- Vue 3 Composition API: https://vuejs.org/
- Tailwind CSS v4: https://tailwindcss.com/
- Pinia: https://pinia.vuejs.org/
- Vue Router 4: https://router.vuejs.org/
- cpq-design-language skill: `../files/cpq-design-language.zip`
- EBMECAPI Swagger: `../api.json`
- Living Styleguide: `../components.html`（11 章完整規範）
