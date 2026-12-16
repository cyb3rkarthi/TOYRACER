# TOYRACER — Premium Website

A complete, responsive multi-page static website for the TOYRACER miniature-supercar concept brand. Built with plain HTML, CSS and JavaScript — no framework or build process required.

## Pages included

- `index.html` — cinematic home page with muted autoplay racing video
- `collection.html` — model grid with category filters and live search
- `model?car=red` — clean URL for the reusable model detail page (source: `model.html`)
- `experience.html` — racing/design editorial page
- `about.html` — brand story and values
- `contact.html` — validated demo contact form that prepares an email using `mailto:`
- `404.html` — custom not-found page

## Project structure

```text
Supercar-Racing/
├── index.html
├── collection.html
├── model.html
├── experience.html
├── about.html
├── contact.html
├── 404.html
├── assets/
│   ├── css/main.css
│   ├── js/main.js
│   ├── favicon.svg
│   ├── car-optimized.mp4
│   └── images/
│       ├── red-chrome.jpg
│       ├── black-beast.jpg
│       ├── white-apex.jpg
│       ├── silver-gt.jpg
│       └── generated racing / studio visuals
├── robots.txt
├── sitemap.xml
├── vercel.json
├── package.json
├── .gitignore
└── README.md
```

## Run locally in VS Code

1. Open VS Code → **File → Open Folder** → select the `Supercar-Racing` folder.
2. Run `npm start` in the integrated terminal.
3. Open the local URL printed by the server.
4. Test navigation, filters, search and model detail pages.

You can also run `npm run check` in a terminal if Node.js is installed. No `npm install` is needed for the site itself.

## Publish with GitHub + Vercel

### A. Upload to GitHub

1. Create or sign in to a GitHub account.
2. Click **New repository**. Name it `toyracer-website` and choose Public or Private.
3. Open the extracted project folder in VS Code.
4. Open **Terminal → New Terminal** and run:

```bash
git init
git add .
git commit -m "Build TOYRACER premium website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/toyracer-website.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If Git asks you to sign in, complete the browser sign-in prompt.

### B. Deploy on Vercel

1. Sign in to Vercel using your GitHub account.
2. Click **Add New → Project**.
3. Import the `toyracer-website` repository.
4. Framework Preset: **Other**. Build Command: leave blank. Output Directory: `.` (or leave the default for a static project).
5. Click **Deploy**. Vercel will provide a live website URL.
6. Whenever you push new commits to GitHub, Vercel can automatically redeploy the site.

### C. Optional GitHub Pages

This is also a static site and can be hosted on GitHub Pages. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. Vercel is the recommended option for this project.

## Important notes

- The homepage uses the optimized, muted `assets/car-optimized.mp4`; the original `assets/car.mp4` is retained. The scenic PNG originals are retained alongside the smaller WebP images used by the pages.
- Fonts load from Google Fonts; system fallbacks are included. The rest of the artwork is stored locally in `assets/images/`.
- The contact page is a front-end demo only. It opens the visitor's email app and does not save messages. Replace `hello@toyracer.example` with a real address or connect a form backend before public launch.
- The model names and TOYRACER brand are fictional creative concepts. Vehicle images are AI-generated concept artwork and are not product photographs or a claim of affiliation with real car manufacturers.
- Update `YOUR-DOMAIN.vercel.app` in `robots.txt` and `sitemap.xml` after you know your final Vercel domain.
