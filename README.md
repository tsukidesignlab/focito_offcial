FOCITO V3.3｜寄信與合作資料管理

一、Google 試算表（只要設定一次）
1. 使用 tsukidesignlab@gmail.com 登入 https://sheets.new ，建立空白試算表，命名「FOCITO 官網來信」。
2. 點選「擴充功能 → Apps Script」。開啟 Code.gs，刪除預設範例程式，將 FOCITO_Google_Apps_Script.gs 的完整內容貼上，儲存。
3. 在編輯器上方的函式下拉選單選 setupFocito，點「執行」，跟隨 Google 畫面以公司帳號完成授權。這會建立「一般聯絡」和「品牌合作」兩個分頁，取得試算表與寄信權限，但不會寄出郵件。如 Google 或公司政策阻止授權，先停止並檢查帳戶設定。
4. 到 Apps Script 左側「專案設定」（齒輪）→「指令碼屬性」，找到 FOCITO_FORM_SECRET。複製其值至後面的 Vercel 設定。這是網站與 Apps Script 的專用授權碼，不是 Gmail 密碼。請勿將值放入 GitHub、公開試算表或聊天。
5. 右上角「部署 → 新增部署」，選擇類型「網頁應用程式」。執行身分選「我（公司帳號）」，存取權選「任何人」（可不需登入的選項）。Google 的存取政策如沒有此選項，請先不要公開其他資料。點「部署」，複製網頁應用程式網址（https://script.google.com/macros/s/…/exec）。網址本身不等於授權碼；網站後端必須帶上正確的 SECRET，腳本才接受寫入。
6. 試算表本身維持私人（只分享給授權公司成員），不需要公開或設定任何人可讀。

二、GitHub 與 Vercel
1. 解壓縮 FOCITO_V3_3_Vercel.zip，放到目前 FOCITO 網站的 GitHub 專案根目錄。保留 assets/、api/ 的目錄結構，請確認 api/contact.js 已被新版覆蓋。zip 裡的 README.md 也是說明文件。
2. 開啟對應的 Vercel 專案 → Settings → Environment Variables，新增以下兩項，選 Production（如也要使用預覽部署則也設定 Preview）。
   FOCITO_SCRIPT_URL = 步驟一-5 的 /exec 網址
   FOCITO_FORM_SECRET = 步驟一-4 的指令碼屬性值（建議標記 Sensitive）
3. 舊版 GMAIL_APP_PASSWORD 已不再使用，若以前有設定，可刪除。舊版 package-lock.json 可一併移除；新版沒有 npm 第三方依賴。
4. 選擇 Other 框架，維持預設根目錄與輸出設定，不需自訂建置指令。環境變數新增後，重新部署最新 commit。

三、測試（使用你自己的測試內容）
1. 從正式 Vercel 網址，填寫「聯絡」與「品牌合作」表單各一次。
2. 確認頁面顯示收件編號，Google 試算表對應分頁都有新增一列。
3. 在 Gmail 檢查是否收到通知（包括垃圾信件）；點回覆應顯示訪客填的地址。
4. 若顯示已儲存，但郵件未通知，請查看試算表的通知狀態，檢查 Apps Script 執行紀錄及當日配額。若顯示尚未開通，確認 Vercel 兩個變數、部署版本和網址；若無法確認提交結果，先查看試算表避免重複送出。
5. Google 配額依帳戶與政策而異。本版每日最多 80 筆、每訪客來源短時間約 5 筆，預防濫用；短時間限制為 best effort。公開大量宣傳前建議增加 CAPTCHA 或 Vercel 防濫用規則。
6. 聯絡與合作資料只用於業務回覆；不自動加入行銷訂閱。定期整理過期資料，禁止收集兒童健康或身分資訊。若修改 Apps Script，要新增版本並更新部署。

預覽 HTML：可檢視設計與互動，但不會寄送真實郵件。
