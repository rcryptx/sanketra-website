# SANKETRA Website — Security Maintenance Plan

## Maintenance Schedule

| Frequency | Task | Owner |
|---|---|---|
| Each deployment | Review `vercel.json` headers for correctness | Developer |
| Each deployment | Verify no new inline scripts or unsafe DOM APIs introduced | Developer |
| Monthly | Check browser console for CSP violations on production | Developer |
| Quarterly | Review GitHub Dependabot alerts | Developer |
| Quarterly | Review repository access permissions | Developer |
| Quarterly | Verify domain registrar MFA and transfer lock | Owner |
| Annually | Review SSL certificate validity and renewal | Owner |
| Annually | Full security audit repeat | Developer |

## Deployment-Change Monitoring

- Review `git diff` before each deployment to confirm only intended files changed
- Verify `vercel.json` is included in every deployment
- Check Vercel deployment logs for build errors or warnings
- Confirm production and preview deployments use the same `vercel.json`

## Domain/DNS Change Monitoring

- Monitor DNS records for unauthorized changes
- Watch for dangling CNAME records that could enable subdomain takeover
- Verify SSL certificate expiration dates
- Confirm domain auto-renewal is enabled

## Repository Security Notifications

- Enable GitHub Dependabot alerts
- Enable GitHub secret scanning
- Enable GitHub push protection
- Review Dependabot security updates promptly

## Dependency Review

The website has no npm dependencies. The only external resource is Google Fonts (CSS and font files), which is a trusted, standard service. No dependency review is required unless new dependencies are added.

## Periodic Security Testing

1. Load the production URL in a browser
2. Open developer tools and check the Network tab for response headers
3. Check the Console tab for errors or CSP violations
4. Navigate through all sections (Project, System, Technology, Security, Status, Resources, FAQ, Working Model)
5. Test mobile navigation, theme switcher, FAQ accordion, Working Model slides
6. Verify external links use `rel="noopener noreferrer"`

## Backup and Rollback Procedures

- The repository is hosted on GitHub; `main` branch is the source of truth
- To roll back: `git revert <commit>` or `git checkout <previous-commit>`
- Vercel deployments are tied to git commits; reverting a commit and pushing triggers a new deployment
- Vercel keeps deployment history; previous deployments can be reactivated from the dashboard

## Incident Response

1. **Identify:** Determine the nature and scope of the incident
2. **Contain:** If a malicious commit is identified, revert it immediately
3. **Investigate:** Review `git log` and `git diff` to understand what changed
4. **Remediate:** Fix the issue, test locally, and deploy
5. **Document:** Record the incident in `docs/security-findings.md`
6. **Prevent:** Update this maintenance plan to prevent recurrence

## Vulnerability Reporting

Security vulnerabilities should be reported privately to the repository owner. Do not disclose vulnerabilities publicly until they have been remediated and deployed.

## Files Maintained

- `vercel.json` — Hosting security configuration
- `docs/security-hardening.md` — Security architecture and controls
- `docs/security-checklist.md` — Manual verification checklist
- `docs/security-findings.md` — Audit findings and remediation evidence
- `docs/security-maintenance.md` — This file
