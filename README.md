# football-predictor-web

足球賽事「勝平負 (1X2)」預測前端。**React 19 + Vite + TypeScript + Tailwind CSS**，採 mobile-first 響應式設計（RWD），桌機與手機皆適用。

後端專案：`football-predictor-api`（獨立 repo）。前端只呼叫後端 API，不直接接觸上游資料源。

## 需求

- Node.js 20+

## 安裝與啟動

```bash
# 1. 安裝依賴
npm install

# 2. 設定環境變數
copy .env.example .env      # Windows
# cp .env.example .env      # macOS / Linux
# 確認 VITE_API_BASE_URL 指向後端（預設 http://localhost:8000）

# 3. 啟動開發伺服器
npm run dev
```

開啟 http://localhost:5173

## 指令

| 指令 | 說明 |
|------|------|
| `npm run dev` | 開發伺服器（HMR） |
| `npm run build` | 型別檢查 + 產生 production build 至 `dist/` |
| `npm run preview` | 預覽 build 結果 |

## 環境變數

| 變數 | 預設 | 說明 |
|------|------|------|
| `VITE_API_BASE_URL` | `http://localhost:8000` | 後端 API 的 base URL |

## 頁面

- `/` 賽程列表：即將開賽 / 已結束切換，每場顯示 1X2 機率條
- `/match/:matchId` 比賽詳情：主勝 / 和 / 客勝機率、預期進球、最可能比分
- `/standings` 積分榜

## 架構

依 `.cursor/rules/react-19-enterprise.mdc` 的 feature-based 結構與資料層階層（API Client → Service → Hook → UI）：

```
src/
  lib/apiClient.ts          # 傳輸層（fetch + 錯誤對應）
  shared/                   # 共用 types、hooks、UI 元件、格式化
  features/matches/
    index.ts                # 公開 API barrel
    services/               # 呼叫後端的服務層
    hooks/                  # React 綁定（loading/error/data）
    components/             # 展示元件
    pages/                  # 頁面
  App.tsx                   # 路由 + 版面 + ErrorBoundary
  main.tsx                  # 進入點
```

## RWD / 行動裝置

- `index.html` 已設定 `viewport`（含 `viewport-fit=cover`）。
- 版面採 Tailwind mobile-first 斷點（`sm` / `xl`），賽程卡片在手機為單欄、平板雙欄、桌機三欄。
- 積分榜在小螢幕可水平捲動。

## 免責聲明

預測結果僅供參考，非任何投注建議。
