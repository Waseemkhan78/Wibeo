# Wibeo — Web & AI Practice

A responsive, single-page freelancer website for Wibeo. The visual direction takes inspiration from the dark, neon-accented Codespot starter site, but uses original Wibeo branding, copy, layout and interface illustrations.

## What's included

- Responsive landing page with mobile navigation.
- Web design & development and AI development & automation service sections.
- Three clearly labelled self-initiated portfolio concept studies.
- About, approach, FAQ and enquiry sections.
- Accessible project-detail dialogs and accordion FAQs.
- Motion-reduced fallback and keyboard focus styles.
- SEO metadata, favicon, Open Graph SVG, sitemap and robots file.
- Static-host security headers in `_headers` (supported by hosts such as Cloudflare Pages and Netlify).

## Run locally (Windows)

1. Extract the ZIP into its own folder.
2. Open that folder in VS Code.
3. Open the VS Code terminal (`Terminal` → `New Terminal`).
4. Run:

   ```powershell
   py -m http.server 5500
   ```

5. Open `http://localhost:5500` in your browser.
6. Press `Ctrl + C` in the terminal to stop the local server.

Python is only used as a tiny local file server. The site itself is plain HTML, CSS and JavaScript; there is no build step or package installation.

## Quick structural check

Run the dependency-free page/link check with:

```powershell
py tests/smoke_check.py
node --check script.js
```

## Configure the contact form before publishing

Open `config.js` and set `contactEmail` to the real inbox that should receive project enquiries:

```js
window.WIBEO_CONFIG = {
  contactEmail: "you@your-real-domain.com"
};
```

The form validates the visitor's fields and opens their email application with a prefilled message. It does **not** send data to a server, save submissions, or provide a hosted booking calendar. For a server-backed form, connect a trusted form service or add a backend with server-side validation and spam protection.

## Before going live

- Replace `YOUR-DOMAIN.example` in `robots.txt` and `sitemap.xml` with the final domain.
- Add a real contact email to `config.js`.
- Add real social/profile links only after the owner supplies them.
- Replace or expand the concept studies when genuine client work is available. The current projects are explicitly marked as self-initiated concepts and must not be described as client engagements or results.
- Deploy over HTTPS and confirm that your host applies `_headers`. If your host uses a different headers file format, translate the policies to its configuration.
- Add analytics only after choosing a provider and setting the required privacy notice/consent for your target markets.

## Deployment

The folder can be deployed as a static site to Cloudflare Pages, Netlify, GitHub Pages or another static host. Upload the contents of this folder as the site root. No Node.js runtime or database is required for this first version.

## Project structure

```text
wibeo-website/
├── assets/
│   ├── favicon.svg
│   └── og-cover.svg
├── 404.html
├── _headers
├── config.js
├── index.html
├── robots.txt
├── script.js
├── sitemap.xml
├── site.webmanifest
└── styles.css
```

## Known limitations

- Contact enquiries are handed off to the visitor's configured email app. No backend or CRM connection exists yet.
- Consultation booking is represented by the contact enquiry flow; no calendar integration is configured.
- Portfolio items are design concepts created for launch presentation, not production client case studies.
- Domain, email inbox, social profiles, final personal bio and any real credentials/photography are not yet supplied.
