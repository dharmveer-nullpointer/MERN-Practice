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

## 💡 Practical Uses of Middleware

### 1. **Logging Requests**

Track when requests are made and what method was used:

```javascript
const fs = require('fs');

// Logging middleware
app.use((req, res, next) => {
    const log = `${Date.now()} - ${req.method} - ${req.url}\n`;
    
    // Log to console
    console.log(log);
    
    // Save to file
    fs.appendFileSync('logs.txt', log);
    
    next(); // Pass control to next middleware
});
```

**📖 Detailed Explanation:**

**What is `fs`?**
- **Point 1**: `fs` stands for "File System"
- **Point 2**: Built-in Node.js module (no installation needed)
- **Point 3**: Used to read/write files on your computer
- **Point 4**: Must import it: `const fs = require('fs');`

**What is `Date.now()`?**
- **Point 1**: Returns current timestamp in milliseconds
- **Point 2**: Milliseconds since January 1, 1970 (Unix epoch)
- **Point 3**: Example: `1738396800000`
- **Point 4**: Used for tracking when events happen
- **Point 5**: Can convert to readable date: `new Date(1738396800000)` → `2026-02-01...`

**What is `req.method`?**
- **Point 1**: HTTP method/verb used for the request
- **Point 2**: Common values: `GET`, `POST`, `PUT`, `DELETE`, `PATCH`
- **Point 3**: **GET** = Fetch data (like viewing a page)
- **Point 4**: **POST** = Send data (like submitting a form)
- **Point 5**: **PUT** = Update entire resource
- **Point 6**: **DELETE** = Remove resource

**What is `req.url`?**
- **Point 1**: The URL path being requested
- **Point 2**: Example: If user visits `http://localhost:3000/about`, `req.url` = `/about`
- **Point 3**: Does NOT include domain name, only the path
- **Point 4**: Includes query parameters: `/search?q=hello` → `req.url` = `/search?q=hello`

**Breaking down the code:**

```javascript
app.use((req, res, next) => {
```
- **Point 1**: Defines middleware that runs on EVERY request
- **Point 2**: No path specified, so applies to all routes
- **Point 3**: Runs before any route handlers

```javascript
    const log = `${Date.now()} - ${req.method} - ${req.url}\n`;
```
- **Point 1**: Creates a log message string using template literals
- **Point 2**: `${...}` = Inserts variable values into string
- **Point 3**: Format: `timestamp - method - url`
- **Point 4**: `\n` = Newline character (starts new line in file)
- **Point 5**: Example result: `1738396800000 - GET - /about\n`

```javascript
    console.log(log);
```
- **Point 1**: Prints log to terminal/console
- **Point 2**: Helps developers see what's happening in real-time
- **Point 3**: Visible in terminal where you ran `node app.js`

```javascript
    fs.appendFileSync('logs.txt', log);
```
- **Point 1**: Writes log to a file named `logs.txt`
- **Point 2**: **appendFileSync** = Adds to END of file (doesn't overwrite)
- **Point 3**: **Sync** = Synchronous (waits for file write to complete)
- **Point 4**: Creates `logs.txt` if it doesn't exist
- **Point 5**: File will be in same folder as your app

```javascript
    next();
```
- **Point 1**: Passes control to next middleware/route
- **Point 2**: MUST call this or request will hang
- **Point 3**: Without `next()`, browser will keep loading forever

**logs.txt output:**
```
1738396800000 - GET - /
1738396801000 - POST - /about
1738396802000 - GET - /contact
1738396803000 - DELETE - /user/5
```

**Real-World Use Cases:**
- **Point 1**: Debug issues - see what routes are being hit
- **Point 2**: Track API usage - how many requests per day
- **Point 3**: Security - detect suspicious activity patterns
- **Point 4**: Performance - identify slow routes
- **Point 5**: Analytics - understand user behavior

---

### 2. **Modifying Request Object**

Add custom properties to `req` for use in later routes:

```javascript
// Add user information to request
app.use((req, res, next) => {
    req.user = "Harry";
    req.timestamp = Date.now();
    next();
});

// Access modified request in routes
app.get('/about', (req, res) => {
    res.send(`Hello ${req.user}!`); // Output: Hello Harry!
});
```

**📖 Detailed Explanation:**

**What is the Request Object (`req`)?**
- **Point 1**: JavaScript object that contains ALL information about the HTTP request
- **Point 2**: Created automatically by Express for every incoming request
- **Point 3**: Contains: headers, body, URL, method, cookies, etc.
- **Point 4**: You can ADD your own custom properties to it
- **Point 5**: Changes persist throughout the request-response cycle

**Why Modify the Request Object?**
- **Point 1**: Share data between middleware and routes
- **Point 2**: Avoid repeating same code in multiple routes
- **Point 3**: Store user info after authentication
- **Point 4**: Add computed values that multiple routes need
- **Point 5**: Attach database connections or utility functions

**Breaking down the code:**

```javascript
app.use((req, res, next) => {
```
- **Point 1**: Middleware that runs on every request
- **Point 2**: Executes BEFORE your route handlers
- **Point 3**: Purpose: Prepare/modify request object

```javascript
    req.user = "Harry";
```
- **Point 1**: Adds a NEW property `user` to the request object
- **Point 2**: `req` originally doesn't have a `user` property
- **Point 3**: Sets value to `"Harry"`
- **Point 4**: Property name can be ANYTHING: `req.user`, `req.currentUser`, `req.harry`, etc.
- **Point 5**: This value will be available in ALL subsequent middleware and routes

```javascript
    req.timestamp = Date.now();
```
- **Point 1**: Adds another custom property `timestamp`
- **Point 2**: Stores when the request was received
- **Point 3**: Useful for tracking request processing time
- **Point 4**: Multiple custom properties can be added

```javascript
    next();
```
- **Point 1**: Moves to next middleware/route
- **Point 2**: Custom properties remain available in next middleware

```javascript
app.get('/about', (req, res) => {
```
- **Point 1**: Route handler for `/about` page
- **Point 2**: Receives the SAME `req` object modified by middleware
- **Point 3**: Runs AFTER the middleware

```javascript
    res.send(`Hello ${req.user}!`);
```
- **Point 1**: Accesses `req.user` property added by middleware
- **Point 2**: Value is `"Harry"` (from middleware)
- **Point 3**: Template literal inserts value: `Hello Harry!`
- **Point 4**: Sends response to client

**Execution Flow:**

```
1. Client requests: GET /about

2. Middleware runs first:
   - Sets: req.user = "Harry"
   - Sets: req.timestamp = 1738396800000
   - Calls: next()

3. Route handler runs:
   - Accesses: req.user (value is "Harry")
   - Sends: "Hello Harry!"

4. Response sent to client
```

**Real-World Example - User Authentication:**

```javascript
// Authentication middleware
app.use((req, res, next) => {
    // Simulate getting user from database
    const userId = req.headers['user-id']; // Get from header
    
    if (userId) {
        // Fetch user from database (simplified)
        req.user = {
            id: userId,
            name: "Harry Potter",
            email: "harry@hogwarts.com",
            role: "admin"
        };
    }
    
    next();
});

// Multiple routes can now access req.user
app.get('/profile', (req, res) => {
    if (!req.user) {
        return res.status(401).send('Please login');
    }
    res.json(req.user); // Send user data
});

app.get('/settings', (req, res) => {
    if (!req.user) {
        return res.status(401).send('Please login');
    }
    res.send(`Settings for ${req.user.name}`);
});

app.get('/dashboard', (req, res) => {
    if (!req.user) {
        return res.status(401).send('Please login');
    }
    
    if (req.user.role !== 'admin') {
        return res.status(403).send('Admin only');
    }
    
    res.send('Admin Dashboard');
});
```

**Benefits of This Approach:**
- **Point 1**: Write authentication logic ONCE (in middleware)
- **Point 2**: Use `req.user` in ANY route without repeating code
- **Point 3**: Cleaner, more maintainable code
- **Point 4**: Easy to update user info in one place
- **Point 5**: Consistent user data across all routes

**What properties can `req` have?**

**Built-in properties:**
- `req.method` - HTTP method (GET, POST, etc.)
- `req.url` - Requested URL path
- `req.headers` - HTTP headers object
- `req.body` - Request body (needs body parser)
- `req.params` - URL parameters (e.g., `/user/:id`)
- `req.query` - Query string parameters (e.g., `?name=Harry`)
- `req.cookies` - Cookies (needs cookie parser)

**Custom properties YOU can add:**
- `req.user` - User information
- `req.timestamp` - Request time
- `req.isAuthenticated` - Boolean flag
- `req.db` - Database connection
- `req.harry` - Literally anything!
- `req.customData` - Any custom data

---

