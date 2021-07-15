# NextAuth — Quick Revision
 
**Why:** Login via GitHub without ever handling passwords — NextAuth does the OAuth handshake, token exchange, and session/cookie handling for you.
 
## Setup (files)
 
```js
// app/api/auth/[...nextauth]/route.js
export const authOptions = {
  providers: [GitHubProvider({ clientId: process.env.GITHUB_ID, clientSecret: process.env.GITHUB_SECRET })]
}
const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
```
- `[...nextauth]` = catch-all route → one file handles `/signin`, `/callback`, `/session`, etc.
- `NextAuth(authOptions)` → function call, returns a handler function.
- `GitHubProvider({...})` → also a function, returns a provider config object.
```js
// components/SessionWrapper.js
'use client'
import { SessionProvider } from "next-auth/react"
export default function SessionWrapper({ children }) {
  return <SessionProvider>{children}</SessionProvider>
}
```
- **Why SessionProvider:** fetches session once, shares via Context → avoids every component fetching it separately.
- **Why `'use client'`:** SessionProvider uses hooks (`useState`/`useEffect`) → hooks only work in browser → `layout.js` is a Server Component by default, so client code gets isolated into its own file instead of converting the whole app.
- **Bundle:** the JS file(s) sent to browser. Server Components = 0 JS added. Client Components = added to bundle.
```js
// app/layout.js
<SessionWrapper>
  <Navbar />
  {children}
  <Footer />
</SessionWrapper>
```
- Everything nested here = `SessionWrapper`'s `children` prop (general React pattern, reusable for Theme/Redux/AuthGuard wrappers too).
- Server data → Client Component: (1) fetch on server, pass as prop, (2) client calls your own API route, (3) Server Actions.
- `useSession()` (client, needs Provider) vs `getServerSession()` (server, no Provider needed) — two separate paths, not connected.
```js
// Navbar.js
const { data: session } = useSession()
{session
  ? <button onClick={() => signOut()}>Sign out ({session.user.email})</button>
  : <button onClick={() => signIn("github")}>Login with GitHub</button>}
```
- `() =>` wrapper needed because JSX runs `{}` immediately — without it, `signIn("github")` fires on render, not on click.
- `signIn`/`signOut`/`useSession` — all pre-built by NextAuth, you're just calling them.
- Bug to avoid: don't early-`return` a whole different JSX block on login — just swap the button, keep nav structure intact.
## Workflow
 
1. Click login → `signIn("github")`
2. Redirect to GitHub → user approves (password only typed on GitHub, never your app)
3. GitHub redirects back with a code → `route.js` exchanges it for a token + profile
4. NextAuth encrypts session into a cookie
5. `SessionProvider` picks it up → `useSession()` updates UI
## Remember
- Callback URL on GitHub must exactly match `/api/auth/callback/github`
- Default session = JWT (in cookie, no DB). DB strategy = revocable, needs adapter.
