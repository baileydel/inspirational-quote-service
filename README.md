# Inspirational Quote Service

## Author
Bailey Delker

## Requirements
    Node.js v18+

## Setup

Install dependencies
```
     npm install
```
Run server
```
    node index.js
```

Run test script (in a second terminal, while the server is running)
```
    node test.js
```

The service runs at http://localhost:3001.

## Description
This microservice returns inspirational quotes by tag. A task tracking app can ask for a quote tagged "motivation" and show it next to the user's upcoming tasks.

To request data, send an HTTP request with the GET method to one of the two routes listed below.
To receive the data, read the response from the request, it will always be a JSON object.

There are two ways to use this service:

## 1. Get a quote by tag
With the route /quote, send the tag you want as a query parameter:

    GET /quote?tag=motivation

tag: The tag you want a quote for

Response: Random tag containing quote.

```
{
    "tag": "motivation",
    "quote": "Nothing will work unless you do.",
    "author": "Maya Angelou"
}
```

| Field | Type | Details |
| --- | --- | --- |
| tag | String | The tag that was requested |
| quote | String | The text of the quote |
| author | String | Who said it |

## 2. List all available tags
With the route /tags, no parameters are needed:

    GET /tags

The tags are in alphabetical order.

```
{
    "tags": [
        { "tag": "coding", "count": 10 },
        { "tag": "confidence", "count": 9 },
        { "tag": "courage", "count": 18 },
        { "tag": "creativity", "count": 17 },
        { "tag": "focus", "count": 21 },
        { "tag": "learning", "count": 23 },
        { "tag": "motivation", "count": 34 },
        { "tag": "perseverance", "count": 29 },
        { "tag": "planning", "count": 13 },
        { "tag": "productivity", "count": 28 },
        { "tag": "rest", "count": 13 },
        { "tag": "teamwork", "count": 12 }
    ]
}
```

| Field | Type | Details |
| --- | --- | --- |
| tags | Array | One entry for each tag |
| tags[].tag | String | The name of the tag, this is what you send to /quote |
| tags[].count | Number | How many quotes have that tag |

## Errors
| Status | Response | Details |
| --- | --- | --- |
| 400 | `{ "error": "tag is required" }` | /quote was called with no tag |
| 404 | `{ "error": "tag not found" }` | Non existent quote tag |
| 404 | `{ "error": "route not found" }` | The route does not exist |
| 500 | `{ "error": "quote data could not be loaded" }` | quotes.json is not loaded |

## Example request
```
const response = await fetch(`http://localhost:${PORT}/quote?tag=motivation`);
```

## Example receive
```
const response = await fetch(`http://localhost:${PORT}/quote?tag=motivation`);
const data = await response.json();

if (data.error) {
    console.log("No quote:", data.error)
}
else {
    console.log(`"${data.quote}" - ${data.author}`)
}
```

Getting the list of tags works the same way:
```
const response = await fetch(`http://localhost:${PORT}/tags`);
const data = await response.json();

for (const entry of data.tags) {
    console.log(`${entry.tag} has ${entry.count} quotes`)
}
```

## Adding quotes and tags
All of the quotes are in `quotes.json`. To add a quote, add another object to the list:

```
{
    "text": "The best way out is always through.",
    "author": "Robert Frost",
    "tags": ["perseverance"]
}
```