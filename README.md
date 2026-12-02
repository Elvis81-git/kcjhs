# 選手時效成績｜影片展示網站

這是一個純靜態網頁專案，可直接發佈至 **GitHub Pages**，包含首頁與 `1`～`10` 共 10 個獨立影片分頁。

## 資料夾結構

```text
選手時效成績/
├── index.html          # 首頁（列出 1~10 影片預覽卡片與快速連結）
├── assets/
│   ├── style.css       # 共用樣式表
│   ├── videos.js       # 網站與 1~10 部影片標題設定（可集中修改）
│   └── player.js       # 播放器控制（重播、循環播放、播放速度切換）
├── 1/
│   ├── index.html      # 第 1 部影片分頁
│   └── 1.mp4           # 第 1 部影片檔案
├── 2/ ... 10/          # 第 2～10 部影片分頁與影片檔（2.mp4 ~ 10.mp4）
└── README.md
```

## 如何替換影片與修改標題

1. **替換影片**：直接將新的 MP4 影片覆蓋進對應資料夾並維持相同檔名即可（例如替換 `3/3.mp4`）。
2. **修改名稱與說明**：開啟 `assets/videos.js`，修改 `siteTitle`、`siteSubtitle` 以及 `videos` 陣列中 `1`～`10` 的 `title` 與 `note`，首頁與各分頁標題會自動同步更新。

## 發佈到 GitHub Pages

1. 在 GitHub 建立一個新的公開儲存庫（Repository）。
2. 將本資料夾內容推送（或上傳）至該儲存庫的 `main` 分支（根目錄 `1.mp4` 原始範例檔若不需要可省略上傳）。
3. 進入儲存庫的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 選擇 **Deploy from a branch**，分支選 `main`、資料夾選 `/ (root)`，點擊 **Save**。
5. 等待約 1～2 分鐘，即可透過 `https://<你的帳號>.github.io/<儲存庫名稱>/` 瀏覽首頁，各分頁網址為 `/1/` ～ `/10/`。
