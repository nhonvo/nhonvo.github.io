# Vo Thuong Truong Nhon (Nolan) — Web Portfolio & Automated CV Showcase

> **Live Site**: [https://nhonvo.github.io/](https://nhonvo.github.io/)  
> **Fullscreen CV Viewer**: [https://nhonvo.github.io/cv.html](https://nhonvo.github.io/cv.html)

---

## Architecture

This site is built with **Astro 5 + Tailwind CSS v4** and deployed natively to **GitHub Pages** via GitHub Actions.

- **Single Source of Truth**: `src/data/profile.json`, `public/pdf/cv_one_page.pdf`, and `public/pdf/cv_master.pdf` are automatically compiled and pushed from the private `build_cv` repository (powered by **RenderCV + Typst**).
- **Features**:
  - Data-driven Experience Timeline, Filterable Projects Grid, Tech Stack Matrix, Certifications & Honors Gallery with interactive Lightbox.
  - Built-in **`⌘K` / `Ctrl+K` Command Palette** for instant navigation & quick actions.
  - Dedicated fullscreen PDF CV viewer at `/cv.html` with 1-Page vs Master CV switching.
  - Automated weekly link auditing (`lychee-action`) and sitemap generation (`@astrojs/sitemap`).

---

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # Static output in ./dist
```

---

## Deployment

GitHub Pages is configured to deploy from **GitHub Actions** (`.github/workflows/deploy.yml`).
