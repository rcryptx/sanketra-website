# SANKETRA — Website

Single-page informational website for **SANKETRA**, a wearable-based personal safety project: a wrist gesture or a manual SOS button is intended to raise a local alert, with a phone-connected alert pathway planned.

This repository contains **only the website**. The Android companion app, firmware and backend are separate and are not present here.

## Stack

- Plain HTML, CSS and vanilla JavaScript — no framework and no build step.
- No npm dependencies (the Google Fonts stylesheet is the only external request).
- Google Fonts (Inter + JetBrains Mono) loaded from `fonts.googleapis.com` / `fonts.gstatic.com`.

### Structure

| Path | Purpose |
|---|---|
| `index.html` | Entry point — all page content, metadata and the inline SVG icon sprite |
| `styles.css` | All styling, including the dark and light themes |
| `theme-init.js` | Early theme initialisation (localStorage / system preference, runs before layout) |
| `theme.js` | Theme toggle, preference persistence and system-theme fallback |
| `navigation.js` | Closes the mobile navigation after a link is chosen |
| `faq.js` | FAQ accordion behaviour (single-open per category, `aria-expanded`) |
| `working-model.js` | Working Model carousel (8 slides, next/prev, indicators, keyboard, touch) |
| `assets/favicon.svg` | Favicon |
| `assets/hero-circuit.svg` | Circuit artwork used in the hero and as the page background |
| `assets/og-image.svg` | 1200×630 social-sharing image |
| `docs/brand-guidelines.md` | Brand foundation and voice guidelines |
| `docs/faq-master.md` | Authoritative FAQ source (nine categories, approved answers) |
| `docs/research-register.md` | Research register |
| `docs/security-checklist.md` | Pre-deployment security checklist |
| `docs/security-findings.md` | Security findings log |
| `docs/security-hardening.md` | Applied security hardening record |
| `docs/security-maintenance.md` | Ongoing security maintenance schedule |
| `robots.txt` | Crawler directive (no sitemap — no production domain is confirmed) |
| `vercel.json` | Vercel deployment configuration: security headers and cache policies |

## Pages and sections

`index.html` is a single-page site with these sections:

1. **Hero** — project tagline, status badge, two CTAs, circuit artwork panel
2. **01 / The Intent** — problem and design intent
3. **02 / System Overview** — local alert path (gesture + SOS → ESP32-C3 → buzzer/LED) and planned connected pathway (BLE → Android app → phone GPS → backend → trusted-group alert)
4. **03 / First-Build Hardware** — ESP32-C3 Super Mini, MPU6050, SOS button, buzzer and LED
5. **04 / Security & Privacy** — design requirements only (SOS message integrity, trusted-contact access control, location privacy, permission minimization, secure communication design, testing and threat modeling)
6. **05 / Development Roadmap** — documented, pending, planned, unavailable items
7. **06 / Project Resources** — source repository link only
8. **07 / FAQ** — nine categories (General Understanding; Problem and Use Cases; Hardware and Components; Gesture Detection and Manual SOS; Connectivity, Bluetooth and GPS; Android Application; plus remaining categories per `docs/faq-master.md`), all answers reflecting design-stage status
9. **Working Model** — eight slides with navigation, indicators, keyboard and touch support

## Theme system

Two files cooperate:

- `theme-init.js` runs first (deferred, before `theme.js`). It reads `sanketra-theme` from `localStorage`, validates it is `"dark"` or `"light"`, falls back to `prefers-color-scheme`, sets `document.documentElement.dataset.theme`, and exposes `window.sanketraThemeState` (`hasPreference`, `storageUnavailable`).
- `theme.js` applies the theme to the DOM and `theme-color` meta tag, restores the toggle state, listens for system theme changes when no user preference exists, persists the user's choice on toggle, and shows a warning when `localStorage` is unavailable.

Theme values: `dark` (default) and `light`. CSS variables live in `:root` (dark) and `:root[data-theme="light"]` (light), plus a `prefers-color-scheme: light` fallback for `:root:not([data-theme])`.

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
- Resize to desktop (1440px), tablet (768px) and mobile (375px) widths — check there is no horizontal overflow and that the hero, hardware cards, system flow, roadmap, resources and Working Model render correctly.
- Toggle the theme (dark ↔ light) and reload to confirm the preference persists.
- Below 760px, open the mobile menu, follow a link and confirm the menu closes.
- Working Model: click through all eight slides, use next/prev buttons, indicators, left/right arrow keys and touch swipe.
- FAQ: open each of the nine categories; confirm single-open behaviour within a category.
- Confirm every internal anchor and the repository link resolve correctly.
- Check deployed security headers (see Security hardening below).

## Security hardening

The site is deployed on Vercel with `vercel.json` configuring:

**Global security headers** (all responses):
- `Content-Security-Policy`: `default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self'; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests;`
- `Strict-Transport-Security`: `max-age=31536000`
- `X-Content-Type-Options`: `nosniff`
- `X-Frame-Options`: `DENY`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), ambient-light-sensor=(), autoplay=(), encrypted-media=(), fullscreen=()`

**Cache policies:**
- `/assets/*`, `/styles.css`, `/*.js`: `public, max-age=31536000, immutable`
- `/index.html`: `no-cache`
- `/robots.txt`: `public, max-age=86400`

**Other Vercel settings:** `cleanUrls: true`, `trailingSlash: false`.

Only the Google Fonts stylesheet is an external request; it is allowed by CSP via `style-src` and `font-src`. No inline scripts or eval are used. No mixed content is expected on HTTPS.

See also `docs/security-hardening.md`, `docs/security-checklist.md`, `docs/security-findings.md` and `docs/security-maintenance.md`.

## Deployment (Vercel)

`vercel.json` is the provider-specific configuration. It is already committed, so no additional provider config is required for Vercel.

Asset references are relative (`assets/…`), so deployment works in a subpath without changes. Immutable caching is safe for `/assets/*`, `styles.css` and `*.js` because filenames are not content-hashed; if a file changes without a name change, clients may keep the stale immutable copy until `max-age` expires. `index.html` uses `no-cache` so HTML updates propagate quickly.

The site is static and can also be hosted on any static host (GitHub Pages, etc.). If deploying elsewhere, replicate the headers and cache policies above in the host's own settings.

If deploying to GitHub Pages from this repository:

1. Commit and push `main`.
2. In the repository settings, configure **Pages** to deploy from branch `main`, folder `/ (root)`.
3. No build command or output directory is required.

## Known limitations

- No canonical production domain is confirmed, so `og:url` and `twitter:url` are intentionally omitted and some social crawlers that require absolute `og:image` URLs will not render a card until the site is served from its final URL.
- The site is a design-stage project: no hardware build, firmware or connected features are implemented or tested yet.
- Fonts load from Google Fonts; if that request is blocked, the system fallback fonts are used.
- Security controls described on the site are design requirements only, not implemented, verified or certified controls.
- Immutable cache headers mean updated JS/CSS/assets may be served stale to returning visitors until the one-year `max-age` expires unless filenames change.
