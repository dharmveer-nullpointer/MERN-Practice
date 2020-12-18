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

