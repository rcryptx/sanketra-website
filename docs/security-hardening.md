# SANKETRA Website — Security Hardening

## Security Architecture

The SANKETRA website is a static, single-page informational site built with vanilla HTML, CSS, and JavaScript. There is no backend, no authentication, no database, no API, and no user input. The attack surface is limited to client-side browser security and hosting configuration.

### Technology Stack

| Component | Technology |
|---|---|
| HTML | index.html (single page) |
| CSS | styles.css |
| JavaScript | theme.js, navigation.js, faq.js, working-model.js, theme-init.js |
| Fonts | Google Fonts (Inter, JetBrains Mono) via fonts.googleapis.com / fonts.gstatic.com |
| Assets | SVG (favicon, hero circuit, OG image) |
| Hosting | Vercel (configured via vercel.json) |

## Attack Surface

The following attack surfaces were reviewed:

| Surface | Status | Notes |
|---|---|---|
| XSS (reflected/stored/DOM) | Not applicable | No user input, no forms, no dynamic content injection |
| Unsafe DOM manipulation | Not present | No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `eval()`, or `Function()` constructors |
| External scripts | Minimal | Only Google Fonts CSS (trusted, standard) |
| Browser storage | localStorage | Stores only `sanketra-theme` preference (dark/light) |
| External links | One link | GitHub repository link with `rel="noopener noreferrer"` |
| Inline scripts | Removed | Formerly inline theme init; moved to `theme-init.js` |
| Inline styles | None | All styles in `styles.css` |
| Forms | None | No forms exist on the site |
| Authentication | None | No auth, login, or session management |
| API endpoints | None | No backend or API integration |

## Implemented Security Controls

### 1. Content Security Policy (CSP)

Configured in `vercel.json`:

```
default-src 'self';
script-src 'self';
style-src 'self' https://fonts.googleapis.com;
font-src https://fonts.gstatic.com;
img-src 'self';
connect-src 'self';
frame-src 'none';
object-src 'none';
base-uri 'self';
form-action 'self';
frame-ancestors 'none';
upgrade-insecure-requests;
```

**Justification:**
- All JavaScript is self-hosted (`script-src 'self'`)
- Inline script removed and externalized to `theme-init.js` (no `unsafe-inline`)
- Google Fonts CSS loaded from `fonts.googleapis.com` (`style-src`)
- Font files loaded from `fonts.gstatic.com` (`font-src`)
- All images are self-hosted SVGs (`img-src 'self'`)
- No framing allowed (`frame-ancestors 'none'`, `X-Frame-Options: DENY`)
- No plugins/objects (`object-src 'none'`)
- Base URI restricted (`base-uri 'self'`)
- Form actions restricted (`form-action 'self'`)
- Insecure requests upgraded (`upgrade-insecure-requests`)

### 2. HTTP Security Headers

| Header | Value | Purpose |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | Prevent MIME-type sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limit referrer information |
| `X-Frame-Options` | `DENY` | Prevent clickjacking (defense in depth with CSP) |
| `Permissions-Policy` | Restrictive | Disable camera, microphone, geolocation, and other sensitive browser features |
| `Strict-Transport-Security` | `max-age=31536000` | Enforce HTTPS for 1 year |
| `Content-Security-Policy` | See above | Restrict resource loading |

### 3. Cache-Control

| Path | Policy |
|---|---|
| `/assets/*` | `public, max-age=31536000, immutable` |
| `/styles.css` | `public, max-age=31536000, immutable` |
| `/*.js` | `public, max-age=31536000, immutable` |
| `/index.html` | `no-cache` |
| `/robots.txt` | `public, max-age=86400` |

### 4. Inline Script Removal

The theme initialization script was previously inline in `index.html`. It has been extracted to `theme-init.js` and loaded as an external resource. This eliminates the need for `unsafe-inline` in `script-src`.

### 5. External Link Protection

The single external link (GitHub repository) uses `rel="noopener noreferrer"` to prevent tabnabbing.

## Partial Implementation (Manual Dashboard Tasks)

The following security settings require Vercel dashboard access and cannot be configured via `vercel.json`:

| Setting | Description | Status |
|---|---|---|
| Custom domain SSL/TLS | Ensure custom domain uses managed or uploaded SSL certificate | Manual |
| Vercel project environment variables | Review for exposed secrets | Manual |
| Preview deployment protection | Enable password protection or deployment protection for preview URLs | Manual |
| GitHub branch protection | Require PR reviews and status checks before merge | Manual |
| GitHub secret scanning | Enable secret scanning and push protection | Manual |
| Dependabot | Enable for dependency vulnerability alerts | Manual |

## Not Applicable

| Control | Reason |
|---|---|
| CSRF protection | No forms, no state-changing operations |
| SameSite cookies | No cookies set by the application |
| Session management | No authentication or sessions |
| Input validation | No user input surfaces |
| Output encoding | No dynamic content rendering |
| SQL injection | No database |
| Authentication bypass | No authentication |
| Authorization checks | No access control required |

## Testing

The following were verified locally:

- Site loads without console errors
- Theme switcher persists preference via localStorage
- Mobile navigation opens/closes correctly
- FAQ accordion opens/closes with mutual exclusion
- Working Model slides navigate via buttons, keyboard, and touch
- All internal anchors resolve correctly
- External links open with `noopener noreferrer`
- No inline scripts remain in HTML
- No unsafe DOM APIs present

## Known Limitations

- CSP and security headers are enforced at the hosting level via `vercel.json`; they cannot be tested fully without a deployed preview
- HSTS `includeSubDomains` is not set because subdomain HTTPS readiness cannot be confirmed
- HSTS `preload` is not set without confirming domain operational requirements
- Vercel dashboard settings (deployment protection, environment variable review, GitHub branch protection) require manual action
