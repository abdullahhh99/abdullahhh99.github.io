# Muhammad Abdullah Ahmed: portfolio

Live at **https://abdullahhh99.github.io**

Built with **React 19, TypeScript and Vite**. At build time the React app is pre-rendered to static HTML, so the page appears instantly and search engines can read every word; React then hydrates it in the browser for the menu, theme switch and section highlighting. A GitHub Actions workflow builds and deploys the site on every push to `main`.

## Project layout

```
index.html                 HTML template: meta tags, fonts, theme script
src/
  data.ts                  ALL the content: profile, papers, jobs, projects, skills
  App.tsx                  page structure
  main.tsx                 browser entry (hydrates the pre-rendered HTML)
  entry-server.tsx         build-time entry (renders the app to an HTML string)
  styles.css               all styles; theme colours are the variables at the top
  components/              Header, Section wrapper, SignalChart, Icons
  sections/                Hero, About, Research, Experience, Projects, Skills, Education, Contact
scripts/prerender.mjs      puts the rendered HTML into dist/index.html
public/                    copied as-is: photo, CV, favicon, preview image, 404 page
.github/workflows/deploy.yml   build and deploy to GitHub Pages
```

## Change the content

Almost everything lives in `src/data.ts`. Add a paper to `papers`, a job to `experience`, a project to `projects`, and so on, then commit and push. The site updates in about a minute.

To replace the CV or photo, put a new file with the same name in `public/assets/`.

## Run it on your computer

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev        # live preview at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Deployment

Repository Settings > Pages > Build and deployment > Source must be **GitHub Actions**. Each push to `main` runs `.github/workflows/deploy.yml`; follow progress in the **Actions** tab. If a run fails, the previous version of the site stays online.
