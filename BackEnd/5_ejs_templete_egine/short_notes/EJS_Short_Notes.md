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

