# TodoList Detail

A TodoList application built with **Next.js (App Router)** that extends the classic task list with a **detail view per task** and a **comment history** persisted in **MongoDB**. It implements the user story `3-HU_TodoList_Detail_David_Henao.md`.

## Features

- **Task list (`/`)** — create tasks and see them as cards with their state, dates and comment count.
- **Detail view (`/todolist/[id]`)** — dynamic route that shows the full task info and its comment history.
- **Comments** — add comments from the detail view; they persist in MongoDB and appear at the end of the history **without reloading the page**.
- **Comment counter (optional HU-03)** — each card shows how many comments the task has, computed with a MongoDB aggregation (`$lookup` + `$size`), never stored in the task document.
- **Dark / light mode** — theme toggle built with [HeroUI v3](https://heroui.com) + [next-themes](https://github.com/pacocoursey/next-themes).
- **Programmatic navigation** — the "Ver detalles" button uses `useRouter` from `next/navigation` (no `<Link>`), as the user story requires.

## Tech stack

| Layer      | Technology                              |
| ---------- | --------------------------------------- |
| Framework  | Next.js 16 (App Router) + React 19      |
| UI         | HeroUI v3 + Tailwind CSS v4             |
| Theming    | next-themes (class + data-theme switch) |
| Database   | MongoDB Atlas + Mongoose                |
| Language   | TypeScript                              |

## Architecture

The app follows a strict layered architecture — **views never call the API directly**:

```
Views (app/) → Custom hooks (hooks/) → Services (services/) → API routes (app/api/) → Mongoose models (database/) → MongoDB
```

## Project structure

```
src/
├── app/
│   ├── api/
│   │   ├── todolist/
│   │   │   ├── route.ts            # GET (list + commentCount) / POST (create)
│   │   │   └── [id]/route.ts       # GET one / PUT / DELETE
│   │   └── comments/
│   │       ├── route.ts            # POST (create comment)
│   │       └── [todoId]/route.ts   # GET (comments of a task, oldest first)
│   ├── todolist/[id]/page.tsx      # Detail view (useParams)
│   ├── layout.tsx                  # Root layout: header + theme provider
│   ├── providers.tsx               # next-themes ThemeProvider
│   ├── page.tsx                    # Main list view
│   └── globals.css                 # Tailwind v4 + HeroUI styles + dark variant
├── components/
│   ├── TodoCard.tsx                # Task card with "Ver detalles" (useRouter)
│   ├── TodoForm.tsx                # New task form
│   ├── CommentList.tsx             # Comment history + empty state
│   ├── CommentForm.tsx             # New comment form (clears after submit)
│   └── ThemeSwitcher.tsx           # Dark / light toggle (HeroUI Button)
├── hooks/
│   ├── useTodos.ts                 # Task list state (load + create)
│   └── useComments.ts              # Comment history state (load + add)
├── services/
│   ├── todolist.ts                 # Fetch wrappers for /api/todolist
│   └── comments.ts                 # Fetch wrappers for /api/comments
├── database/
│   └── models/
│       ├── Todolist.ts             # Task schema (title, state, dates)
│       └── Comment.ts              # Comment schema (todoId ref, content, createdAt)
├── lib/
│   └── mongodb.ts                  # Cached Mongoose connection (serverless-safe)
└── types/
    └── index.ts                    # Shared TypeScript types
```

## API endpoints

| Method | Route                     | Description                                  |
| ------ | ------------------------- | -------------------------------------------- |
| GET    | `/api/todolist`           | List tasks with their comment count          |
| POST   | `/api/todolist`           | Create a task                                |
| GET    | `/api/todolist/[id]`      | Get a task by id (404 if it does not exist)  |
| PUT    | `/api/todolist/[id]`      | Update a task                                |
| DELETE | `/api/todolist/[id]`      | Delete a task                                |
| GET    | `/api/comments/[todoId]`  | Comments of a task, ordered oldest first     |
| POST   | `/api/comments`           | Create a comment (`{ todoId, content }`)     |

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.local.example` to `.env.local` and set your MongoDB Atlas URI:

   ```bash
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/todolist_detail
   ```

   > **Note:** if your network blocks DNS SRV lookups (`querySrv ECONNREFUSED`), use the standard `mongodb://` connection string instead of `mongodb+srv://`. In development the app also forces public DNS servers (8.8.8.8 / 1.1.1.1) as a workaround.

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import it in [Vercel](https://vercel.com).
3. Add the `MONGODB_URI` environment variable in the project settings.
4. Deploy — no extra configuration is needed.

## User story coverage

- **HU-01** — Card has a "Ver detalles" button that navigates with `useRouter` to `/todolist/[id]`, where `[id]` is the real MongoDB `_id`. The detail view loads the task through the service layer and shows title, state and dates. A missing task shows `Tarea no encontrada.`
- **HU-02** — Comments persist in MongoDB through `POST /api/comments`, load ordered oldest-first from `GET /api/comments/[todoId]`, the input clears after submit and the new comment appears without a page reload. Empty history shows `No hay comentarios aún. ¡Sé el primero en comentar!`
- **HU-03 (optional)** — Each card shows the comment count, computed with an aggregation and never persisted in the task document.

## Author

Juan José — built from the user story by **David Henao Bustamante**.
