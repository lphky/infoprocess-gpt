# DATA LAB — 資訊處理實驗室 V1.0

香港中三電腦科互動實驗室。下載 `index.html`，直接用瀏覽器開啟；全部課程及功能內置，毋須網絡、登入或 API Key。

自由模式可直接進入各關；任務模式順序解鎖。進度及資料表存在本機瀏覽器，可使用「清除進度」清除。只使用虛構資料。

## 驗證

`node test.cjs`：驗證六種檢驗、處理不改動原資料、平均分、雙重輸入比較、100 次最終任務隨機分布（3/2/5）。

瀏覽器自動檢查：七個畫面可渲染；最終任務拒絕未修正資料並接受修正、校驗及完成處理的資料；850 開啟範圍檢查被阻擋；390px 手機及 768px 平板檢查。附桌面／手機畫面截圖。

限制：未在真實課室、實體手機／平板或全班使用情況驗收。動畫目前主要以掃描、結果更新展示，資料表尚未提供逐行交換位置動畫。分類題庫包含 24 張卡，採用溫度情境的不同數值組合。

## 結構

單一 HTML 包含 Data Store、State Management、Validation Engine、Verification Engine、Processing Engine、Quiz Engine、Animation Controller、Progress Manager 及 Mission Generator。
