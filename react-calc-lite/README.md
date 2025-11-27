# React Calc Lite

一個以 React + Vite 建立的簡易計算機前端專案，支援加減乘除、百分比、正負號切換等常用功能，並提供 Docker 容器化範例方便部署。

## 快速開始

```bash
npm install
npm run dev
```

接著於瀏覽器開啟 `http://localhost:5173`。

## 可用指令

- `npm run dev`：啟動 Vite 開發伺服器。
- `npm run build`：產生生產環境靜態資源。
- `npm run preview`：在本機預覽打包結果。
- `npm run lint`：執行 ESLint。

## Docker

```bash
docker build -t react-calc-lite .
docker run -p 8080:80 react-calc-lite
```

## Git / GitHub

1. `git init`
2. `git add . && git commit -m "feat: bootstrap calculator app"`
3. `git remote add origin <你的 GitHub repo URL>`
4. `git push -u origin main`

## 目錄結構

```
react-calc-lite
├── src            # React 元件與 hook
├── public         # 靜態資源
├── Dockerfile     # 兩階段建置設定
└── vite.config.ts # Vite 設定
```

