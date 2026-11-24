# Santosh Madannavar — Portfolio (v1 upgrade)

Static site (HTML + CSS + vanilla JS, no build step). Dark/light themes, animated particle
network, orbiting tech icons, and content refreshed for the latest projects, skills and certifications.

## What's new in this version
- **Content:** new projects (CodeScout AI, DataLens AI, CourtVision AI, KrushiMitra AI), upgraded
  Quick Aid / FraudGuard / Missing Persons cards, education timeline, 14 certifications, PostgreSQL /
  MongoDB / Redis / AWS / Docker / CI-CD / PyTorch / NLP skills.
- **Fixes:** Missing Persons "Code" link pointed at Delivery_Sync; orbit centre image was a broken
  path (`imageo.jpg`, file is `.png`) — replaced by an S.M monogram; `about.jpg` was really an AVIF
  file (broken on older Safari) — converted to a real JPEG; XGBoost icon no longer hot-linked.
- **Design / motion:** scroll-progress bar, cursor spotlight, typing role line, count-up stats,
  tech marquee, project filters (All / AI & ML / Full-Stack), 3D card tilt, nav scroll-spy,
  staggered reveals, back-to-top button, "show all" certifications, AJAX contact form with status.
- **SEO:** Open Graph / Twitter tags, canonical URL, JSON-LD Person schema.

## Structure
```
index.html   → all page content
style.css    → design tokens (CSS variables for both themes) + layout + animations
script.js    → theme toggle, nav, reveals, particles, filters, counters, form
assets/      → resume PDF + images
```

## Run locally
```
python3 -m http.server 8000
```

## Before you publish
1. **Replace `assets/Santosh-Madannavar-Resume.pdf`** with your latest resume (keep the same file name).
2. **Contact form** posts to FormSubmit. Send one test message and click the confirmation link it
   emails you the first time, or messages won't arrive.
3. **Live demos:** add a `<a class="demo-link">` inside a card's `.project-links` when a project
   gets deployed (DataLens AI, KrushiMitra AI, FraudGuard have none yet).
4. **Delivery Sync** shows no status badge now; add one once it is deployed.

## Deploy
GitHub Pages (Settings → Pages → deploy from `main` / root) at
https://santosh02411.github.io/my-portfolio/
