# EJS Template Engine - Short Notes 📝

## What is EJS?
**Embedded JavaScript** - A templating engine for generating HTML with JavaScript.

---

## Quick Setup

```bash
npm init -y
npm install express ejs
```

```javascript
// index.js
const express = require('express');
const app = express();

app.set('view engine', 'ejs');  // Enable EJS

app.get('/', (req, res) => {
    res.render('index', { name: 'John' });
});

app.listen(3000);
```

**File Structure:**
```
project/
├── views/          ← EJS files go here
│   ├── index.ejs
│   └── partials/
├── index.js
└── package.json
```

---

## 3 EJS Tags

| Tag | Purpose | Example |
|-----|---------|---------|
| `<%= %>` | **Output** (escaped) | `<h1>Hi <%= name %></h1>` |
| `<% %>` | **JavaScript** (no output) | `<% if(x > 5) { %>` |
| `<%- %>` | **Raw HTML** (partials) | `<%- include('navbar') %>` |

---

## Core Concepts

### 1️⃣ Passing Data
```javascript
// Server
res.render('page', { 
    title: 'Home',
    items: [1, 2, 3]
});
```

```ejs
<!-- Template -->
<h1><%= title %></h1>
```

### 2️⃣ Loops
```ejs
<ul>
    <% items.forEach(item => { %>
        <li><%= item %></li>
    <% }) %>
</ul>
```

