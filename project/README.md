# Dark Ocean portfolio

Static Astro portfolio for Duc Nguyen. Build this directory independently of the design artifacts.

## Local development

Use Node 24.19.0 and npm 11.17.0.

```sh
npm ci
npm run dev
npm run check
npm run lint
npm run format:check
npm test
npm run build
npm run budget
npx playwright install --with-deps chromium
npm run test:e2e
npm run lighthouse
```

`npm run preview` serves the production output. Use `PLAYWRIGHT_BROWSER=firefox` or `webkit` after installing the corresponding browser. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use a local Chrome binary and `VALIDATION_SCREENSHOTS` to capture validation screenshots into a directory you choose. Lighthouse CI uses Chrome and runs three mobile samples per route. CI configuration lives in the repository root.

## Paths and data

- `src/pages/` contains the homepage, generated case-study routes and 404.
- `src/content/projects/` holds case studies validated by `src/content.config.ts`.
- `src/data/` holds profile information and the verified toolkit.
- `src/components/` and `src/layouts/` share HTML and CSS primitives. The interaction modules in `src/scripts/` progressively enhance native links and disclosures.
- `src/assets/` holds optimized original hero artwork and two labeled device illustrations. Astro renders responsive AVIF and WebP variants. Geist is distributed under the SIL Open Font License through Fontsource.
- `src/styles/tokens.css` is generated. Edit `../artifacts/DESIGN_TOKENS.json` and run `npm run tokens:sync` from this directory. `npm run tokens:check` fails on drift. Production builds consume the local CSS only.

## Vercel

Import the repository with Astro preset and root directory `project`. Use `npm ci`, `npm run build`, output `dist`, Node 24.x and production branch `main`. Choose a verified domain before enabling canonical URLs or a sitemap. Review the launch assets and profile data in the repository’s validation reports before publishing. The application requires no credentials or services.
