# Matthew Olapade — Portfolio Website

A lightweight, responsive, static portfolio built with semantic HTML, CSS and vanilla JavaScript. No server-side runtime, database, third-party JavaScript, analytics tracker or contact-form backend is required.

## Contents

- `index.html` — portfolio and project pages
- `styles.css` — responsive visual system
- `script.js` — navigation, project filters and contact-link rendering
- `site-config.js` — verified contact details (currently blank)
- `assets/` — supplied and optimised portfolio images and diagrams
- `downloads/` — FP&A workbook and Monte Carlo exercise files
- `projects.json` — structured project catalogue, including the UK SME econometric research project
- `404.html` — friendly not-found page
- `_headers`, `netlify.toml` — security headers for compatible static hosts

## Local preview

You can open `index.html` directly, or run a local static server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before public launch

1. Open `site-config.js` and add only verified email, LinkedIn and GitHub URLs. Leave unavailable fields blank.
2. Confirm the profile wording, project ownership, project dates and all claims with Matthew.
3. Add source datasets, scripts, reports or repository links only where they can be shared and verified.
4. Replace or supplement research visuals with source citations and explanatory notes if the underlying studies are to be presented as completed empirical projects.
5. Confirm the final domain before adding a canonical URL and sitemap.

## Deploy to GitHub Pages

1. Create or open the intended GitHub repository.
2. Upload the contents of this folder to the repository root (not the parent folder).
3. Commit and push to the chosen branch.
4. In **Settings → Pages**, select **Deploy from a branch**, choose the branch and `/ (root)`, then save.
5. Wait for the Pages deployment and test the published URL on mobile and desktop.

GitHub Pages serves static files but does not let this repository set arbitrary HTTP response headers. The restrictive CSP meta policy in `index.html` still applies, but `frame-ancestors` and HSTS must be configured at a supporting CDN or host if required. Do not claim that GitHub Pages applies `_headers` or `netlify.toml`.

## Deploy to Netlify or Cloudflare Pages

Publish this folder as the site root. Both `_headers` and `netlify.toml` provide security-header configuration for compatible hosting. Verify the actual response headers after deployment; hosting behaviour can vary by plan and configuration.

## Security posture and limitations

- Static-only architecture: no database, authentication, user uploads, server-side form processing or application API.
- No third-party runtime scripts, fonts, embeds or trackers.
- Content Security Policy restricts resource loading to this origin.
- External contact links are validated against expected HTTPS URL patterns and opened with `noopener noreferrer`.
- No secrets or API keys are required or included.
- Keep the hosting account protected with MFA, restrict repository write access, review changes before publishing, and keep any future dependencies updated.
- A static site reduces the attack surface but cannot guarantee immunity from all attacks. Account compromise, malicious repository changes, registrar/DNS compromise, host-level incidents and vulnerabilities in future added components remain possible.

## Project evidence policy

The site distinguishes between a model workbook, completed learning exercises, visual analysis, methodological frameworks and research visuals. Do not describe a framework as a completed empirical study or a learning exercise as a validated investment model. Expand project descriptions only when supporting files and evidence are available.
