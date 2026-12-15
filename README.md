# Dancor Plumbing website

The website for **Dancor Plumbing**, Miramichi, New Brunswick.

## How it's built

- `site.config.mjs`: all the content (copy, reviews, services, contact details).
- `templates/dancor.mjs`: the page markup. Styles and behaviour live in `templates/dancor/site.css` and `templates/dancor/site.js`.
- `engine/`: the shared animation engine (smooth scroll, reveals, footer effects).
- `work/dancor/img/`: the real Dancor photos and logo.

## Build locally

```bash
node stamp.mjs        # writes the site to dist/dancor/
python3 -m http.server 8765 --directory dist   # then open http://localhost:8765/dancor/
```

## Deploy

The repo is connected to Vercel. Every push to `main` rebuilds (`node stamp.mjs`) and publishes `dist/dancor/` (see `vercel.json`).

Built with the CCC Site Kit (see `README.kit.md`).
