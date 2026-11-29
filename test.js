const PORT = 3001;

async function runTest(label, route) {
    console.log(label);
    try {
        const start = Date.now();
        const response = await fetch(`http://localhost:${PORT}${route}`);
        const data = await response.json();

        console.log(`HTTP ${response.status} in ${Date.now() - start}ms`);
        console.log(data);
    }
    catch (err) {
        console.error('Test call failed:', err.message);
    }
    console.log();
}

async function main() {
    await runTest('Test 1: random quote for the tag motivation.',
        '/quote?tag=motivation');

    await runTest('Test 2: another motivation quote, could be a different one.',
        '/quote?tag=motivation');

    await runTest('Test 3: tag is not case sensitive.',
        '/quote?tag=Perseverance');

    await runTest('Test 4: err tag not found.',
        '/quote?tag=thisTagDoesNotExist');

    await runTest('Test 5: err tag is required.',
        '/quote');

    await runTest('Test 6: err tag is required when the tag is blank.',
        '/quote?tag=');

    await runTest('Test 7: list every tag with its quote count.',
        '/tags');
}
main();
