# 創協綠能工程有限公司｜官網部署與表單串接指南

這個資料夾內含可直接部署的靜態網站（index.html + styles.css + script.js），支援 **GitHub Pages / Netlify / Vercel** 三種主機。
同時內建兩種表單串接方式：
1) **Netlify Forms**（無程式、零設定，部署在 Netlify 即自動接收表單）。
2) **Google Apps Script（GAS）Web App**（適用 GitHub Pages 或 Vercel；可以寫入 Google Sheet 並寄信通知）。

---

## 一、部署

### 方案 A：GitHub Pages
1. 在 GitHub 建立新 repo（例如 `cx-green-site`）。
2. 將本資料夾全部檔案上傳（或用 `git push`）。
3. 進入 repo 的 **Settings → Pages**：
   - Source 選 `Deploy from a branch`
   - Branch 選 `main`（或 `master`）與 `/root`
4. 等待 1～3 分鐘，網站會出現在 `https://<你的帳號>.github.io/cx-green-site/`。

> 表單串接：GitHub Pages 無伺服器，請使用「GAS Web App」方式（見下方二、B）。

### 方案 B：Netlify（推薦，因可直接吃表單）
1. 登入 Netlify → `Add new site` → `Deploy manually`（拖曳整個資料夾上傳），或連結 GitHub 自動部署。
2. 部署完成後，網址會是 `https://xxxxx.netlify.app/`。
3. 表單會自動生效（我們已在 `<form>` 加上 `data-netlify="true"`）。
4. 在 Netlify 後台 **Forms** 可見 submissions，也可設定 Email 通知或 Zapier/Make 串接。

### 方案 C：Vercel
1. 登入 Vercel → `Add New...` → `Project` → Import 你的 GitHub repo（或 `Deploy` 上傳）。
2. Vercel 會讀取 `vercel.json` 以靜態方式部署。
3. 網站將在 `https://cx-green-site.vercel.app/`（或專案隨機域名）。

> 表單串接：Vercel 無內建表單，請使用「GAS Web App」方式（見下方二、B）。

---

## 二、表單串接

### A. Netlify Forms（當網站部署在 Netlify 時自動啟用）
- 我們已在 `index.html` 的 `<form>` 加上：
  ```html
  name="leadForm" data-netlify="true" netlify-honeypot="bot-field"
  <input type="hidden" name="form-name" value="leadForm">
  ```
- 當網站在 Netlify 域名之下時，提交不會被 JS 攔截，會 **原生送交 Netlify**。
- 成功送出後可在 Netlify 後台 → **Forms** 查看與匯出。

### B. Google Apps Script（GAS）Web App（適用 GitHub Pages / Vercel）
1. 前往 Google Drive → `新增` → `Google Apps Script`，將 `gas_web_app.gs` 內容貼入。
2. 建立一個 Google Sheet，記下 **試算表 ID**（網址中 `/d/` 與 `/edit` 之間的字串），替換程式碼中的 `<<REPLACE_WITH_SHEET_ID>>`。
3. 點右上角 `Deploy` → `New deployment` → 選 `Web App`：
   - **Who has access**：`Anyone`
   - 取得 `Web App URL`。
4. 回到你的網站（Vercel / GitHub Pages 皆可），在瀏覽器 Console 執行：
   ```js
   setGASWebhook('https://script.google.com/macros/s/xxxx/exec')
   ```
   成功後，表單提交就會改由 GAS 接收，並且：
   - 寫入 Google Sheet 的 `Leads` 分頁
   - 寄信到 `daniel0905@gmail.com`

> 若要固定寫死 URL，也可以直接改 `index.html` 裡的 `GAS_URL` 變數。

---

## 三、檔案說明

- `index.html`：主頁（已啟用 Netlify Forms + GAS Fallback）
- `styles.css`：樣式檔
- `script.js`：附加功能；提供 `setGASWebhook(url)` 幫手函式
- `netlify.toml`：Netlify 設定（包含 Lighthouse plugin，可移除）
- `vercel.json`：Vercel 靜態部署設定
- `gas_web_app.gs`：Google Apps Script 程式碼（寫入 Sheet + Email 通知）

---

## 四、常見問題

- **Q：為什麼在 Netlify 會跳到感謝頁？**  
  A：Netlify 以原生表單提交方式運作（非 fetch/XHR），可在 Netlify 後台設定成功導向 URL。

- **Q：想同時保留 Netlify 收表單、又用 GAS 寫入 Sheet？**  
  A：可在 Netlify Forms 設定 Webhook，指向一個中繼服務（或 Cloud Functions）再寫入 Sheet。或於成功後使用 Netlify Functions。

- **Q：我要改收件信箱？**  
  A：修改 `gas_web_app.gs` 的 `MailApp.sendEmail({ to: '...' })`。

祝上線順利！
