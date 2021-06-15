# Next.js API Routes

## What is an API Route in Next.js?

Next.js is a **full-stack framework** — meaning you can build both your frontend (UI) and backend (API) inside the **same project**, without needing a separate Express server.

---

## 1. Folder Structure

Create an `api` folder inside the `app` directory. Each endpoint gets its own subfolder with a special file named **`route.js`**.

```
app/
└── api/
    └── add/
        └── route.js   ← Next.js recognizes this as an API handler
```

> **Important:** The file **must** be named `route.js`. Any other name won't work.

---

