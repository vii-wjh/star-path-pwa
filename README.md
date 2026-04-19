# 靈魂羅盤

一個可離線使用的個人 PWA，整理你的星盤主軸、靈魂課題、天份與可持續記錄的筆記。

## 本機開啟

直接在瀏覽器打開：

- `file:///Users/W.J.Hsu/Sites/star-path-pwa/index.html`

如果你想完整測試 PWA 安裝與離線快取，請在終端機進到這個目錄後啟動靜態伺服器：

- `python3 -m http.server 8123`

然後打開：

- `http://<你的電腦IP>:8123`

## 部署到 GitHub Pages

這個資料夾已經包含：

- `.github/workflows/deploy-pages.yml`
- `.nojekyll`
- 相對路徑的 PWA 資源設定

你只需要做這些事：

1. 在 GitHub 新建一個 repo，例如 `star-path-pwa`
2. 在終端機執行：

```bash
cd /Users/W.J.Hsu/Sites/star-path-pwa
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<你的帳號>/star-path-pwa.git
git push -u origin main
```

3. 到 GitHub repo 的 `Settings > Pages`
4. `Build and deployment` 選 `GitHub Actions`
5. 等 workflow 跑完後，網站就會出現在：

```text
https://<你的帳號>.github.io/star-path-pwa/
```

## 放到 iPhone 主畫面

在 iPhone 的 Safari 打開 GitHub Pages 網址後：

1. 點分享
2. 選「加入主畫面」
3. 主畫面會以獨立 App 方式打開

## 可修改的內容

- `index.html`：主要內容結構
- `styles.css`：視覺樣式
- `app.js`：今日提醒、筆記儲存、複製功能
- `manifest.webmanifest`：PWA 設定
- `sw.js`：離線快取
