# Muhammad Abdullah Ahmed: portfolio

A static website in plain HTML, CSS and JavaScript. No build step, no framework, nothing to install.

## Files
- `index.html`: the whole site. All text lives here.
- `assets/`: photo, CV (PDF, without GPA), favicon, link-preview image
- `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`: hosting extras

## Put it online with GitHub Pages (free)
1. Sign in to GitHub as abdullahhh99 and create a new **public** repository named exactly `abdullahhh99.github.io`. Leave "Add a README" unticked.
2. On the empty repository page, click "uploading an existing file". Drag in everything from this folder, including the `assets` folder, then click "Commit changes".
3. Open Settings > Pages. Under "Build and deployment", set Source to "Deploy from a branch", Branch to `main` and folder to `/ (root)`, then Save.
4. Wait one or two minutes, then open https://abdullahhh99.github.io

## Updating later
- Change text: edit `index.html` on GitHub (pencil icon) and commit. The site updates in about a minute.
- New CV: upload a file with the same name into `assets/` to replace the old one.
- Hidden files: `.nojekyll` starts with a dot, so your file browser may hide it. The site works without it.

## Custom domain (optional)
Buy a domain, add it under Settings > Pages > Custom domain, and follow GitHub's DNS instructions. Then replace `abdullahhh99.github.io` with the new domain in `index.html` (og:url, og:image, canonical), `robots.txt` and `sitemap.xml`.
