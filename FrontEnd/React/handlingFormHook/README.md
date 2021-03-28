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

## Connecting Inputs with `register`

`register` connects an input to the library. The `...` (spread operator) is used to pass every key in the returned object as **individual props**, not as one whole object:

```jsx
<input {...register("username")} />

// Same as writing:
<input
  name="username"
  ref={someFunction}
  onChange={someFunction}
  onBlur={someFunction}
/>
```

---

## Form Submission Flow

```jsx
<form onSubmit={handleSubmit(onSubmit)}>
```

1. User clicks submit
2. `handleSubmit` (built-in) validates all fields
3. **If errors** → displays error messages, stops
4. **If valid** → collects all values and passes to your `onSubmit` function

---

