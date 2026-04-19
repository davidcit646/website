# website

Static engineering portfolio for [davidcit646](https://github.com/davidcit646): highlighted GitHub work, capabilities, a Workflow Tracker screenshot carousel, and a contact CTA. Styles are embedded in `index.html` so the page stays presentable when opened locally or deployed as a single file plus assets.

## Contents

| Path | Purpose |
|------|---------|
| `index.html` | Page markup and embedded CSS |
| `main.js` | Year in footer, scroll reveals, carousel controls |
| `assets/` | Workflow UI screenshots for the showcase |

## Run locally

Serve the folder (avoids any `file://` quirks):

```bash
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080/`.

## Deploy

Upload `index.html`, `main.js`, and the `assets/` directory to any static host (e.g. [GitHub Pages](https://docs.github.com/pages), Cloudflare Pages, Netlify). For GitHub Pages, either publish from the `main` branch root or set the Pages source to `/docs` if you move files there.

## Repository

https://github.com/davidcit646/website
