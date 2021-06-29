# Middleware in Next.js

## What is Middleware?

Middleware acts as a **guard** that intercepts every request before it reaches its destination route. It has access to both the request and response objects and can:

- Modify the request or response
- Redirect the user to a different route
- Rewrite the content silently
- Return a response directly (short-circuit)

**Common use case:** Check if a user is logged in — redirect to `/dashboard` if authenticated, otherwise redirect to `/login`.

---

## How it Works

```
Browser Request → Middleware → Route Handler → Response
                      ↓
               (can return early)
```

---

