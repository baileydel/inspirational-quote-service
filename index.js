const express = require('express')
const fs = require('fs')
const path = require('path')

const app = express();
const PORT = 3001;

const QUOTES_FILE = path.join(__dirname, 'quotes.json');

// Reads quotes.json on every request. Each quote looks like {text, author, tags: []}
function loadQuotes() {
    const raw = fs.readFileSync(QUOTES_FILE, 'utf8');
    const quotes = JSON.parse(raw);

    if (!Array.isArray(quotes)) {
        throw new Error('quotes.json must be an Array of quotes')
    }

    // Skip quotes that are missing a field.
    const valid = quotes.filter((quote) => {
        return quote != null
            && typeof quote.text === 'string'
            && typeof quote.author === 'string'
            && Array.isArray(quote.tags)
    })

    return valid.map((quote) => {
        const tags = quote.tags
            .filter((t) => typeof t === 'string' && t.trim() !== '')
            .map((t) => t.trim().toLowerCase())

        return { text: quote.text, author: quote.author, tags: [...new Set(tags)] }
    })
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
    const matches = loadQuotes().filter((quote) => quote.tags.includes(wanted))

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
        for (const name of quote.tags) {
            counts[name] = (counts[name] || 0) + 1;
        }
    }

    const tags = Object.keys(counts).sort().map((name) => {
        return { tag: name, count: counts[name] }
    })

    res.status(200).json({ tags })
});

// Any other route
app.use((req, res) => {
    res.status(404).json({
        error: 'route not found'
    })
});

app.use((err, req, res, next) => {
    console.error('Could not load quotes.json:', err.message)

    res.status(500).json({
        error: 'quote data could not be loaded'
    })
});

app.listen(PORT, () => {
    console.log(`Server on http://localhost:${PORT}`)
});
