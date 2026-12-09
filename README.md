# AbantuWeb.Designer — organised static-site architecture

This repository is currently a **static HTML/CSS/JavaScript website**, not a React/Vite application. Keep the published pages dependency-light and GitHub Pages compatible. The requested JSX names are useful component concepts, but JSX files would not run here without adding a build toolchain; the architecture below places real files where they belong without introducing a broken framework migration.

## Project map

```text
/
├── index.html, about.html, compliance.html, character-studio.html
├── street-world.html, kasi-worlds.html, template-preview.html
├── script.js, kasi-worlds.js, styles.css, kasi-worlds.css
├── template-preview.js, template-preview.css, site-enhancements.css
├── assets/
│   ├── catalog.json               # source-of-truth asset inventory and URL map
│   ├── characters/                # identity registry and approved exports
│   ├── environments/              # street and neighborhood artwork
│   ├── buildings/                 # district/building illustrations
│   ├── icons/                     # original SVG symbol library
│   └── animations/                # reviewed sequences and sprite sheets
├── components/README.md           # static-site component conventions
├── pages/README.md                # published page inventory (root links preserved)
├── styles/README.md               # stylesheet ownership and load order
├── templates/README.md            # preview catalog and scope notes
└── locales/                       # source strings and translation governance
```

## Asset placement and uploads

`assets/catalog.json` records current asset URLs and their status. Some original image files were uploaded to the repository root folders (`sakhile-chiliza/` and root-level MaWeb GIF) before the canonical asset library was created. Their existing URLs are intentionally retained so current pages continue to work. Move those binary files into `assets/characters/{id}/` only when the actual files are available to copy; do not create empty/bogus exports or break deployed image links. New approved uploads should follow the canonical paths in `assets/characters/README.md` and then update the catalog.

The reference character sheets supplied in chat are not automatically repository files. Upload original individual artwork (not just a multi-character sheet) before treating each character portrait or pose as an approved individual asset.

## Local preview

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. Verify key pages and image URLs locally before publishing. See `locales/README.md` for the translation release rules.
