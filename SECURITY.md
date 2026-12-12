# Wibeo security notes

## Security level
Level 1 — static marketing and portfolio site.

## Current protections
- No authentication, database, payments, file uploads or server API.
- No third-party JavaScript dependencies.
- Contact form validates inputs in the browser and hands off to the visitor's email application; it does not persist form data on this site.
- `_headers` provides Content-Security-Policy, Referrer-Policy, X-Content-Type-Options, X-Frame-Options, Permissions-Policy and Cross-Origin-Opener-Policy for static hosts that support this file.
- No credentials or API secrets are included in the project.

## Residual risks and limitations
- Browser validation is not server-side validation. The current form has no server endpoint and cannot protect an inbox from spam.
- Security headers are not active until a compatible host applies `_headers`; verify them after deployment.
- Domain/DNS, hosting accounts, email account security and backups are outside this static project. Enable MFA on those accounts.
- If adding a server-backed form, validate and size-limit all fields on the server, rate-limit submissions, add a honeypot or challenge, and avoid logging personal data unnecessarily.

## Manual launch actions
1. Configure the real email in `config.js`.
2. Deploy only over HTTPS.
3. Confirm the deployed response headers with `curl -I https://YOUR-DOMAIN/`.
4. Enable MFA on domain, hosting, source-control and email accounts.
5. Keep a copy of the source folder and test restore from backup after material changes.

## Re-run static audit
The Master Web Studio bundle includes the offline scanner. From the extracted bundle directory, run:

```bash
python skills/web-security/scripts/security_audit.py /path/to/wibeo-website --out /path/to/wibeo-website/SECURITY_AUDIT.md
```

This is a static pattern scan, not a penetration test or guarantee of security.
