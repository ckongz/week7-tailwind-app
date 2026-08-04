# Week 7 Tailwind App

A small Express.js app styled with Tailwind CSS.

## Features

- Express.js web server
- Static file serving using `express.static()`
- Tailwind CSS styling
- Dynamic `/gallery` page using data from `data/items.json`
- Custom 404 error page

## Setup

1. Clone the repository

```bash
git clone https://github.com/ckongz/week7-tailwind-app.git
```

2. Install dependencies

```bash
npm install
```

3. Start the Tailwind CSS watcher (Terminal 1)

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./public/output.css --watch
```

4. Start the Express server (Terminal 2)

```bash
node app.js
```

5. Open your browser and visit:

```
http://localhost:3000/gallery
```

## Project Structure

```
week7-tailwind-app/
│
├── data/
│   └── items.json
├── public/
│   ├── index-test.html
│   └── output.css
├── src/
│   └── input.css
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## Author

**Sophia Casey M. Ong**  
BS Information Technology – Web Development  
Holy Angel University