# Agent instructions for Wibeo

## Project
Static one-page marketing/portfolio site. Do not introduce a framework or backend unless the owner requests functionality that needs one.

## Commands
- Run locally: `py -m http.server 5500`
- Syntax check: `node --check script.js`
- No build or dependency installation required.

## Structure
- `index.html`: semantic page content and dialogs.
- `styles.css`: all layout, responsive styles, visuals and motion.
- `script.js`: menu, reveal motion, concept dialogs and contact mailto handoff.
- `config.js`: owner-provided contact email.

## Conventions
- Keep English site copy.
- Preserve Wibeo's dark charcoal palette and restrained acid-green accent.
- Keep motion subtle, purposeful and disabled under `prefers-reduced-motion`.
- Keep all portfolio concepts explicitly labelled as self-initiated concepts until genuine client work is supplied.
- Never invent client results, testimonials, stats, availability, credentials, social links or an email address.
- Never claim the contact form sends to a server; it currently opens a local email app only.

## Security and privacy
- Do not add secrets to client-side files.
- No personal submissions are stored by the current static site.
- If introducing a backend, add server-side validation, rate limiting, spam protection, and update `SECURITY.md`.
- Keep `_headers` restrictive and update CSP only when adding a justified integration.
