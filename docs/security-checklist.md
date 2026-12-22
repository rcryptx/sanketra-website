# SANKETRA Website — Security Checklist

This checklist covers manual tasks requiring Vercel dashboard, GitHub, or domain registrar access. These cannot be configured via `vercel.json` alone.

## Vercel Dashboard — Project Configuration

- [ ] Review Vercel project settings for exposed environment variables
- [ ] Confirm no secrets or credentials are stored in Vercel environment variables
- [ ] Enable deployment protection for preview deployments (password or team access)
- [ ] Review production domain configuration and SSL certificate status
- [ ] Confirm HTTPS is enforced for the production domain
- [ ] Review Vercel team member access and permissions
- [ ] Enable audit logging if available on the plan

## Vercel Dashboard — Security Headers Verification

After deployment, verify the following headers are present in the production response:

- [ ] `Content-Security-Policy` — matches `vercel.json` configuration
- [ ] `Strict-Transport-Security` — `max-age=31536000`
- [ ] `X-Content-Type-Options` — `nosniff`
- [ ] `Referrer-Policy` — `strict-origin-when-cross-origin`
- [ ] `X-Frame-Options` — `DENY`
- [ ] `Permissions-Policy` — restrictive policy applied
- [ ] `Cache-Control` — correct per-path policies

## GitHub Repository Security

- [ ] Enable GitHub secret scanning for the repository
- [ ] Enable GitHub push protection
- [ ] Enable Dependabot alerts for dependency vulnerabilities
- [ ] Configure branch protection rules (require PR reviews, require status checks)
- [ ] Review repository access permissions and team membership
- [ ] Confirm no secrets or credentials are committed in git history
- [ ] Review `.gitignore` covers sensitive files (`node_modules/`, `.env*`, `*.log`, etc.)

## Domain and DNS Security

- [ ] Enable MFA on the domain registrar account
- [ ] Enable domain transfer lock (registry lock)
- [ ] Review DNS records for unnecessary or dangling entries
- [ ] Confirm no subdomains point to decommissioned services (subdomain takeover risk)
- [ ] Verify SSL certificate is valid and auto-renewing
- [ ] Configure domain recovery contact information
- [ ] Enable DNS change monitoring/alerting if available

## Pre-Deployment Verification

- [ ] Run local build and verify no console errors
- [ ] Test all navigation links (desktop and mobile)
- [ ] Test FAQ accordion behavior (open/close, mutual exclusion)
- [ ] Test Working Model slide navigation (buttons, keyboard, touch)
- [ ] Test theme switcher (dark/light toggle, persistence)
- [ ] Verify external links use `rel="noopener noreferrer"`
- [ ] Verify no inline scripts or inline styles in HTML
- [ ] Check browser console for CSP violations or errors

## Post-Deployment Verification

- [ ] Load production URL and check browser console for errors
- [ ] Inspect HTTP response headers via browser dev tools
- [ ] Verify CSP is enforced (no violations reported)
- [ ] Verify HTTPS is active and redirecting HTTP traffic
- [ ] Test on mobile and desktop viewports
- [ ] Test keyboard accessibility (Tab navigation, focus indicators)
