# HH'Sohag Portfolio (Website_HH-S)

Personal portfolio of MD Hasibul Hasan Sohag. Plain HTML, CSS and vanilla JavaScript. No build step.

## Pages
`index.html` Home · `about.html` · `skills.html` · `projects.html` · `experience.html` · `achievements.html` · `contact.html`

## Edit your content
Almost everything is in **`js/data.js`**. Look for `[PLACEHOLDER]` comments: those need your information.
Photos: replace `assets/images/hasibul.jpg` and `hasibul.webp` (and the `-480` versions). Project screenshots: `assets/images/projects/`.

## Run locally
Open the folder in VS Code and use Live Server on `index.html`.

## Publish on GitHub Pages
1. `index.html` must be at the **root of the repository** (not inside a subfolder). Copy the contents of this folder to the repo root.
2. Repo **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
3. The site appears at `https://hh-sohag.github.io/Website_HH-S/`.
All paths are relative, so it also works in a `/docs` folder or on a custom domain.

If your address differs, update the `og:url` / `og:image` / `twitter:image` addresses in the `<head>` of each page.

## Activate the contact form
The form validates input but sends nothing until you connect a service. Create a free endpoint (e.g. Formspree), then set `contact.formEndpoint` in `js/data.js`. Or set `social.email` to let the form open the visitor's email app.

## Structure
```
css/  main, theme, animations, hero3d, about, pages, responsive
js/   data (content), icons, components (nav/footer), render, about, projects, contact, main, typing, effects
assets/  images, icons, cv
```
