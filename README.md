# SANKETRA — Website

Single-page informational website for **SANKETRA**, a wearable-based personal safety project: a wrist gesture or a manual SOS button is intended to raise a local alert, with a phone-connected alert pathway planned.

This repository contains **only the website**. The Android companion app, firmware and backend are separate and are not present here.

## Stack

- Plain HTML, CSS and vanilla JavaScript — no framework and no build step.
- No dependencies (the Google Fonts stylesheet is the only external request).

### Structure

| Path | Purpose |
|---|---|
| `index.html` | Entry point — all page content, metadata and the inline SVG icon sprite |
| `styles.css` | All styling, including the dark and light themes |
| `theme.js` | Theme toggle, preference persistence and system-theme fallback |
| `navigation.js` | Closes the mobile navigation after a link is chosen |
| `assets/favicon.svg` | Favicon |
| `assets/hero-circuit.svg` | Circuit artwork used in the hero and as the page background |
| `assets/og-image.svg` | 1200×630 social-sharing image |
| `docs/brand-guidelines.md` | Brand foundation and voice guidelines |
| `robots.txt` | Crawler directive (no sitemap — no production domain is confirmed) |

## Local development

No install or build step is required. Serve the repository root with any static file server; opening `index.html` directly also works, although a local server more closely matches production.

With Python (3.x):

```powershell
python -m http.server 8000
```

With Node.js:

```powershell
npx --yes serve . -l 8000
```

Then open `http://localhost:8000/`. Use another port if 8000 is busy.

## Testing

There is no automated test suite. Verify manually:

- Load the page and check the console for errors and any failed requests.
- Resize to desktop (1440px), tablet (768px) and mobile (375px) widths — check there is no horizontal overflow and that the hero, hardware cards, system flow, roadmap and resources render correctly.
- Toggle the theme (dark ↔ light) and reload to confirm the preference persists.
- Below 760px, open the mobile menu, follow a link and confirm the menu closes.
- Confirm every internal anchor and the repository link resolve correctly.

## Deployment

The site is static, so it can be hosted on any static host. Asset references are relative (`assets/…`), so deployment works in a subpath without changes.

If deploying to GitHub Pages from this repository:

1. Commit and push `main`.
2. In the repository settings, configure **Pages** to deploy from branch `main`, folder `/ (root)`.
3. No build command or output directory is required.

No provider-specific configuration (workflow, headers or redirect file) is included, because a host has not been selected yet. Once the host is known:

- Serve the repository root as the document root; `/` should serve `index.html`.
- Set a long `Cache-Control` for `/assets/*` (content is versioned in git) and a short or no-cache policy for `/index.html`, `styles.css`, `theme.js` and `navigation.js`.
- Any security headers should be configured in the chosen host's own settings.
- Once a canonical URL exists, add `og:url`, `twitter:url`, an absolute `og:image` URL and a `Sitemap:` line to `robots.txt` (plus a `sitemap.xml`).

## Known limitations

- No canonical production domain is confirmed, so `og:url` and `twitter:url` are intentionally omitted and some social crawlers that require absolute `og:image` URLs will not render a card until the site is served from its final URL.
- The site is a design-stage project: no hardware build, firmware or connected features are implemented or tested yet.
- Fonts load from Google Fonts; if that request is blocked, the system fallback fonts are used.
