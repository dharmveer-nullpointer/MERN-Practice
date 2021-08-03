# Next.js App Router — Layouts

## 1. Grouping Routes with Nested Folders

If you have many endpoints under a section like `admin`, you organize them inside a named folder.

```
app/
└── admin/
    ├── login/
    │   └── page.js     → /admin/login
    ├── dashboard/
    │   └── page.js     → /admin/dashboard
    └── comments/
        └── page.js     → /admin/comments
```

All pages inside `admin/` share the `/admin` prefix in the URL.

---

## 2. Route Groups — Removing the Folder Name from the URL

If you want to group pages together in code **without** adding the folder name to the URL, wrap the folder name in parentheses: `(admin)`.

```
app/
└── (admin)/
    ├── login/
    │   └── page.js     → /login        ✅ no /admin in URL
    └── dashboard/
        └── page.js     → /dashboard    ✅ no /admin in URL
```

Next.js completely ignores the `(admin)` folder when generating URLs. It exists only for your own code organization.

---

