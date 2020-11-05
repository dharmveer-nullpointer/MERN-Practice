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

### Folder Structure After Setup

```
my-app/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Card.jsx
│   │   ├── Card.css
│   │   └── Footer.jsx
│   ├── App.jsx       ← Main entry point
│   └── main.jsx
├── index.html
└── package.json
```

---

## 2. Understanding Components

### What is a Component?
- A **component** is just a **JavaScript function** that returns JSX
- They are the building blocks of every React app
- Each component handles one specific piece of the UI (e.g., Navbar, Card, Footer)

### Rules for Components
- Function name must start with a **Capital Letter** (e.g., `Card`, not `card`)
- Must return **JSX**
- Must be **exported** so other files can use it

### Example — Navbar Component

```jsx
import React from 'react'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div>
      <nav>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
```

### Using a Component in App.jsx

```jsx
import Navbar from "./components/Navbar"

function App() {
  return (
    <>
      <Navbar />   {/* Use like a custom HTML tag */}
    </>
  )
}
```

---

