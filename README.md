# Booksystem
*English version. 中文版请见 [README_zh_CN.md](README_zh_CN.md).*

Full-stack book catalog app. Frontend: Vue 3 + TypeScript + Vite + Element Plus (Apple-ish UI). Backend: Node + Express + Prisma + SQLite with CRUD, search, and pagination.

## Overview
- Manage book fields (name, author, category, remark) with keyword search and paged table.
- Create/Edit/Delete via modal; backend enforces unique (name, author).
- API backed by SQLite (file `server/dev.db`) through Prisma.

## Prerequisites
- Node.js 18+ (recommended 20+), pnpm 10+

## Frontend
```bash
# from repo root
pnpm install
pnpm dev          # runs Vite dev server
pnpm build        # production build
```
- API base is read from `.env.development` (`VITE_API_BASE=http://localhost:5174`).

## Backend (Express + Prisma + SQLite)
```bash
cd server
pnpm install              # if not already installed
pnpm exec prisma db push  # create tables
pnpm prisma:seed          # load sample books
pnpm dev                  # start API on http://localhost:5174
```
- API summary:
  - `GET /books?page=&pageSize=&keyword=` list with search/pagination
  - `POST /books` create
  - `PUT /books/:id` update
  - `DELETE /books/:id` delete

## Structure
- `src/App.vue` — Main UI, table + search + CRUD modal wired to API.  
- `src/components/add.vue` — Reusable add/edit dialog.  
- `src/api/http.ts` — Axios instance.  
- `server/index.js` — Express API.  
- `server/prisma/schema.prisma` — Prisma model; `seed.js` seeds sample data.

## Notes
- Default DB is SQLite (`server/dev.db`), easy to ship. Swap provider in `prisma/schema.prisma` if you move to Postgres/MySQL.  
- On schema change: `cd server && pnpm exec prisma db push && pnpm prisma:seed`.

## page-display

![alt text](image.png)

