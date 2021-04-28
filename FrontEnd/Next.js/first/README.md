# Next.js Notes

## What is Next.js?

- A **framework built on top of React**, used to make large, production-ready projects
- Gives you everything in one box: routing, backend APIs, SEO, and optimized rendering

---

## Key Features

- **File-based Routing** — your folder structure defines your URLs, no extra library needed
- **Optimized Rendering** — supports SSR, SSG, and CSR out of the box
- **API Routes** — build backend endpoints directly inside your Next.js project
- **Middleware** — easy request handling and authentication

---

## Setup

```bash
npx create-next-app@latest
```

> Make sure Node.js is installed before running this command.

---

## Two Ways to Use Next.js

| Router | Status | Notes |
|---|---|---|
| **App Router** (`/app`) | ✅ Latest (use this) | Introduced in Next.js 13 |
| **Pages Router** (`/pages`) | Legacy | Still works, but outdated |

---

## File-Based Routing (App Router)

Inside the `app` folder, **every folder becomes a route** and needs a `page.jsx` inside it.

```
app/
├── page.jsx           →   localhost:3000/
├── about/
│   └── page.jsx       →   localhost:3000/about
└── contact/
    └── page.jsx       →   localhost:3000/contact
```

---

