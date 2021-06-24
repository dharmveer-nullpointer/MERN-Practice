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

