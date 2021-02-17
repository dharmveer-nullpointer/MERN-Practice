# React Router DOM

A library that enables navigation in React apps **without reloading the page**.

---

## Why React Router?

React builds **Single Page Applications (SPAs)** — everything runs inside one
`index.html` file. Using traditional `<a>` tags causes a full browser reload on
every navigation, which destroys your app's state and defeats the purpose of React.

React Router solves this by **mounting and unmounting components** instead of
loading new pages.

---

## Core Concepts

### 1. `createBrowserRouter`
Defines your app's routes as an array of objects. Each object has two properties:
- **`path`** — the URL (e.g. `/`, `/about`, `/login`)
- **`element`** — the component to render at that path
```jsx
const router = createBrowserRouter([
  { path: "/",      element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "/login", element: <Login /> },
])
```

---

