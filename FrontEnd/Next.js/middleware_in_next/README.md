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

## Method 1: `redirect()` — URL changes in the browser

```js
import { NextResponse } from 'next/server'

export function middleware(request) {
  return NextResponse.redirect(new URL('/', request.url))
}

export const config = {
  matcher: '/about/:path*',
}
```

- The browser URL **updates** to the new destination
- The user can see the redirect happened in the address bar
- Use `matcher` in `config` to specify which routes trigger the middleware (e.g. `/about/:path*` matches `/about`, `/about/team`, `/about/us/history`, etc.)

---

