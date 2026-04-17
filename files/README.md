# CPQ Design Language Skill

這是一個設計語言參考庫，可作為 Claude Skill 使用（也可獨立作為設計資源）。

## 📦 包裝內容

- **5 大平台完整設計規範**：Conga、DealHub、AppDirect、Salesforce、Logik.io
- **EBM 醫療 IT 客製化建議**：專為 Wayne 的產品線量身打造的混搭配方
- **完整 CSS 設計 Token**：色彩、字體、間距、陰影、圓角一應俱全
- **文案語言庫（中英對照）**：B2B SaaS 詞彙 + 醫療產業客製
- **4 個可用 HTML 範本**：直接開啟就能使用，也能作為起手式

## 🚀 快速開始

### 方法 1：作為 Claude Skill 使用

1. 將整個 `cpq-design-language/` 資料夾複製到 Claude 的 skills 目錄
2. 在對話中提到「AgileRIS 設計」「一頁式 DM」「經銷商平台」等關鍵字時，Claude 會自動載入本 Skill

### 方法 2：作為獨立設計資源使用

1. 直接開啟 `templates/` 下的 HTML 檔案在瀏覽器查看
2. 複製 `references/design-tokens.md` 的 CSS 變數到您的專案
3. 參考 `references/copywriting-language.md` 撰寫行銷文案

## 📂 檔案導覽

```
cpq-design-language/
│
├── SKILL.md                          ← 主入口，Claude Skill 格式
├── README.md                         ← 您正在閱讀
│
├── references/                       ← 設計規範參考文件
│   ├── conga-style.md               企業深藍風格完整指南
│   ├── dealhub-style.md             現代 SaaS 紫紅漸層指南
│   ├── appdirect-style.md           Marketplace 亮藍電商指南
│   ├── salesforce-style.md          天藍雲朵品牌友善指南
│   ├── logik-style.md               技術極客深色螢光指南
│   ├── design-tokens.md             ⭐ 所有平台 CSS 變數總表（必讀）
│   ├── copywriting-language.md      ⭐ 中英文案詞彙庫（必讀）
│   └── medical-it-adaptation.md     ⭐ EBM 醫療客製建議（必讀）
│
├── assets/
│   └── color-palettes.json          程式化可讀取的色票資料
│
└── templates/                        可直接使用的 HTML 範本
    ├── hybrid-ebm.html              ⭐ EBM 醫療混搭風（最推薦起手式）
    ├── conga-landing.html           企業級 Landing Page
    ├── dealhub-guided.html          引導式問答流程（適用 EPS Pi）
    └── appdirect-catalog.html       卡片式產品型錄（適用六產品型錄）
```

## 🎨 風格快速對照

| 場景 | 推薦範本 | 說明 |
|------|---------|------|
| AgileRIS 一頁式 DM | `hybrid-ebm.html` | 四大賣點卡片 + 產品線 |
| EPS Pi IPQN 引導頁 | `dealhub-guided.html` | 多步驟問答流程 |
| 經銷商商品型錄 | `appdirect-catalog.html` | 6 產品卡片網格 |
| 企業級解決方案頁 | `conga-landing.html` | 正式、穩重、權威 |

## 🔧 客製化流程

### 建立新的 AgileRIS 行銷頁？

1. 複製 `templates/hybrid-ebm.html` 為起點
2. 讀取 `references/medical-it-adaptation.md` 檢查醫療產業注意事項
3. 參考 `references/copywriting-language.md` 微調中英文案
4. 如需調整色彩，查詢 `references/design-tokens.md`

### 建立新的經銷商入口？

1. 複製 `templates/appdirect-catalog.html`
2. 查閱 `references/appdirect-style.md` 了解 Marketplace 設計原則
3. 修改 `assets/color-palettes.json` 中的產品色系以符合 EBM 品牌

### 建立新的引導式報價流程？

1. 複製 `templates/dealhub-guided.html`
2. 閱讀 `references/dealhub-style.md` 中的 guided selling 章節
3. 擴充問答步驟（目前範本為 4 步驟）

## ⚠️ 使用注意

- **Salesforce 吉祥物**（Astro、Codey 等）受商標保護，不可直接複製
- **醫療 B2B 產業**應避免過度使用 Logik.io 的螢光深色風
- **漸層效果**適用於 DealHub/Hero 區域，但 Conga/企業級場景應節制使用
- **文案語氣**若面向醫院 IT 採購，請使用正式詞彙，避免矽谷式口語

## 📊 設計風格光譜

```
    嚴謹 ────────────────────────── 活潑
     │                             │
   Conga    EBM-Medical   DealHub  AppDirect
   (深藍)    (混搭)         (紫紅)    (亮藍)
                                        
                        Logik.io (極客風) ─┘
                                       
                        Salesforce ─────────┘
                        (天藍雲朵)
```

## 🔗 延伸資源

若需查詢最新官方設計趨勢，可造訪：
- https://conga.com
- https://dealhub.io
- https://appdirect.com
- https://salesforce.com
- https://logik.io

## 📝 版本資訊

- **版本**：1.0.0
- **建立日期**：2026-04-17
- **建立者**：Claude for Wayne @ EBM Technologies
- **適用場景**：醫療 IT、CPQ 系統、B2B SaaS、經銷商平台
