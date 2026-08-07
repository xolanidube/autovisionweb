# AutoVision — website

The public marketing site for **AutoVision**, the automation platform that works with every
application — old or new, desktop or web, even the ones nothing else can connect to.

Static, multi-page site — **no build step**. Each page is its own HTML file; Vercel serves them at
clean URLs (`cleanUrls` in `vercel.json`, so `/platform` → `platform.html`).

## Structure

| File | URL | Page |
|------|-----|------|
| `index.html` | `/` | Home |
| `platform.html` | `/platform` | Platform |
| `applications.html` | `/applications` | Any App (compatibility) |
| `adaptive-ai.html` | `/adaptive-ai` | Adaptive AI |
| `solutions.html` | `/solutions` | Solutions |
| `enterprise.html` | `/enterprise` | Enterprise |
| `demos.html` | `/demos` | Demos |
| `pricing.html` | `/pricing` | Pricing & access |

- `styles.css` — shared styles for every page.
- `app.js` — shared behaviour (theme toggle, mobile menu, scroll reveal, home-page hero canvas).
- `media/` — the demo recordings shown on `/demos` (web-compressed MP4s).

Each page has its own `<title>`, `<meta name="description">`, and canonical URL for SEO.

## Deploy

No framework, no build (`vercel.json` sets `framework: null`, `cleanUrls: true`). Vercel serves the
folder as static files. To preview locally, run any static server from the repo root
(e.g. `python -m http.server`) — opening the files directly won't resolve the root-relative links.

## Editing copy

All copy lives in the page HTML. It's written for a business audience — outcomes and plain language,
no internal implementation detail.
