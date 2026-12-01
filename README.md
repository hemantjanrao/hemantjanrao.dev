# hemantjanrao.dev

Source of [hemantjanrao.dev](https://hemantjanrao.dev): a static HTML, CSS and JavaScript site in `dist/`, deployed to GitHub Pages, with a Playwright quality gate.

## How it ships

```
push to main ──► deploy-pages.yml ──► GitHub Pages ──► hemantjanrao.dev (DNS at Porkbun)
            └──► quality-gate.yml ──► axe WCAG 2.2 AA, smoke, content integrity (desktop + mobile)
```

## Run locally

    npm run serve          # http://localhost:8080

## Test

    npm ci
    npx playwright install chromium
    npm test                       # accessibility, smoke and content-integrity checks
    npm run test:external          # also checks live GitHub links

## Main files

- `dist/index.html`, `dist/projects.html`: pages
- `dist/style.css`, `dist/console.js`: styling and the coverage-explorer interaction
- `dist/fonts/`: Geist WOFF2 subsets and licences
- `dist/Hemant_Janrao_CV.pdf`: downloadable CV, the source of truth for numbers on the site
- `tests/`: Playwright specs
- `DESIGN.md`: design and content rules
