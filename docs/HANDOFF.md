# tw-income-tax 接手紀錄

> **發布狀態：待 GH 發布員統一建倉發布**
>
> 目標遠端：`peterkuo/tw-income-tax` ｜ 預計正式網址：`https://peterkuo.github.io/tw-income-tax/`
>
> 地區分類：**`(A)` 類硬法規／硬格式地區限定 App** ｜ `data-region="TW"` ｜ 版本標記：**`v001 · Beta`**

## 目標與使用情境

- 提供台灣綜所稅納稅義務人 100% 本機試算「股利 8.5% 合併計稅（上限 8 萬、可退稅） vs 28% 分開計稅」，同步自動計算標準 vs 列舉扣除額擇優、基本生活費差額（薪資特扣不計入比較基準），以及長照／房租特別扣除額的 20%／28% 排富條款。
- 適用裝置：全裝置（手機直向首屏即可見結論與薪資／股利欄位，桌面採左輸入／右固定結論對照表雙欄）。
- 分享歸類（R053）：帶參數設定與結果型工具，主畫面結論卡提供「分享試算結果」與「複製摘要」（含可讀摘要與 `#` 編碼參數連結，不含個資）。

## 使用者已確認的偏好、專案例外及原因

- **(A) 類硬地區限定語系豁免**：依 `../webapp-kit/languages.md`，產品內文 UI 僅提供目標國母語 `zh-TW` 與英文 `en`（`zh-Hant*`/`zh-HK`/`zh-MO` 回退 `zh-TW`，其餘語系回退 `en`）。公開清單用 `tools/directory-names.json` 已填齊全部 18 語系簡短名稱並附註台灣（Taiwan）。
- **Beta 試作標記**：本輪標記為 `v001 · Beta`（`version.js` 維持 `const RELEASE = 'v001';`，頁首與「？」顯示 `v001 · Beta by TaiOne`）。
- **待 GH 發布員統一建倉發布**：本輪依方案 B 自動化批次產線僅完成本機實作、驗收、`catalog.mjs --add tw-income-tax` 登記與乾淨本機 `git commit`，未執行 `gh repo create`、`git push`、Pages 啟用或 `publish-app.mjs --publish`。

## 檔案分工、資料保存、版本與快取機制

- `tax-engine.js`：純計算引擎（零 DOM 依賴），內含財政部 114 年度（2025 所得／2026 報稅）與 115 年度（2026 所得／2027 報稅）免稅額、標準扣除額、薪資特扣上限、級距與基本生活費常數，及排富條款邏輯。
- `app.js`：UI 綁定、貨幣千分位格式、`localStorage`（鍵名 `tw-income-tax.state.v1`，含 `schemaVersion: 1` 與 `try/catch` 容錯）、URL `#` 參數載入與分享、Reset 4.5 秒 Undo Toast（Top Layer `popover="manual"`）與全域錯誤自救橫幅。
- `locales.js`：`zh-TW` / `en` 雙語字典與回退規則。
- `sw.js`：已列入 `./tax-engine.js`，瀏覽器與主畫面獨立快取隔離。
- `offline.html`：由 `tools/prepare-preview.mjs` 內嵌 `style.css`、`version.js`、`tax-engine.js`、`locales.js`、`app.js` 產生，保留低調意見許願箱連結與完整 MIT LICENSE。

## 公開清單資訊（供 GH 發布員與 webApps 使用）

- `slug`：`tw-income-tax`
- `data-region`：`TW`
- `Beta` 標籤：`true`（`v001 · Beta`）
- 目標遠端：`peterkuo/tw-income-tax`（`main` 分支根目錄發布 GitHub Pages）
- `tools/directory-names.json`：已填齊 18 語系簡短名稱並標明台灣。

## 本機預覽、測試、建置及發布指令

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

共用庫檢查：
```sh
node ../webapp-kit/tools/stability-lint.mjs tw-income-tax
node ../webapp-kit/tools/stability-smoke.mjs tw-income-tax
```

## 已測項目與結果、實機待測項目

- `node tools/prepare-preview.mjs`：PASS（產出 `v001` 與同步 `offline.html`）。
- `node --test tools/verify.mjs`：PASS（20/20 tests，涵蓋 `tax-engine.js` 114/115 稅制常數、8.5% 抵減上限與退稅、28% 分開計稅、基本生活費差額、長照／房租 20%/28% 排富條款、(A) 類 `zh-TW`/`en` 回退、18 語系 `directory-names.json`、離線單檔與快取隔離）。
- `node ../webapp-kit/tools/stability-lint.mjs tw-income-tax --strict`：PASS（0 errors, 0 warnings）。
- `node ../webapp-kit/tools/stability-smoke.mjs tw-income-tax`：PASS（5/5 gates：clean-load、corrupt-storage、3 viewports overflow、offline-mode、rapid-clicks）。
- 無頭 Edge 互動／幾何／離線實測：PASS（桌面 `1280×800` 與手機 `390×844` 零溢位、零裁切、零遮擋、全控件通過 `elementFromPoint` Hit-Test、Reset 4.5s Undo 與 `localStorage` 重載還原、`zh-TW`/`en` 切換、`file://` `offline.html` 運作正常）。
- 實機待測項目：iPhone Safari / Android Chrome 實機加入主畫面圖示名稱與離線單檔開啟、GitHub 建倉與 Pages 上線後正式站 GoatCounter 確認（均待 GH 發布員統一處理）。

## 已知限制與下一步

- **待 GH 發布員統一建倉發布**：建立 `peterkuo/tw-income-tax` 公開儲存庫、推送 `main`、啟用 GitHub Pages、確認 `https://peterkuo.github.io/tw-income-tax/` 上線並投遞 `directory-queue`（標記 `data-region="TW"` 與 `Beta`）。
- 轉正式版（移除 `Beta`）前：依 `PERSONA-QA.md` 進行 5 角色黑盒假人驗貨，並視需要評估是否補齊 18 語系或維持 `(A)` 類雙語（依當時規範）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T10:11:22.022Z
- **GitHub 儲存庫**：https://github.com/peterkuo/tw-income-tax（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/tw-income-tax/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs tw-income-tax --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v003 工作版

只修金額輸入被改值。未變更稅表。舊稿已存成整數無法回推，請核對。未提交、未發布。
