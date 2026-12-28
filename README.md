# CODE UNIVERSE v2

A responsive Arabic/English programming-learning frontend with 20 language examples, including **Lua**, a searchable language library, learning-path cards, animated 3D-style hero artwork, and a JavaScript browser playground.

## Publish on Vercel

This is a static site. Upload `index.html`, `style.css`, `app.js`, and `README.md` to the root of the existing GitHub repository. Vercel settings:
- Framework Preset: Other
- Root Directory: `./`
- Build Command: leave empty
- Output Directory: leave empty (or `.` if the dashboard requires a value)

Vercel will redeploy automatically after the GitHub commit.

## Important execution limits

- JavaScript is executed in a sandboxed browser iframe with a short timeout.
- The other languages (including Lua, Python, C/C++, Java, C#, Go, Rust, PHP, SQL, Ruby, Kotlin, Swift, Dart, Bash, R, Perl, and Scala) have selectable examples in the editor, but **are not executed yet**.
- Running arbitrary code for those languages requires a separately hosted, securely isolated execution service. Do not expose an unrestricted shell or run user code directly inside the website server.
- The former public Piston API is no longer freely available as of 15 February 2026; use an authorized service or deploy your own isolated runner. See https://github.com/engineer-man/piston.

## Files

- `index.html` — page structure
- `style.css` — responsive design and motion
- `app.js` — language library, localization, editor, and browser JavaScript runner
