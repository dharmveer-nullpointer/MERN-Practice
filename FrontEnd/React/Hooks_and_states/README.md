# ⚛️ React Hooks & State — Revision Notes

---

## 🧩 What Are Hooks?

Hooks are **special built-in functions** in React that let functional components tap into React features — like managing data or handling lifecycle events — that used to require class components.

> **Key idea:** Hooks "hook into" React's internal system from inside a plain function.

**Rules of Hooks:**
- Only call hooks at the **top level** of your component (not inside loops or conditions)
- Only call hooks inside **React function components**

---

## 🤔 Why Were Hooks Introduced?

Before Hooks (React < 16.8), if you wanted to manage state or use lifecycle methods, you had to write a **class component** — which was verbose and harder to reuse logic across components.

Hooks were introduced to:
- Make functional components **fully capable** (state, side effects, etc.)
- **Simplify** component code — no more `this.setState`, `this.state`, or class syntax
- Make logic **reusable** via custom hooks

---

## 🔢 The `useState` Hook

The most fundamental hook. It adds **state** to a functional component.

### Syntax

```js
const [count, setCount] = useState(0);
```

| Part | What it is |
|---|---|
| `count` | The **current state value** |
| `setCount` | The **setter function** — call this to update state |
| `0` | The **initial value** of state |

This uses **array destructuring** — `useState` returns a pair `[value, setter]`.

---

## ❓ Why Not Just Use a Regular Variable?

This is the core "aha!" moment.

```js
// ❌ Regular variable — React doesn't know this changed
let count = 0;
count = count + 1; // UI never updates

// ✅ State variable — React knows, and re-renders the UI
const [count, setCount] = useState(0);
setCount(count + 1); // UI updates automatically
```

| | Regular Variable (`let`) | React State (`useState`) |
|---|---|---|
| Updates in memory | ✅ Yes | ✅ Yes |
| Triggers re-render | ❌ No | ✅ Yes |
| UI updates | ❌ Manual only | ✅ Automatic |

---

