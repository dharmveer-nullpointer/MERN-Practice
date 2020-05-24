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

## ⚙️ The `next()` Function

The `next()` function is **critical** for the middleware chain to work properly.

### Rules:
1. If middleware **doesn't send a response**, it **MUST** call `next()`
2. Failing to call `next()` will leave the request "hanging"
3. Browser will eventually timeout if `next()` is not called

### Example:

```javascript
// ❌ BAD - Request will hang
app.use((req, res, next) => {
    console.log('Middleware executed');
    // Missing next() - Request stuck!
});

// ✅ GOOD - Passes control to next middleware
app.use((req, res, next) => {
    console.log('Middleware executed');
    next(); // Control moves to next middleware
});

// ✅ ALSO GOOD - Sends response (no next needed)
app.use((req, res, next) => {
    res.send('Response sent - no next needed');
});
```

---

