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

