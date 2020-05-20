# Express.js Middlewares - Complete Guide

## 📌 What is Middleware?

**Middleware** functions are functions that have access to:
- The **Request object** (`req`)
- The **Response object** (`res`)
- The **next middleware function** (`next`)

### Key Definition:
> Middleware acts as a "gatekeeper" or checkpoint that a request must pass through before reaching the final route handler.

---

## 🎯 Core Concepts

### 1. **The Request-Response Cycle**

```
Client Request → Middleware 1 → Middleware 2 → Route Handler → Response
```

Each middleware can:
- Execute any code
- Modify request and response objects
- End the request-response cycle
- Call the next middleware in the stack

---

