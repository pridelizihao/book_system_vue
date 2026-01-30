# 图书管理应用
*中文版。English version: [README.md](README.md).* 

前后端一体：前端 Vue 3 + TS + Vite + Element Plus（苹果风样式），后端 Node + Express + Prisma + SQLite，提供书目 CRUD、搜索、分页。

## 项目简介
- 关键词搜索 + 分页表格，支持新增/编辑/删除。
- 后端对（名称+作者）做唯一约束，持久化到 SQLite (`server/dev.db`)。

## 环境要求
- Node.js 18+（推荐 20+），pnpm 10+

## 前端
```bash
# 项目根目录
pnpm install
pnpm dev          # 启动 Vite
pnpm build        # 生产构建
```
- API 基址由 `.env.development` 控制，默认 `VITE_API_BASE=http://localhost:5174`。

## 后端（Express + Prisma + SQLite）
```bash
cd server
pnpm install              # 如未安装
pnpm exec prisma db push  # 建表
pnpm prisma:seed          # 写入示例数据
pnpm dev                  # 启动 API: http://localhost:5174
```
- API：`GET /books?page=&pageSize=&keyword=`、`POST /books`、`PUT /books/:id`、`DELETE /books/:id`

## 目录
- `src/App.vue` — 主界面，表格/搜索/CRUD 弹窗已对接后端。  
- `src/components/add.vue` — 新增/编辑弹窗。  
- `src/api/http.ts` — Axios 封装。  
- `server/index.js` — Express API。  
- `server/prisma/schema.prisma` / `seed.js` — 数据模型与种子。

## 提示
- 默认使用 SQLite，便携易用；迁移到 Postgres/MySQL 时修改 `prisma/schema.prisma` 并重新 `prisma db push` / `prisma migrate`。  
- 修改模型后：`cd server && pnpm exec prisma db push && pnpm prisma:seed`。

## 页面展示
![alt text](image.png)
