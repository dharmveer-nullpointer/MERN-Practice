# Dynamic Routes in Next.js

## Table of Contents
1. [Blog Listing Page](#1-blog-listing-page)
2. [Dynamic Blog Post Page (Slug)](#2-dynamic-blog-post-page-slug)
3. [Custom 404 — Not Found Page](#3-custom-404--not-found-page)
4. [Error Boundary Page](#4-error-boundary-page)
5. [Catch-All Routes](#5-catch-all-routes)

---

## 1. Blog Listing Page

Create a static blog listing page:

```
app/blog/page.js
```

This renders at the route `/blog` and serves as the entry point for your blog section.

---

## 2. Dynamic Blog Post Page (Slug)

Create a dynamic route for individual blog posts using square brackets:

```
app/blogpost/[slug]/page.js
```

```jsx
export default async function Page({ params }) {
  const { slug } = await params;
  const languages = [
    "JavaScript", "Python", "Java", "C", "C++", "C#",
    "Go", "Rust", "Kotlin", "Swift", "TypeScript",
    "PHP", "Ruby", "Dart", "R",
  ];

  if (languages.includes(slug)) {
    return <div>My Post: {slug}</div>;
  } else {
    return <div>not found</div>;
  }
}
```

> **Note:** In the App Router, you get `slug` directly from `params` — no `useRouter()` needed. `params` is async in Next.js 15+, so always `await` it.

**Examples:**
| URL | `slug` value |
|-----|-------------|
| `/blogpost/JavaScript` | renders `My Post: JavaScript` |
| `/blogpost/unknownlang` | renders `not found` |

---

