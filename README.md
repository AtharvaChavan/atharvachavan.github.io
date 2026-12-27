<p align="center">
  <a href="https://atharvachavan.github.io/"><img src=".github/readme-banner.jpg" alt="Opening screen of the portfolio of Atharva Chavan (AC), Head of Sales Engineering, ANZ at LightMetrics. The headline reads: The technical case behind enterprise decisions." width="100%"></a>
</p>

<p align="center">
  <a href="https://atharvachavan.github.io/"><b>Website</b></a> &nbsp;·&nbsp;
  <a href="https://atharvachavan.github.io/#impact"><b>Impact</b></a> &nbsp;·&nbsp;
  <a href="https://atharvachavan.github.io/#architecture"><b>Architecture</b></a> &nbsp;·&nbsp;
  <a href="https://atharvachavan.github.io/earlier-experience/"><b>Earlier experience</b></a> &nbsp;·&nbsp;
  <a href="https://atharvachavan.github.io/#contact"><b>Contact</b></a>
</p>

# Atharva Chavan (AC)

This is the source of my portfolio site, [atharvachavan.github.io](https://atharvachavan.github.io/).

I lead technical pre-sales for ANZ at LightMetrics, taking video telematics and fleet safety AI from first demo to onboarded customer. Before that, enterprise contract software at Icertis, across the US.

## Results

| Result | What it measures | Where |
| --- | --- | --- |
| **7 of 7** | Pilots that went on to onboarding | LightMetrics, since March 2026 |
| **29%** | ANZ revenue increase | LightMetrics, since March 2026 |
| **41%** | Shorter contract cycles | Icertis, shown in the demo and held after go-live |
| **86%+** | RFP and POC win rate | Icertis, 2024 to 2026 |

The [case studies](https://atharvachavan.github.io/#impact) tell the story behind each one.

## How the site is built

- [Next.js](https://nextjs.org/) and TypeScript, exported as static files
- [Tailwind CSS](https://tailwindcss.com/) for styling and [Motion](https://motion.dev/) for animation
- Dark and light themes, a command menu (`Ctrl K` or `⌘K`) and support for reduced motion
- Design rules in [DESIGN.md](DESIGN.md)

### Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` writes the static site to `out`.

### Where things are

| Path | What it holds |
| --- | --- |
| `src/content` | Results, case studies and architecture copy |
| `src/lib/site.ts` | Name, job title, email and links |
| `src/components` | Page sections |
| `src/app` | Pages, global styles, icons and share image |

Every push to `main` [builds and publishes the site](.github/workflows/deploy.yml) to GitHub Pages. The `index.html`, `assets` and `me` at the top level belong to the previous site and are no longer used.

## Contact

[Atharvachavan1@gmail.com](mailto:Atharvachavan1@gmail.com) · [LinkedIn](https://www.linkedin.com/in/atharvachavan/) · [GitHub](https://github.com/AtharvaChavan) · [BrainMetron](https://www.brainmetron.com/)
