# ⚛️ React Fundamentals — Revision Notes

> Based on CodeWithHarry's React tutorial covering Vite setup, Components, JSX, and Props.

---

## 📁 Table of Contents

1. [Project Setup with Vite](#1-project-setup-with-vite)
2. [Understanding Components](#2-understanding-components)
3. [JSX — JavaScript XML](#3-jsx--javascript-xml)
4. [Props — Passing Data](#4-props--passing-data)
5. [Styling in React](#5-styling-in-react)
6. [Full App Structure](#6-full-app-structure)
7. [Quick Cheat Sheet](#7-quick-cheat-sheet)

---

## 1. Project Setup with Vite

### Why Vite over `create-react-app`?
- Vite is **much faster** — it uses native ES modules in the browser during development
- `create-react-app` bundles everything upfront (slow), Vite does it on demand (fast)

### Setup Commands

```bash
# Step 1 — Create the project
npm create vite@latest

# Step 2 — Move into the folder and install dependencies
npm install

# Step 3 — Start the development server (runs at localhost:5173)
npm run dev
```

