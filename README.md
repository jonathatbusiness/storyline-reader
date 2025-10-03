# Storyline Reader

A simple **React**-based reader for running **Articulate Storyline** (or Rise) exported web packages.  
The project automatically checks for a course inside the `core/` folder and loads it inside an iframe.  
It does not require AWS S3 or external storage services — you can deploy it directly to static hosts like **Netlify**, **Vercel**, or any standard web server.

## Features

- Detects if a `meta.xml` file exists in the `core/` folder and redirects to the course.
- Checks if `story.html` is available before loading.
- Displays user-friendly messages when no content is found.
- Uses **React Router** (`HashRouter`) to handle navigation between the home screen and the player.
- Compatible with **Netlify** and other static hosting providers.

## Project Structure

├── public/
│ └── core/ # Folder where the exported Storyline package must be placed
│ ├── story.html
│ ├── meta.xml
│ └── (other package files)
├── src/
│ ├── App.jsx # Checks content and redirects to the player
│ ├── Player.jsx # Loads the course inside an iframe
│ ├── main.jsx # Entry point, defines routes
│ ├── App.css / Player.css
│ └── index.html

## How to Add Your Storyline Package

1. Export your course from **Articulate Storyline** or **Rise** as a **Web package**.
2. Place the exported files inside the `public/core` folder **before building**, then run:

```bash
npm install
npm run build
Deploy the generated dist/ folder to your hosting provider (e.g. Netlify, Vercel, or any static server).

Your Storyline package will already be inside dist/core/ if it was placed in public/core before the build.

👉 Alternatively, you can copy your exported Storyline package directly into the dist/core/ folder after the build and deploy it.
```
