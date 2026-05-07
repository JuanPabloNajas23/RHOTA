# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Full-stack MERN project management app (agile/scrum: workspaces, projects, backlogs, sprints, activities). Deployed on Railway.

## Development Commands

### Backend (Express + MongoDB)
```bash
cd backend
npm install
npm run dev     # nodemon, port 5000
npm start       # production
```

### Frontend (React Router v7 + Vite)
```bash
cd frontend
npm install
npm run dev         # Vite dev server, port 5173
npm run build       # production build
npm run typecheck   # generate types + TS check
```

### Environment Variables
- `backend/.env`: `PORT`, `MONGODB_URI`, `JWT_SECRET`, `FRONTEND_URL`, SendGrid key, Arcjet key
- `frontend/.env`: `VITE_API_URL` (production Railway URL by default)

## Architecture

### Tech Stack
- **Backend:** Node.js (ES modules), Express 4, Mongoose 8, Zod validation, JWT auth, SendGrid, Arcjet
- **Frontend:** React 18, React Router v7 (SSR enabled), TypeScript, Vite, TailwindCSS v4, Radix UI, TanStack Query v5, React Hook Form + Zod, Axios, Recharts

### API
All routes under `/api/v1/` — see `backend/routes/app.js` for the router. Sub-routers: `/auth`, `/workspaces`, `/projects`, `/sprints`, `/activities`.

JWT auth: token stored in localStorage, attached via Axios request interceptor (`frontend/app/lib/fetch-util.ts`). A 401 response interceptor triggers logout automatically.

### Frontend Structure
- `app/routes.ts` — full route tree with nested layouts
- `app/provider/auth.context.tsx` — global auth state (user, token, login/logout)
- `app/hooks/` — React Query hooks for each domain (workspace, project, activity, sprint)
- `app/components/` — shared/reusable UI components
- `app/routes/` — page-level route components
- Auth layout wraps `/sign-in`, `/sign-up`, etc.; Dashboard layout wraps the main app (requires auth)

### Data Model Hierarchy
`User → Workspace (members + roles) → Project (members + roles) → Backlog/Sprint → Activity (task/story/epic/subtask)`

Roles: workspaces have `owner/member/admin/viewer`; projects have `manager/contributor/viewer`.

Activities track comments, history (audit trail), assignees, watchers, story points, priority, and status.

### Backend Validation
All request bodies are validated with Zod schemas defined in `backend/libs/validate.schema.js`. Auth middleware lives in `backend/middleware/auth.middleware.js`.

### Key Patterns
- Backend uses ES module syntax (`import`/`export`) throughout
- Frontend uses React Query for all server state; local UI state via `useState`/`useReducer`
- Forms use React Hook Form with Zod resolvers
- UI primitives from Radix UI, styled with TailwindCSS; `clsx` + `tailwind-merge` for conditional classes via the `cn()` utility

### Error Conexión DB: Clouster MongoDB Atlass

Failed to connect to DB: Error: querySrv ECONNREFUSED _mongodb._tcp.cluster0.axrr5dz.mongodb.net
    at QueryReqWrap.onresolve [as oncomplete] (node:internal/dns/promises:294:17) {
  errno: undefined,
  code: 'ECONNREFUSED',
  syscall: 'querySrv',
  hostname: '_mongodb._tcp.cluster0.axrr5dz.mongodb.net'
