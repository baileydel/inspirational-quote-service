const express = require('express')
const fs = require('fs')
const path = require('path')

const app = express();
const PORT = 3001;

const QUOTES_FILE = path.join(__dirname, 'quotes.json');

// Reads quotes.json on every request. Each quote looks like {text, author, tags: []}
function loadQuotes() {
    const raw = fs.readFileSync(QUOTES_FILE, 'utf8');
    return JSON.parse(raw);
}

app.listen(PORT, () => {
    console.log(`Server on http://localhost:${PORT}`)
});
