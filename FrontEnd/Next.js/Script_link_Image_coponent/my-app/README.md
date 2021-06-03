# Next.js Built-in Components

Next.js replaces basic HTML tags with smarter versions that optimize performance out of the box.

---

## 1. `<Link>` Component

**Replaces:** `<a>` (anchor tag)

**Import:**
```jsx
import Link from 'next/link'
```

**Usage:**
```jsx
<Link href="/about">Go to About</Link>
```

**Why use it:**
- Normal `<a>` tags cause a **full page reload** every time you navigate
- `<Link>` uses **client-side navigation** — only the changed content updates, no reload
- **Pre-fetching:** When a `<Link>` enters the viewport, Next.js silently downloads that page's code in the background so navigation feels instant

---

