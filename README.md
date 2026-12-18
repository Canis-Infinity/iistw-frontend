# 工作室網站

## 技術環境

### 前端

- Next.js

### 後端

- Node.js
- Express.js
- Mongoose

### 資料庫

- MongoDB

### 其他

- React icons
- JWT
- next-pwa

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Docker 映像更新

以 `docker compose build --pull --no-cache` 重新取得系統修補並建置，確認映像後執行 `docker compose up -d --no-build`。一般程式異動可使用 `docker compose up -d --build`。更新 Node.js 時同步核對 Dockerfile 的映像摘要。

正式容器由 Node.js 直接啟動，不含 npm、Corepack 與 Yarn。原有依賴及建置快取磁碟區不再掛載，不必刪除。Next.js 採用 standalone 輸出。只允許公開設定作為建置參數，不得傳入憑證。
