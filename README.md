# Portfolio — Carl Justine Dagohoy

My personal portfolio website: a single-page, dark-themed site presenting who I am, my skills, my projects (with download buttons for my Android apps), my work experience, and how to contact me — including a downloadable copy of my CV.

**Live site:** https://portfolio-cjd.netlify.app/ (mirror: https://ceejvfx.github.io/)

## Features

- Hero section with an animated hanging ID badge and photo presentation
- About, Skills (grouped as Proficient / Familiar), Projects, Experience, and Contact sections
- Download buttons for my Android apps (CJ Hub, Wake by CJVFX, Dupe by CJVFX, Hatch by CJVFX, Pack by CJVFX, K-Task ZJ, Gx Galaxy), served from my public GitHub releases
- CV download (PDF, in the `resume/` folder)
- SEO basics: meta tags, Open Graph, Person structured data (JSON-LD), `sitemap.xml`, and `robots.txt` — the site is verified in Google Search Console and indexed by Google
- Fully responsive, phone-first layout

## Tech Stack

- HTML, CSS, JavaScript (no framework, no build step)
- Hosted on Netlify, mirrored on GitHub Pages

## How to View / Run Locally

No build step is needed — it is a plain static site.

1. Clone or download this repository.
2. Open `index.html` in a browser, **or** serve the folder with any static server, for example:
   - `npx serve .`
   - or with Python: `python -m http.server`
3. To deploy your own copy, drag the folder onto Netlify (or any static host) — everything is self-contained.

## Files

- `index.html` — the page
- `style.css` — all styling
- `script.js` — interactions and animations
- `apps/` — app icons, banners, screenshots, and ad videos
- `formalphoto/` — hero photos (WebP with PNG fallback)
- `resume/` — CV in PDF format
- `manifest.json`, `sitemap.xml`, `robots.txt` — PWA/SEO support files

## Author

**Carl Justine Dagohoy** (CJVFX) — BS Computer Engineering student and developer, Philippines.
