# Stylesheet ownership

- `styles.css` — homepage design system and responsive layout.
- `kasi-worlds.css` — street-world page.
- `template-preview.css` — marketplace preview page.
- `brand-overrides.css`, `brand-fixes.css`, `site-enhancements.css` — existing scoped brand/accessibility refinements; check references before editing.

Keep page-specific rules with their page. Use shared design tokens consistently, support keyboard focus and mobile layouts, and honor `prefers-reduced-motion`. Root HTML pages are kept at the root for GitHub Pages URL compatibility.
