# React Notes - Complete Beginner's Guide 📚

## Table of Contents
1. [What is React?](#what-is-react)
2. [Why Use React?](#why-use-react)
3. [Core Concepts](#core-concepts)
4. [Components](#components)
5. [Props](#props)
6. [State](#state)
7. [Hooks](#hooks)
8. [JSX](#jsx)
9. [Virtual DOM](#virtual-dom)
10. [Project Structure](#project-structure)
11. [Best Practices](#best-practices)
12. [Common Patterns](#common-patterns)

---

## What is React?

React is a **JavaScript library** (not a framework) for building user interfaces, created by Facebook (Meta) in 2013.

### Key Points:
- **Purpose**: Build interactive and dynamic user interfaces
- **Type**: Component-based library
- **Philosophy**: Declarative programming (you describe WHAT you want, not HOW to do it)
- **Use Case**: Single Page Applications (SPAs), mobile apps (React Native), desktop apps

### React vs Vanilla JavaScript
```javascript
// Vanilla JS - Imperative (HOW to do it)
const button = document.getElementById('btn');
const display = document.getElementById('count');
let count = 0;

button.addEventListener('click', () => {
  count++;
  display.textContent = count; // Manual DOM manipulation
});

// React - Declarative (WHAT you want)
const [count, setCount] = useState(0);

<button onClick={() => setCount(count + 1)}>
  Count: {count}
</button>
// React automatically updates the UI
```

---

