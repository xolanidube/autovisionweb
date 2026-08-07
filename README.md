# AutoVision — website

The public marketing site for **AutoVision**, the automation platform that works with every
application — old or new, desktop or web, even the ones nothing else can connect to.

This is a single, self-contained static site (no build step):

- `index.html` — the entire site (multi-page via in-page navigation; styles and scripts inlined,
  poster images embedded). Deploys as-is.
- `media/` — the demo recordings shown on the **Demos** page:
  - `employee-sync-workflow.mp4`
  - `letter-of-demand-correspondence.mp4`
  - `rpa-challenge-run.mp4`

## Deploy

No framework and no build — Vercel serves the folder as static files (`vercel.json` sets
`framework: null`). To preview locally, open `index.html` in a browser, or serve the folder with
any static file server.

## Editing copy

All page content lives in `index.html`. It's written for a business audience — outcomes, plain
language, no internal implementation detail.
