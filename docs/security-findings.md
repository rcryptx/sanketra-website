# SANKETRA Website — Security Findings

## Audit Scope

- Repository: `rcryptx/sanketra-website`
- Branch: `main`
- Files audited: `index.html`, `styles.css`, `theme.js`, `navigation.js`, `faq.js`, `working-model.js`, `theme-init.js`, `robots.txt`, `README.md`, `.gitignore`, `assets/*.svg`, `docs/*.md`
- Hosting configuration: `vercel.json` (created as part of this hardening)

## Summary of Findings

| ID | Severity | Finding | Status | Remediation |
|---|---|---|---|---|
| F-01 | Low | Inline script in `index.html` head prevented strict CSP `script-src` without `unsafe-inline` | Fixed | Extracted to `theme-init.js` (external file) |
| F-02 | Low | No security response headers configured | Fixed | `vercel.json` with CSP, HSTS, X-Content-Type-Options, Referrer-Policy, X-Frame-Options, Permissions-Policy |
| F-03 | Low | No cache policy for static assets | Fixed | `vercel.json` Cache-Control rules for assets, CSS, JS |
| F-04 | Informational | External link to GitHub uses `target="_blank"` with proper `rel="noopener noreferrer"` | No action needed | Already correctly implemented |
| F-05 | Informational | `localStorage` stores theme preference only | No action needed | No sensitive data stored |
| F-06 | Informational | No dependencies, no build step, no third-party scripts (except Google Fonts) | No action needed | Minimal supply chain attack surface |

## Detail: F-01 — Inline Script

**File:** `index.html` (lines 29-57, prior to fix)

**Description:** A theme initialization script was embedded inline in the document `<head>`. This required `unsafe-inline` in CSP `script-src`, weakening the policy.

**Risk:** Without `unsafe-inline`, an attacker who can inject a `<script>` tag could execute arbitrary JavaScript. With `unsafe-inline`, this protection is bypassed.

**Remediation:** Extracted the inline script to `theme-init.js` and loaded it as an external script. CSP `script-src 'self'` is now sufficient without `unsafe-inline`.

**Retest:** Verified locally — site loads, theme switcher works, no console errors.

## Detail: F-02 — Missing Security Headers

**File:** None (hosting configuration gap)

**Description:** No HTTP security response headers were configured. Browsers had no directives for CSP, frame protection, MIME sniffing, or referrer policy.

**Risk:** Clickjacking via framing, MIME-type sniffing attacks, information leakage via referrer headers, unrestricted resource loading.

**Remediation:** Created `vercel.json` with comprehensive security headers.

**Retest:** Cannot fully verify without a deployed preview. Manual checklist item in `docs/security-checklist.md`.

## Detail: F-03 — Missing Cache Policy

**File:** None (hosting configuration gap)

**Description:** No Cache-Control headers were set, meaning browsers and CDNs would use default heuristics for caching.

**Risk:** Stale content served to users; unnecessary re-fetching of static assets.

**Remediation:** Created `vercel.json` with long-lived cache for immutable assets and `no-cache` for HTML.

**Retest:** Cannot fully verify without a deployed preview. Manual checklist item in `docs/security-checklist.md`.

## Categories Reviewed (OWASP Top 10:2025)

| Category | Applicable | Finding |
|---|---|---|
| A01: Broken Access Control | No | No authentication or authorization |
| A02: Cryptographic Failures | No | No cryptographic operations |
| A03: Injection | No | No user input, no dynamic queries |
| A04: Insecure Design | No | No security-relevant design decisions |
| A05: Security Misconfiguration | Yes | F-02 (missing headers) — Fixed |
| A06: Vulnerable Components | No | No dependencies |
| A07: Identification Failures | No | No authentication |
| A08: Software/Data Integrity Failures | No | No integrity mechanisms needed |
| A09: Security Logging Failures | No | No server-side logging |
| A10: Server-Side Request Forgery | No | No server-side requests |

## Conclusion

No critical or high-severity vulnerabilities were found. The website is a minimal static site with a very small attack surface. All identified low-severity findings have been remediated. Remaining items require manual action via Vercel dashboard, GitHub settings, or domain registrar.
