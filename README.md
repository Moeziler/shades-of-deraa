# ShadesOfDeraa

Static recreation of the ShadesOfDeraa fine art gallery site (same layout, theme, fonts and sections), built with plain HTML, Tailwind (CDN) and a little vanilla JavaScript. No build step.

- Run locally: open `index.html`, or serve the folder (`python3 -m http.server`).
- Deploy: GitHub Pages from the main branch root.
- Images: `script.js` loads artwork from `IMG_BASE`. To self-host, download the files into an `images/` folder and set `IMG_BASE = 'images/'`.
