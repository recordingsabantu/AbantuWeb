# Static-site components

This repository has no React, JSX compiler, package manager or bundler. JSX files such as `Character.jsx` would not execute on GitHub Pages as-is. Reusable UI is currently implemented as semantic HTML sections with shared CSS and small progressive-enhancement scripts.

Component concepts and their static equivalents:

- `Character.jsx` → approved character `<article>` markup on `index.html` / `character-studio.html`, with image URL in `assets/catalog.json`.
- `AnimatedCharacter.jsx` → only add after reviewed frame assets exist; include static/reduced-motion fallback.
- `WorldMap.jsx` + `CityDistrict.jsx` → world and district cards in the homepage and `street-world.html`.

If the project later adopts React, migrate intentionally with a documented build/deploy pipeline; do not add JSX source to a static page and imply it is live.
