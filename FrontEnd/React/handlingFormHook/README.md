# Handling Forms in React

## What is React Hook Form?

A library that handles **form state, validation, and submission** with almost zero boilerplate code.

---

## Installation & Setup

```bash
npm install react-hook-form
```

```js
import { useForm } from "react-hook-form"
```

---

## The `useForm()` Hook

`useForm()` returns a big object. We unpack it using basic JS destructuring:

```js
const {
  register,
  handleSubmit,
  setError,
  formState: { errors, isSubmitting },
} = useForm()
```

| Tool | Purpose |
|------|---------|
| `register` | Connects inputs to react-hook-form |
| `handleSubmit` | Validates data, then passes it to your function |
| `setError` | Manually trigger errors (e.g. from server) |
| `errors` | Object holding all current error messages |
| `isSubmitting` | `true` while form is being submitted |

---

