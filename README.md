# Ahmed Elbitarr — Interactive 3D Portfolio

## Project files
- `index.html` — existing Three.js scene, interaction, layout and content renderer.
- `portfolioData.js` — centralized portfolio content (`export const portfolioData`).

## Run locally
The project uses JavaScript ES modules and imports the bundled Three.js. Do not open `index.html` directly as a file.

Run a local server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

Alternatively, use VS Code Live Server.

## Interaction
- Drag to rotate the existing floating-island scene.
- Scroll or pinch to zoom.
- Select a 3D structure or the navigation links to open its content.
- The five existing scene destinations are retained: Identity, Expertise, Journey, Work and Contact.

## Updating content
Edit `portfolioData.js`. It contains the header, hero, projects, experience, education, skill categories and contact information. The Three.js scene and content renderer remain in `index.html`.

## Dependencies
Three.js 0.160.0 is bundled locally in `vendor/three/` (MIT license), so no CDN is needed for the 3D scene. Only Google Fonts load online; if offline, fallback fonts are used.

## Deploy free on GitHub Pages
1. Create a public repo on github.com (e.g. `portfolio`).
2. Upload all files in this folder to the repo root (keep `.nojekyll` and `vendor/`).
3. Repo Settings > Pages > Source: "Deploy from a branch" > Branch: `main` / `/ (root)` > Save.
4. After ~1 minute the site is live at `https://<username>.github.io/portfolio/`.
