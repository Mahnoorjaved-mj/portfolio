# Mahnoor Javed · Portfolio

Personal portfolio of **Mahnoor Javed**, Data Analyst & Full-Stack Developer (Business Intelligence & AI-Driven Analytics), Karachi, Pakistan.

A fast, accessible single-page site built with **React 19, Vite and Tailwind CSS v4**. The page is prerendered to static HTML at build time and deployed on **Vercel**.

---

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [Adding your CV](#adding-your-cv)
- [Adding project screenshots](#adding-project-screenshots)
- [Deploying to Vercel](#deploying-to-vercel)
- [SEO and social previews](#seo-and-social-previews)
- [Security headers](#security-headers)
- [Quality, accessibility and performance](#quality-accessibility-and-performance)

---

## Features

- **Single page with smooth-scroll navigation** and an active-section indicator. On mobile the menu uses the native `popover` element (Esc and click-outside close it).
- **Clean, professional light design** with one lime accent (`#a0da34`): lime buttons, tiles and charts, soft lime glows behind the hero and section bands, a floating pill header, a bento-grid hero with a real project screenshot, alternating project rows and a credentials timeline. Motion stays subtle (tiles rise in, the hero chart draws itself, fade-up on scroll, gentle hover lifts) and is disabled for visitors who prefer reduced motion.
- **All content in one file** (`src/data/content.js`), so text can be edited without touching components.
- **Prerendered HTML.** Content and the main heading arrive in the first response, which helps both SEO and Largest Contentful Paint.
- **Optimised images.** Screenshots are converted at build time to AVIF, WebP and JPEG at three widths and served with `<picture>`, `srcset` and `sizes`.
- **SEO.** Meta description, Open Graph and Twitter cards, a social preview image, JSON-LD `Person` structured data, a canonical URL, `robots.txt` and `sitemap.xml`.
- **Accessibility.** Semantic landmarks, skip link, visible focus styles and keyboard-friendly navigation. Also supports reduced motion, forced colours (high contrast), `prefers-contrast` and OS text scaling.
- **Security headers.** A strict Content Security Policy (with Trusted Types) plus the standard hardening headers, set in `vercel.json`.

## Tech stack

| Area      | Tools                                                               |
| --------- | ------------------------------------------------------------------- |
| Framework | React 19, Vite 8                                                    |
| Styling   | Tailwind CSS v4 (CSS-first config), Plus Jakarta Sans (self-hosted) |
| Motion    | Framer Motion (lazy-loaded; respects reduced motion)                |
| Icons     | lucide-react                                                        |
| Images    | vite-imagetools (sharp)                                             |
| Quality   | ESLint, Prettier (with Tailwind class sorting), GitHub Actions CI   |
| Hosting   | Vercel                                                              |

## Getting started

**Prerequisites:** Node.js **20.19+ or 22.12+** (see `.nvmrc`) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open the URL printed in the terminal (normally http://localhost:5173). Changes reload instantly.

To check the production build locally, with the same security headers as Vercel:

```bash
npm run build
npm run preview
```

## Available scripts

| Command                | What it does                                                                  |
| ---------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`          | Start the development server with hot reload                                  |
| `npm run build`        | Production build: client bundle, then SSR bundle, then prerender into `dist/` |
| `npm run preview`      | Serve `dist/` locally with the production headers from `vercel.json`          |
| `npm run lint`         | Run ESLint                                                                    |
| `npm run format`       | Format all files with Prettier                                                |
| `npm run format:check` | Check formatting without changing files                                       |
| `npm run check`        | Lint, format check and build (the same checks CI runs)                        |

## Project structure

```
.
├── .github/workflows/ci.yml   # Lint, format check and build on every push / PR
├── public/                    # Copied as-is to the site root
│   ├── favicon.svg, apple-touch-icon.png, icon-192.png, icon-512.png
│   ├── site.webmanifest       # App name and icons
│   ├── og-image.png           # Social preview image (1200×630)
│   ├── 404.html               # Branded "page not found" (noindex)
│   ├── googlefde93dfc22c716fa.html  # Google Search Console verification (keep)
│   └── Mahnoor_Javed_CV.pdf   # Download CV file
├── scripts/
│   ├── prerender.js           # Injects the rendered app into dist/index.html
│   └── vite-plugin-seo.js     # JSON-LD, canonical, robots, sitemap, font preload, CSP check
├── src/
│   ├── assets/projects/       # Project screenshots (optimised at build time)
│   ├── components/
│   │   ├── layout/            # Header, Footer
│   │   ├── sections/          # Hero (bento grid), About, Skills, Projects, Credentials (timeline), Contact
│   │   └── ui/                # Section, Reveal, ProjectVisual, ProjectImage, ProjectCover, ExternalLink, BrandIcons
│   ├── data/content.js        # ★ All site text, links and projects
│   ├── hooks/                 # useActiveSection (current nav section)
│   ├── lib/                   # Image loader, motion features
│   ├── styles/index.css       # Tailwind setup, colour tokens, base styles and utilities
│   ├── App.jsx
│   ├── main.jsx               # Browser entry (hydrates the prerendered HTML)
│   └── entry-server.jsx       # Build-time render entry used by prerender.js
├── index.html                 # HTML shell and meta tags
├── vercel.json                # Vercel build settings and security headers
└── vite.config.js
```

## Editing content

Everything visible on the site lives in **`src/data/content.js`**:

| Export           | Controls                                                             |
| ---------------- | -------------------------------------------------------------------- |
| `site`           | Live site URL used for SEO tags and the sitemap                      |
| `highlights`     | Stat tiles in the hero bento grid (use only real numbers)            |
| `profile`        | Name, headline, summary, hero tools, CV file path                    |
| `contact`        | Email, LinkedIn, GitHub, contact intro text                          |
| `nav`            | Navigation links (each `id` must match a section id)                 |
| `about`          | About heading, paragraphs and the facts list                         |
| `skills`         | Skill groups, plus the separate _Coursework exposure_ list           |
| `projects`       | Project cards: name, dates, stack, bullets, GitHub/Live links, image |
| `certifications` | Certificates with verify links                                       |
| `education`      | Degree, university, dates, details                                   |
| `awards`         | Awards                                                               |

Tips:

- **Hide a button:** leave a project's `live` (or `github`) as an empty string `''`.
- **Add a project:** copy an existing object in `projects`, edit it, and add its screenshot (next section).
- **Page title and description** (what Google shows) are in `index.html`.
- Run `npm run dev` and the page updates as you save.

## Adding your CV

1. Export your CV as a PDF named **`Mahnoor_Javed_CV.pdf`**.
2. Put it in the **`public/`** folder: `public/Mahnoor_Javed_CV.pdf`.
3. Commit and push. The **Download CV** button in the hero links to `/Mahnoor_Javed_CV.pdf`.

> Using a different file name? Update `profile.cvUrl` and `profile.cvFileName` in `src/data/content.js`.

## Adding project screenshots

Each project card shows either a **real screenshot** or, when no screenshot exists yet, a **designed illustration** drawn in code in the site's colours. Illustrations contain no real data.

| Project    | Currently shows                                 | To use a real screenshot                                                |
| ---------- | ----------------------------------------------- | ----------------------------------------------------------------------- |
| MarketLens | Illustration (`cover: 'marketlens'`)            | Add `src/assets/projects/marketlens.png`, set `image: 'marketlens.png'` |
| StockSense | Screenshot `src/assets/projects/stocksense.png` | Already a real screenshot (from the StockSense repo)                    |
| SellThru   | Illustration (`cover: 'sellthru'`)              | Add `src/assets/projects/sellthru.png`, set `image: 'sellthru.png'`     |
| BudgetWise | Illustration (`cover: 'budgetwise'`)            | Add `src/assets/projects/budgetwise.png`, set `image: 'budgetwise.png'` |

- Use a **16:10** image, ideally **1600 × 1000 px**. The card crops from the top, so put the important part at the top.
- PNG, JPG or WebP all work. Don't compress it yourself: the build creates optimised AVIF/WebP/JPEG versions automatically.
- Update `imageAlt` so it describes what the screenshot shows.
- `featured: true` makes a project the wide card at the top of the section (currently MarketLens).

## Deploying to Vercel

### First deployment

1. **Push the code to GitHub** (repository `Mahnoorjaved-mj/portfolio`):
   ```bash
   git push origin main
   ```
2. Go to **[vercel.com](https://vercel.com)** and **sign up / log in with GitHub**.
3. Click **Add New… → Project**.
4. Find the **`portfolio`** repository and click **Import**. If it isn't listed, click _Adjust GitHub App Permissions_ and give Vercel access to the repo.
5. On the configuration screen Vercel reads `vercel.json`, so the defaults are already correct:
   - Framework Preset: **Vite**
   - Build Command: **`npm run build`**
   - Output Directory: **`dist`**
6. Click **Deploy**. After about a minute you get a live URL such as `https://portfolio-xxxx.vercel.app`.

### After that

- **Every push to `main` redeploys** the live site automatically.
- **Every pull request** gets its own preview URL, so changes can be checked before merging.
- To rename the default URL: **Project → Settings → Domains → Edit** (for example `mahnoor-javed.vercel.app`).

### Custom domain (optional)

1. **Project → Settings → Domains → Add**, enter your domain, and follow the DNS instructions shown.
2. Update `site.url` in `src/data/content.js` to `https://your-domain.com` (no trailing slash), then commit and push. This makes the Open Graph tags, canonical URL and sitemap use your domain. (Alternatively, set a `VITE_SITE_URL` environment variable in Vercel, which overrides it.)

## SEO and social previews

Everything is generated at build time from `index.html` and `src/data/content.js`. The site URL comes from `site.url` in `content.js` (currently `https://mahnoorjaved.vercel.app`).

**What the site ships**

- Title (51 characters) and meta description (157 characters), so neither is cut off in Google results
- `robots` meta allowing large image previews, a canonical URL, `robots.txt` and a dated `sitemap.xml`
- Open Graph and Twitter card tags with a 1200 × 630 preview image (`public/og-image.png`)
- JSON-LD structured data: a `ProfilePage` whose main entity is a `Person` (job title, skills, university, award, the Microsoft credential with its verify link, LinkedIn and GitHub), linked to a `WebSite`
- Prerendered HTML, so crawlers see all content without running JavaScript
- Favicon, Apple touch icon, a web app manifest with 192/512 px icons, and a branded `404.html` (marked `noindex`)

**Google Search Console**

The verification file `public/googlefde93dfc22c716fa.html` is deployed at the site root. Keep it there: removing it un-verifies the property.

1. In [Search Console](https://search.google.com/search-console), open the `https://mahnoorjaved.vercel.app/` property and click **Verify** (HTML file method).
2. Go to **Sitemaps**, enter `sitemap.xml` and click **Submit**.
3. Go to **URL inspection**, paste `https://mahnoorjaved.vercel.app/` and click **Request indexing**.

Google usually shows a new site within a few days to a couple of weeks.

**Other checks after deploying**

- Link preview: [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
- Structured data: [Rich Results Test](https://search.google.com/test/rich-results)
- Speed: [PageSpeed Insights](https://pagespeed.web.dev/)

## Security headers

`vercel.json` sends a strict **Content-Security-Policy** (scripts only from this site, plus Trusted Types), together with `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Resource-Policy`. Hashed files in `/assets/` are cached for a year.

- **No inline scripts are allowed.** If you ever add an inline `<script>` to `index.html`, the build fails and prints the SHA-256 hash to add to `script-src` in `vercel.json`.
- `Cross-Origin-Opener-Policy` is intentionally not set. It breaks Lighthouse's page-load trace (`NO_NAVSTART`), and this static site has no cross-window data to protect.
- The CSP blocks Vercel's preview toolbar on preview deployments. Production is unaffected.

## Quality, accessibility and performance

- **CI:** GitHub Actions runs `lint`, `format:check` and `build` on every push to `main` and on pull requests.
- **Code style:** ESLint (React Hooks rules) and Prettier with automatic Tailwind class ordering. `.editorconfig` and `.gitattributes` keep LF line endings across operating systems.
- **Lighthouse** on the production build: **100** for Accessibility, Best Practices and SEO, and Performance in the high 90s on both mobile and desktop.
- **Motion:** animations are subtle, load after the content, and are disabled for visitors who prefer reduced motion. Without JavaScript all content is still visible.
