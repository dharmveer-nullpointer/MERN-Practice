# ⚛️ React `useEffect` Hook — Revision Notes

> **Topic:** Side Effects in React Functional Components  
> **Source:** CodeWithHarry YouTube Tutorial  
> **Stack:** React + Vite

---

## 📌 What is a Side Effect?

React's only job is → **take data, return JSX (UI)**.

Anything outside of that is a **side effect**:
- Fetching data from an API
- Setting a timer (`setInterval`, `setTimeout`)
- Logging to console
- Touching browser storage (localStorage)
- Adding/removing event listeners

These cannot go directly inside the render — they go inside `useEffect`.

---

## 📦 Basic Syntax

```jsx
import { useEffect } from 'react'

useEffect(() => {
  // side effect code here

  return () => {
    // optional cleanup function
  }
}, [/* dependency array */])
```

---

## 🔁 The 3 Cases (Most Important)

### Case 1 — No Dependency Array → Runs on EVERY render

```jsx
useEffect(() => {
  alert("I run on every render!")
}) // no second argument
```

- Fires after every re-render
- Rarely used, can cause performance issues
- Use only for debugging renders

---

### Case 2 — Empty Array `[]` → Runs ONCE (on mount)

```jsx
useEffect(() => {
  alert("Welcome! Page just loaded")
}, []) // empty array
```

- Fires only once when component first appears on screen
- Best for: **initial API calls, welcome messages, one-time setup**

---

