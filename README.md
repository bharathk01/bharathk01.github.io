# Bharath Naik Kethavath | Portfolio

Personal portfolio of an AI Engineer working on multi-agent systems, GenAI and RAG.

**Live site:** https://bharathk01.github.io

## What's on the site

- **About:** background and what I work on
- **Skills:** grouped by area (agentic AI, backend, retrieval, models, cloud, quality)
- **Portfolio:** open-source projects, including [ActSure](https://github.com/bharathk01/actsure) (launch video included) and [StateReel](https://github.com/bharathk01/statereel)
- **Experience:** roles at Accenture
- **Publications, Blogs, Badges and Contact**

## Built with

Plain HTML, CSS and JavaScript, with no build step.

- [Swiper](https://swiperjs.com/) for the badge carousel
- [Boxicons](https://boxicons.com/) for icons
- [Formspree](https://formspree.io/) for the contact form
- Scroll animations use the browser's IntersectionObserver and respect the reduced-motion setting

## Project structure

```
index.html          the whole page
assets/css/         styles
assets/js/          menu, active-section highlight, scroll animations, back-to-top
assets/img/         photos, project images, icons
assets/video/       ActSure launch video (MP4, with Opus and AAC audio)
```

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Deployment

GitHub Pages serves the site from the `master` branch. Every push to `master` updates the live site within a couple of minutes.
