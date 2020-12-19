# ⚛️ React `useRef` Hook — Revision Notes

> **Topic:** useRef Hook in React  
> **Source:** CodeWithHarry YouTube Tutorial  
> **Video:** https://youtu.be/VlSNiL_x4mo

---

## 📌 The Problem First — Why Does `useRef` Exist?

Before understanding `useRef`, you need to understand the problem it solves.

In React you have two ways to store values:

### Option 1 — `useState`
```jsx
const [count, setCount] = useState(0)
```
✅ Persists across re-renders  
❌ Every update causes a re-render

### Option 2 — Normal Variable
```jsx
let a = 0
```
✅ Does NOT cause re-render  
❌ Resets to 0 on every re-render — value never persists

---

### The Normal Variable Problem (From Harry's Video)

```jsx
function App() {
  const [count, setCount] = useState(0)
  let a = 0  // normal variable

  useEffect(() => {
    a = a + 1
    console.log("value of a is: " + a) // ALWAYS prints 1 — never 2, 3, 4...
  })

  return (
    <button onClick={() => setCount(count + 1)}>
      count is {count}
    </button>
  )
}
```

**Why it fails:**
1. Click button → `count` changes → component re-renders
2. Re-render means the entire function runs again
3. `let a = 0` runs again → a resets back to 0
4. `useEffect` runs → a becomes 1 again
5. This repeats forever — value never grows beyond 1

---

## ✅ The Solution — `useRef`

`useRef` fills the exact gap between `useState` and normal variables:

```
useState    → persists + causes re-render
normal var  → no re-render + does NOT persist
useRef      → persists + does NOT cause re-render ✅
```

---

## 📦 Syntax

```jsx
import { useRef } from 'react'

const myRef = useRef(initialValue)

// Reading the value
console.log(myRef.current)

// Updating the value
myRef.current = "new value"
```

**Always use `.current`** — this is how you read and update a ref. The ref object itself never changes, only `.current` changes.

---

