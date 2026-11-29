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

// GET /quote?tag=motivation
app.get('/quote', (req, res) => {
    const tag = req.query.tag;

    if (typeof tag !== 'string' || tag.trim() === '') {
        return res.status(400).json({
            error: 'tag is required'
        })
    }

    const wanted = tag.trim().toLowerCase();
    const matches = loadQuotes().filter((quote) => {
        return quote.tags.some((t) => t.toLowerCase() === wanted)
    })

    if (matches.length == 0) {
        return res.status(404).json({
            error: 'tag not found'
        })
    }

    const picked = matches[Math.floor(Math.random() * matches.length)];

    res.status(200).json({
        tag: wanted,
        quote: picked.text,
        author: picked.author
    })
});

app.get('/tags', (req, res) => {
    const counts = {};

    for (const quote of loadQuotes()) {
        for (const t of quote.tags) {
            const name = t.toLowerCase();
            counts[name] = (counts[name] || 0) + 1;
        }
    }

    const tags = Object.keys(counts).sort().map((name) => {
        return { tag: name, count: counts[name] }
    })

    res.status(200).json({ tags })
});

app.listen(PORT, () => {
    console.log(`Server on http://localhost:${PORT}`)
});
