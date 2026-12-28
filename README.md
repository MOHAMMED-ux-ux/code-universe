# CODE UNIVERSE v2

A responsive Arabic/English programming-learning frontend with 20 language examples, including **Lua**, a searchable language library, learning-path cards, animated 3D-style hero artwork, and a JavaScript browser playground.

## Publish on Vercel

This is a static site. Upload all files to the root of the existing GitHub repository. Vercel settings:
- Framework Preset: Other
- Root Directory: `./`
- Build Command: leave empty
- Output Directory: leave empty (or `.` if the dashboard requires a value)

Vercel will redeploy automatically after the GitHub commit.

## Execution

JavaScript, TypeScript, Python (Pyodide), Lua (wasmoon) and SQL (sql.js) run in a Web Worker; engines load from cdn.jsdelivr.net. Other languages are not executed.

## Files

`index.html`, `style.css`, `app.js`, `lessons.js` (lessons), `runner.js` (code execution), `effects.js` (3D and animation), `more.js` (extra lessons, challenges), `en.js` (English), `lua.js` (full Lua course).
