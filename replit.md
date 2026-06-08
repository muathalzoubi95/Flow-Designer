# FlowCraft

## Overview

FlowCraft is a visual AI prompt builder. Users construct prompts by connecting configurable nodes on a canvas, then generate a structured prompt to paste into any AI tool (ChatGPT, Claude, Cursor, etc.).

This is a **frontend-only** React + Vite app. No backend, no database. Projects are stored in `localStorage`.

## Stack

- **Framework**: React 19 + Vite 7
- **Routing**: `react-router-dom` v7
- **Canvas**: `@xyflow/react` (ReactFlow)
- **Auth**: Clerk (`@clerk/react`) — frontend only, no server-side sync
- **Styling**: Tailwind v4 + Radix UI primitives
- **State**: TanStack Query (used for Clerk cache invalidation)
- **TypeScript**: 5.9 strict

## Layout

```
./
├── src/
│   ├── App.tsx               # ClerkProvider, BrowserRouter, route guards
│   ├── pages/
│   │   ├── LandingPage.tsx   # Public landing page (hero, features, pricing)
│   │   ├── Dashboard.tsx     # Protected: project list (localStorage)
│   │   └── WorkflowEditor.tsx# Protected: ReactFlow canvas editor
│   ├── components/
│   │   ├── PromptPreview.tsx # Modal: copy/download generated prompt
│   │   ├── WorkflowNode.tsx  # Canvas node renderer
│   │   ├── NodePanel.tsx     # Left sidebar palette
│   │   ├── NodeEditPanel.tsx # Right properties panel
│   │   └── …                 # ui/ Radix wrappers, Toolbar, etc.
│   ├── hooks/useProjects.ts  # localStorage CRUD (key: flowcraft_projects_v2)
│   ├── types/workflow.ts     # NodeCategory, FieldConfig, NODE_TEMPLATES
│   └── data/defaultWorkflow.ts
├── public/                   # favicon, og image
├── attached_assets/          # logo
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Routes

- `/` — Landing page (public). Authenticated users redirect to `/dashboard`.
- `/sign-in/*`, `/sign-up/*` — Clerk auth pages.
- `/dashboard` — Protected. Project list with stats.
- `/editor/:projectId` — Protected. ReactFlow canvas.

## Key Commands

- `pnpm run dev` — start Vite dev server (port from `PORT` env, default 5000)
- `pnpm run build` — production build
- `pnpm run typecheck` — `tsc --noEmit`

## Auth notes

- Requires `VITE_CLERK_PUBLISHABLE_KEY`. Optional `VITE_CLERK_PROXY_URL` for production.
- No `/api/auth/sync` — there is no backend.

## Removed (formerly part of monorepo)

The following features were removed when flattening to a single frontend app:
- `api-server` artifact (Express + OpenAI streaming)
- `mockup-sandbox` artifact (component preview server)
- `flowcraft-video` artifact (marketing video)
- DB-backed project persistence (Drizzle/PostgreSQL)
- Server-side user sync on sign-in
- AI Preview / Run with AI feature
- Embedded marketing video on the landing page (replaced with a static placeholder)
