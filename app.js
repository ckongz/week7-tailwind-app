const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Serve static files
app.use(express.static('public'));

// Read JSON data
const sampleItems = JSON.parse(
    fs.readFileSync('./data/items.json', 'utf8')
);

// Home Route
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Week 7 Tailwind App</title>
        <link rel="stylesheet" href="/output.css">
    </head>

    <body class="min-h-screen bg-gray-100 flex items-center justify-center">

        <div class="bg-white shadow-xl rounded-xl p-10 text-center max-w-lg">

            <h1 class="text-4xl font-bold text-indigo-700 mb-4">
                Week 7 Tailwind App
            </h1>

            <p class="text-gray-600 mb-6">
                Express.js + Tailwind CSS + JSON Mock Data
            </p>

            <a
                href="/gallery"
                class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
            >
                View Gallery
            </a>

        </div>

    </body>
    </html>
    `);
});

// Gallery Route
app.get('/gallery', (req, res) => {

    const cards = sampleItems.map(item => `
        <div class="bg-white rounded-xl shadow-xl p-6 hover:shadow-2xl transition">

            <h2 class="text-2xl font-bold text-indigo-700 mb-3">
                ${item.title}
            </h2>

            <p class="text-gray-600">
                ${item.note}
            </p>

        </div>
    `).join('');

    res.send(`
    <!DOCTYPE html>

    <html>

    <head>

        <title>Gallery</title>

        <link rel="stylesheet" href="/output.css">

    </head>

    <body class="bg-gray-100 min-h-screen">

        <div class="max-w-5xl mx-auto py-12 px-6">

            <h1 class="text-5xl font-bold text-center text-indigo-800 mb-3">
                Dynamic Gallery
            </h1>

            <p class="text-center text-gray-600 mb-10">
                These cards are loaded dynamically from <strong>items.json</strong>.
            </p>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                ${cards}

            </div>

            <div class="text-center mt-10">

                <a
                    href="/"
                    class="text-indigo-600 underline"
                >
                    ← Back Home
                </a>

            </div>

        </div>

    </body>

    </html>
    `);

});

// Custom 404
app.use((req, res) => {

    res.status(404).send(`
    <!DOCTYPE html>

    <html>

    <head>

        <title>404</title>

        <link rel="stylesheet" href="/output.css">

    </head>

    <body class="min-h-screen bg-gray-100 flex items-center justify-center">

        <div class="bg-white shadow-xl rounded-xl p-10 text-center">

            <h1 class="text-6xl font-bold text-red-600">
                404
            </h1>

            <p class="text-gray-600 mt-4">
                Oops! That page doesn't exist.
            </p>

            <a
                href="/gallery"
                class="inline-block mt-6 bg-indigo-600 text-white px-5 py-2 rounded-lg"
            >
                Back to Gallery
            </a>

        </div>

    </body>

    </html>
    `);

});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});