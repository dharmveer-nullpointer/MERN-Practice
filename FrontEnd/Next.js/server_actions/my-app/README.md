# Next.js Server Actions

## What Are Server Actions?

Server Actions are **functions passed directly to a form's `action` attribute**. When the form is submitted, Next.js calls that function on the server automatically — no API route, no `fetch()`, no `e.preventDefault()` needed.

---

## 1. Basic Usage (Inline Server Action)

You can define a Server Action directly inside your component:

```jsx
// app/page.jsx
import fs from "fs";

export default function Page() {

  const submitAction = async (e) => {
    "use server";                          // tells Next.js: run this on server only
    console.log(e.get("name"));            // logs in terminal, not browser
    console.log(e.get("address"));
    fs.writeFileSync("dhami.txt", "i am dhami");
  };

  return (
    <form action={submitAction}>           {/* pass function, not a URL string */}
      <input type="text" name="name" />
      <input type="text" name="address" />
      <button type="submit">Submit</button>
    </form>
  );
}
```

> **Key point:** The `e` parameter is a `FormData` object — use `e.get("inputName")` to read values. The `name` attribute on each `<input>` is what you pass into `.get()`.

---

## 2. The `"use server"` Directive

You **must** write `"use server"` at the top of any Server Action function. This tells Next.js that this function should **only run on the server**, never in the user's browser.

Because it runs on the server, you can safely:
- Connect to a database (MongoDB, etc.)
- Read/write files using Node.js `fs`
- Access environment variables and secrets

---

## 3. Best Practice — Organize in a Separate File

Instead of writing Server Actions inside your component, keep them in a dedicated folder:

```
app/
actions/
└── form.js     ← all your server actions live here
```

```js
// actions/form.js
"use server";   // ← one directive at top means ALL functions in this file are server actions

import fs from "fs";

export async function submitAction(e) {
  const name = e.get("name");
  const address = e.get("address");

  fs.writeFileSync("dhami.txt", `${name}, ${address}`);
}
```

Then import and use in any page:

```jsx
// app/page.jsx
import { submitAction } from "@/actions/form";

export default function Page() {
  return (
    <form action={submitAction}>
      <input type="text" name="name" />
      <input type="text" name="address" />
      <button type="submit">Submit</button>
    </form>
  );
}
```

---

